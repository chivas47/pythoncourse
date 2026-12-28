"""Valida todos os exercícios do curso.

Para cada exercício, confirma que:
  1. os testes passam com a solução de referência (pytest verdadeiro);
  2. os testes falham com o código inicial que o aluno recebe;
  3. o corredor do browser dá o mesmo veredicto nos dois casos (exceto exercícios só locais);
  4. o nome do ficheiro é único no curso e não tapa um módulo da biblioteca padrão.

Confirma também que as pistas apontam para exercícios que existem e que os exemplos que o site manda
escrever no REPL (os que não têm linhas indentadas) são aceites por ele, linha a linha, e que as perguntas
"O que mostra este programa?" dos testes (curso/testes.js) têm a resposta certa. E que os exemplos
dos projetos (curso/projetos.js) estão certos.

Uso, na raiz do repositório:
    python -m pip install pytest
    python ferramentas/validar.py            # tudo
    python ferramentas/validar.py 4.3 6.1    # só estes exercícios
    python ferramentas/validar.py t10.1      # o primeiro dos exercícios que só existem nos testes do módulo 10
"""

import codeop
import json
import re
import runpy
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SOLUCOES = RAIZ / "ferramentas" / "solucoes"


def carregar():
    saida = subprocess.run(
        ["node", str(RAIZ / "ferramentas" / "exportar.js")],
        check=True, capture_output=True, text=True, encoding="utf-8",
    ).stdout
    dados = json.loads(saida)
    return dados["curso"], dados["corredor"]


def exercicios(curso):
    for modulo in curso["modulos"]:
        pasta = f"m{modulo['n']:02d}"
        for licao in modulo["licoes"]:
            if licao.get("exercicio"):
                yield licao["id"], pasta, licao["exercicio"]
        # os que só existem nos testes: t10.1 é o primeiro do módulo 10
        for i, ex in enumerate(curso["exerciciosTeste"].get(str(modulo["n"]), []), start=1):
            yield f"t{modulo['n']}.{i}", pasta, ex


def problemas_nas_perguntas(curso):
    for n, perguntas in curso["perguntasTeste"].items():
        for i, q in enumerate(perguntas, start=1):
            if not 0 <= q["c"] < len(q["o"]) or len(set(q["o"])) != len(q["o"]) or not q["e"]:
                yield f"testes-extra.js, módulo {n}, pergunta {i}: opções repetidas, resposta fora da lista ou sem explicação"


def problemas_nos_projetos(curso):
    """Confirma os exemplos dos temas com ferramentas/solucoes/projetos.py, e que cada módulo tem requisitos."""
    solucoes = runpy.run_path(str(SOLUCOES / "projetos.py"))
    for tema in curso["projetos"]["temas"]:
        for regra in (tema["calculo"], tema["decisao"]):
            for argumento, esperado in regra["ex"]:
                obtido = solucoes[regra["f"]](argumento)
                if obtido != esperado:
                    yield f"projetos.js, {tema['id']}: {regra['f']}({argumento}) dá {obtido!r} e não {esperado!r}"
        valores = [linha[2] for linha in tema["linhas"]]
        if valores.count(max(valores)) != 1:
            yield f"projetos.js, {tema['id']}: dois registos empatados no valor mais alto"
    for modulo in curso["modulos"]:
        requisito = curso["projetos"]["requisitos"].get(str(modulo["n"]))
        if not requisito or not requisito["base"] or not requisito["opcoes"]:
            yield f"projetos.js: faltam os requisitos do módulo {modulo['n']}"


def recusado_no_repl(codigo):
    """Escreve o exemplo no REPL, uma linha de cada vez. Devolve o erro de sintaxe, ou None se for aceite."""
    compilar = codeop.CommandCompiler()
    pendente = []
    for linha in [*codigo.split("\n"), ""]:
        pendente.append(linha)
        try:
            if compilar("\n".join(pendente), "<exemplo>", "single") is not None:
                pendente = []
        except (SyntaxError, ValueError) as erro:
            return str(erro)
    return None


def problemas_nos_textos(curso):
    com_exercicio = {id_ for id_, _, _ in exercicios(curso)}
    for id_ in curso["pistas"]:
        if id_ not in com_exercicio:
            yield f"{id_}: há pistas para uma aula sem exercício"
    for modulo in curso["modulos"]:
        for licao in modulo["licoes"]:
            for tipo, conteudo in licao["blocos"]:
                # o mesmo critério do ondeEscrever, no index.html
                if tipo == "py" and not re.search(r"^[ \t]+\S", conteudo, re.MULTILINE):
                    if erro := recusado_no_repl(conteudo):
                        yield f"{licao['id']}: o REPL recusa um exemplo: {erro}"


def problemas_nas_saidas(curso):
    """Corre os programas das perguntas "O que mostra este programa?" e compara com a resposta guardada."""
    modulos = {str(m["n"]) for m in curso["modulos"]}
    for n, perguntas in curso["saidas"].items():
        if n not in modulos:
            yield f"testes.js: não existe o módulo {n}"
        for i, pergunta in enumerate(perguntas, start=1):
            if len({pergunta["r"], *pergunta["x"]}) != 3:
                yield f"testes.js, módulo {n}, pergunta {i}: precisa de duas respostas erradas, diferentes da certa"
            with tempfile.TemporaryDirectory() as tmp:
                programa = Path(tmp) / "programa.py"
                programa.write_text(pergunta["codigo"], encoding="utf-8")
                r = subprocess.run(
                    [sys.executable, "-X", "utf8", str(programa)],
                    cwd=tmp, capture_output=True, text=True, encoding="utf-8", timeout=30,
                )
            obtido = "\n".join(linha.rstrip() for linha in r.stdout.rstrip().split("\n"))
            if r.returncode != 0 or obtido != pergunta["r"]:
                yield f"testes.js, módulo {n}, pergunta {i}: mostra {obtido!r} e não {pergunta['r']!r}\n{r.stderr}"


def nome_testes(ex):
    return ex.get("ficheiroTestes") or f"test_{ex['ficheiro']}"


def preparar(dir_, ex, codigo):
    (dir_ / ex["ficheiro"]).write_text(codigo, encoding="utf-8")
    (dir_ / nome_testes(ex)).write_text(ex["testes"], encoding="utf-8")
    for nome, conteudo in (ex.get("apoio") or {}).items():
        (dir_ / nome).write_text(conteudo, encoding="utf-8")


def pytest_passa(dir_, ex):
    r = subprocess.run(
        [sys.executable, "-m", "pytest", "-q", "-p", "no:cacheprovider", nome_testes(ex)],
        cwd=dir_, capture_output=True, text=True, encoding="utf-8", timeout=120,
    )
    return r.returncode == 0, r.stdout[-1500:] + r.stderr[-800:]


def corredor_passa(dir_, ex, corredor):
    programa = corredor + f"\nimport json as _j\n_r = _j.loads(correr_testes({str(dir_)!r}, {nome_testes(ex)!r}))\n" \
        "print(_j.dumps(_r, ensure_ascii=False))\n"
    r = subprocess.run([sys.executable, "-c", programa], capture_output=True, text=True, encoding="utf-8", timeout=120)
    if r.returncode != 0:
        return False, r.stderr[-1500:]
    res = json.loads(r.stdout.strip().splitlines()[-1])
    ok = res["erro"] is None and res["resultados"] and all(x["ok"] for x in res["resultados"])
    return ok, json.dumps(res, ensure_ascii=False, indent=1)[-1500:]


def main(pedidos):
    curso, corredor = carregar()
    problemas = [*problemas_nos_textos(curso), *problemas_nas_perguntas(curso), *problemas_nos_projetos(curso)]
    if not pedidos:
        problemas += problemas_nas_saidas(curso)
    vistos = {}
    padrao = set(sys.stdlib_module_names) | {"pytest", "requests", "httpx", "fastapi", "pydantic", "sqlalchemy"}
    todos = list(exercicios(curso))
    for id_, pasta, ex in todos:
        nome = ex["ficheiro"][:-3]
        if nome in padrao:
            problemas.append(f"{id_}: {ex['ficheiro']} tapa um módulo com o mesmo nome")
        for n in [ex["ficheiro"], nome_testes(ex), *(ex.get("apoio") or {})]:
            if n in vistos and vistos[n] != id_:
                problemas.append(f"{id_}: {n} já é usado em {vistos[n]}")
            vistos[n] = id_
    for id_, pasta, ex in todos:
        if pedidos and id_ not in pedidos:
            continue
        solucao = SOLUCOES / pasta / ex["ficheiro"]
        if not solucao.exists():
            problemas.append(f"{id_}: falta a solução em {solucao.relative_to(RAIZ)}")
            continue
        for caso, codigo, deve_passar in (("solução", solucao.read_text(encoding="utf-8"), True),
                                          ("código inicial", ex["inicio"], False)):
            with tempfile.TemporaryDirectory() as tmp:
                dir_ = Path(tmp)
                preparar(dir_, ex, codigo)
                passou, log = pytest_passa(dir_, ex)
                if passou != deve_passar:
                    problemas.append(f"{id_}: pytest {'falha' if deve_passar else 'passa'} com o {caso}\n{log}")
                    continue
                if ex.get("soLocal"):
                    continue
            with tempfile.TemporaryDirectory() as tmp:
                dir_ = Path(tmp)
                preparar(dir_, ex, codigo)
                passou, log = corredor_passa(dir_, ex, corredor)
                if passou != deve_passar:
                    problemas.append(f"{id_}: o corredor do browser {'falha' if deve_passar else 'passa'} com o {caso}\n{log}")
        print(f"ok {id_} {pasta}/{ex['ficheiro']}", flush=True)
    ruff = shutil.which("ruff")
    if ruff:
        # as soluções são o exemplo do que o aluno deve entregar: têm de passar no ruff, como o dele
        for comando in (["format", "--check"], ["check"]):
            r = subprocess.run([ruff, *comando, str(SOLUCOES)], capture_output=True, text=True, encoding="utf-8")
            if r.returncode != 0:
                problemas.append(f"ruff {' '.join(comando)} falha nas soluções:\n{r.stdout}{r.stderr}")
    else:
        print("aviso: ruff não encontrado, as soluções não foram verificadas quanto ao estilo")
    total = sum(1 for i, _, _ in todos if not pedidos or i in pedidos)
    if problemas:
        print(f"\n{len(problemas)} problema(s) em {total} exercício(s):\n")
        print("\n\n".join(problemas))
        return 1
    print(f"\n{total} exercício(s) validados.")
    return 0


if __name__ == "__main__":
    sys.exit(main(set(sys.argv[1:])))
