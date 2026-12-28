/* Exercícios de programar e perguntas de escolha que só existem nos testes. A chave é o número do módulo.
   Usam só o que o módulo e os anteriores ensinam.

   CURSO.exerciciosTeste: como os exercícios das aulas (ver README.md), mais
     min: minutos que o exercício leva, para compor testes de cerca de 60 minutos
   Quem faz o teste só vê os testes pytest depois de corrigir: o enunciado tem de dizer tudo o que eles verificam.
   As soluções estão em ferramentas/solucoes/, como as outras.

   CURSO.perguntasTeste: p pergunta, o opções, c índice da certa, e explicação. O site baralha as opções. */

CURSO.exerciciosTeste = {
  3: [
    {
      min: 9,
      ficheiro: "t_viagem.py",
      enunciado: "Escreve duas funções. `custo_viagem(km, consumo=6, preco=1.8)` devolve o custo do combustível: o consumo é em litros por 100 km e o preço é por litro. `custo_por_pessoa(total, pessoas=1)` devolve o total a dividir pelas pessoas, arredondado a duas casas.",
      inicio: String.raw`def custo_viagem(km, consumo=6, preco=1.8):
    pass


def custo_por_pessoa(total, pessoas=1):
    pass
`,
      testes: String.raw`import pytest
from t_viagem import custo_por_pessoa, custo_viagem


def test_valores_por_omissao():
    assert custo_viagem(100) == pytest.approx(10.8)


def test_consumo_e_preco_dados():
    assert custo_viagem(200, consumo=5, preco=2) == pytest.approx(20)


def test_zero_quilometros():
    assert custo_viagem(0) == 0


def test_divide_e_arredonda():
    assert custo_por_pessoa(10, 3) == 3.33


def test_uma_pessoa_paga_tudo():
    assert custo_por_pessoa(12.5) == 12.5
`
    }
  ],
  4: [
    {
      min: 10,
      ficheiro: "t_triangulos.py",
      enunciado: "Escreve `tipo_triangulo(a, b, c)`, que recebe os três lados. Devolve `\"equilátero\"` se forem todos iguais, `\"isósceles\"` se só dois forem iguais e `\"escaleno\"` se forem todos diferentes. Levanta `ValueError` se algum lado não for positivo, ou se a soma de dois lados não for maior do que o terceiro.",
      inicio: String.raw`def tipo_triangulo(a, b, c):
    pass
`,
      testes: String.raw`import pytest
from t_triangulos import tipo_triangulo


def test_equilatero():
    assert tipo_triangulo(3, 3, 3) == "equilátero"


def test_isosceles_em_qualquer_posicao():
    assert tipo_triangulo(5, 5, 3) == "isósceles"
    assert tipo_triangulo(3, 5, 5) == "isósceles"
    assert tipo_triangulo(5, 3, 5) == "isósceles"


def test_escaleno():
    assert tipo_triangulo(3, 4, 5) == "escaleno"


def test_lado_nao_positivo():
    with pytest.raises(ValueError):
        tipo_triangulo(0, 2, 2)


def test_lados_que_nao_fecham():
    with pytest.raises(ValueError):
        tipo_triangulo(1, 2, 3)
`
    }
  ],
  7: [
    {
      min: 10,
      ficheiro: "t_eleicao.py",
      enunciado: "Os votos vêm numa lista de nomes. Escreve `contar_votos(votos)`, que devolve um dicionário de nome para número de votos e ignora os votos em branco (texto vazio), e `vencedores(votos)`, que devolve a lista, por ordem alfabética, de quem teve mais votos. Em caso de empate vêm todos. Sem votos válidos, devolve a lista vazia.",
      inicio: String.raw`def contar_votos(votos):
    pass


def vencedores(votos):
    pass
`,
      testes: String.raw`from t_eleicao import contar_votos, vencedores


def test_conta_e_ignora_brancos():
    assert contar_votos(["Ana", "", "Rui", "Ana"]) == {"Ana": 2, "Rui": 1}


def test_um_vencedor():
    assert vencedores(["Ana", "Rui", "Ana"]) == ["Ana"]


def test_empate_por_ordem_alfabetica():
    assert vencedores(["Rui", "Ana"]) == ["Ana", "Rui"]


def test_sem_votos_validos():
    assert vencedores(["", ""]) == []
    assert contar_votos([]) == {}
`
    }
  ],
  8: [
    {
      min: 10,
      ficheiro: "t_filtros.py",
      enunciado: "Escreve `filtrar(itens, *condicoes)`, que devolve a lista dos itens que cumprem todas as condições (cada condição é uma função que recebe um item e devolve `True` ou `False`; sem condições passam todos), e `ordenar_por(registos, *campos, descendente=False)`, que devolve uma lista nova de dicionários ordenada por esses campos, pela ordem dada.",
      inicio: String.raw`def filtrar(itens, *condicoes):
    pass


def ordenar_por(registos, *campos, descendente=False):
    pass
`,
      testes: String.raw`from t_filtros import filtrar, ordenar_por


def test_uma_condicao():
    assert filtrar([1, 2, 3, 4], lambda n: n > 2) == [3, 4]


def test_todas_as_condicoes():
    assert filtrar([1, 2, 3, 4], lambda n: n > 1, lambda n: n % 2 == 0) == [2, 4]


def test_sem_condicoes():
    assert filtrar([1, 2]) == [1, 2]


def test_ordena_por_dois_campos():
    dados = [{"n": "b", "i": 1}, {"n": "a", "i": 2}, {"n": "a", "i": 1}]
    assert ordenar_por(dados, "n", "i") == [dados[2], dados[1], dados[0]]


def test_descendente():
    assert ordenar_por([{"i": 1}, {"i": 2}], "i", descendente=True) == [
        {"i": 2},
        {"i": 1},
    ]


def test_nao_altera_a_original():
    dados = [{"i": 2}, {"i": 1}]
    ordenar_por(dados, "i")
    assert dados == [{"i": 2}, {"i": 1}]
`
    }
  ],
  9: [
    {
      min: 10,
      ficheiro: "t_trocos.py",
      enunciado: "Os valores são em cêntimos, sempre inteiros. Escreve `para_centimos(texto)`, que converte um texto como `\"12,50\"`, `\"12.5\"` ou `\"12\"` em cêntimos sem usar `float`, e `troco(centimos)`, que devolve a lista de moedas de 200, 100, 50, 20, 10, 5, 2 e 1 cêntimos que faz esse valor, da maior para a menor, com o menor número de moedas.",
      inicio: String.raw`def para_centimos(texto):
    pass


def troco(centimos):
    pass
`,
      testes: String.raw`from t_trocos import para_centimos, troco


def test_virgula_e_ponto():
    assert para_centimos("12,50") == 1250
    assert para_centimos("12.50") == 1250


def test_uma_casa_decimal():
    assert para_centimos("12.5") == 1250


def test_sem_casas_decimais():
    assert para_centimos("12") == 1200


def test_zero_a_esquerda_dos_centimos():
    assert para_centimos("0,07") == 7


def test_troco_com_poucas_moedas():
    assert troco(388) == [200, 100, 50, 20, 10, 5, 2, 1]


def test_moedas_repetidas():
    assert troco(440) == [200, 200, 20, 20]


def test_sem_troco():
    assert troco(0) == []
`
    },
    {
      min: 8,
      ficheiro: "t_copias.py",
      enunciado: "Escreve `com_etiqueta(produto, etiqueta)`, que devolve uma cópia do dicionário `produto` com a etiqueta acrescentada ao fim da lista `etiquetas`, sem alterar o original nem a lista dele. Se o produto não tiver `etiquetas`, a cópia fica com uma lista só com essa. Escreve também `primeiro_definido(*valores)`, que devolve o primeiro valor que não é `None`, ou `None` se não houver. Zero e texto vazio contam como definidos.",
      inicio: String.raw`def com_etiqueta(produto, etiqueta):
    pass


def primeiro_definido(*valores):
    pass
`,
      testes: String.raw`from t_copias import com_etiqueta, primeiro_definido


def test_acrescenta_no_fim():
    assert com_etiqueta({"nome": "pão", "etiquetas": ["a"]}, "b") == {
        "nome": "pão",
        "etiquetas": ["a", "b"],
    }


def test_original_intacto():
    original = {"etiquetas": ["a"]}
    com_etiqueta(original, "b")
    assert original == {"etiquetas": ["a"]}


def test_sem_lista_de_etiquetas():
    original = {"nome": "pão"}
    assert com_etiqueta(original, "b")["etiquetas"] == ["b"]
    assert original == {"nome": "pão"}


def test_zero_conta_como_definido():
    assert primeiro_definido(None, 0, 5) == 0
    assert primeiro_definido(None, "") == ""


def test_nenhum_definido():
    assert primeiro_definido(None, None) is None
    assert primeiro_definido() is None
`
    }
  ],
  10: [
    {
      min: 10,
      ficheiro: "t_soma_segura.py",
      enunciado: "Escreve `somar_validos(textos)`, que devolve o tuplo `(soma, invalidos)`: a soma dos textos que são números inteiros e a lista dos que não são, pela ordem original. Escreve também `dividir(a, b)`, que devolve `a / b`, ou `None` se `b` for zero, usando `try`. Outros erros, como dividir texto, têm de continuar a aparecer.",
      inicio: String.raw`def somar_validos(textos):
    pass


def dividir(a, b):
    pass
`,
      testes: String.raw`import pytest
from t_soma_segura import dividir, somar_validos


def test_soma_e_separa():
    assert somar_validos(["1", "x", "3", ""]) == (4, ["x", ""])


def test_lista_vazia():
    assert somar_validos([]) == (0, [])


def test_divide():
    assert dividir(6, 3) == 2


def test_dividir_por_zero():
    assert dividir(6, 0) is None


def test_outros_erros_continuam_a_aparecer():
    with pytest.raises(TypeError):
        dividir("6", 2)
`
    },
    {
      min: 11,
      ficheiro: "t_reservas.py",
      enunciado: "Cria a exceção `SemLugares`, que herda de `Exception`, e a função `reservar(livres, pedidos)`, que devolve os lugares que sobram. Levanta `ValueError` se `pedidos` não for positivo, e `SemLugares` com a mensagem `faltam N lugares` se não chegarem. Escreve ainda `tentar_reservar(livres, pedidos)`, que devolve o número de lugares que sobram ou, se não houver lugares, a mensagem da exceção.",
      inicio: String.raw`class SemLugares(Exception):
    pass


def reservar(livres, pedidos):
    pass


def tentar_reservar(livres, pedidos):
    pass
`,
      testes: String.raw`import pytest
from t_reservas import SemLugares, reservar, tentar_reservar


def test_sobram_lugares():
    assert reservar(10, 4) == 6
    assert reservar(4, 4) == 0


def test_faltam_lugares():
    with pytest.raises(SemLugares, match="faltam 3 lugares"):
        reservar(2, 5)


def test_pedido_invalido():
    with pytest.raises(ValueError):
        reservar(2, 0)


def test_tentar_devolve_a_mensagem():
    assert tentar_reservar(2, 5) == "faltam 3 lugares"
    assert tentar_reservar(5, 2) == 3


def test_tentar_nao_esconde_o_pedido_invalido():
    with pytest.raises(ValueError):
        tentar_reservar(2, -1)
`
    },
    {
      min: 11,
      ficheiro: "t_repetir.py",
      enunciado: "Escreve `ler_idade(texto)`, que devolve a idade como inteiro. Se o texto não for um número inteiro levanta `ValueError` com a mensagem `não é um número`; se estiver fora de 0 a 120, `ValueError` com a mensagem `fora do intervalo`. Escreve `primeira_idade(textos)`, que devolve a primeira idade válida da lista, ou `None`. Escreve `com_fecho(acao, fechar)`, que devolve o resultado de `acao()` e chama sempre `fechar()`, mesmo que `acao` levante um erro, que deve continuar a aparecer.",
      inicio: String.raw`def ler_idade(texto):
    pass


def primeira_idade(textos):
    pass


def com_fecho(acao, fechar):
    pass
`,
      testes: String.raw`import pytest
from t_repetir import com_fecho, ler_idade, primeira_idade


def test_idade_valida():
    assert ler_idade("0") == 0
    assert ler_idade("120") == 120


def test_texto_sem_numero():
    with pytest.raises(ValueError, match="não é um número"):
        ler_idade("dez")


def test_fora_do_intervalo():
    with pytest.raises(ValueError, match="fora do intervalo"):
        ler_idade("121")


def test_primeira_valida():
    assert primeira_idade(["x", "200", "33", "40"]) == 33
    assert primeira_idade(["x"]) is None


def test_fecha_quando_corre_bem():
    feito = []
    assert com_fecho(lambda: 5, lambda: feito.append("f")) == 5
    assert feito == ["f"]


def test_fecha_quando_ha_erro():
    feito = []
    with pytest.raises(ZeroDivisionError):
        com_fecho(lambda: 1 / 0, lambda: feito.append("f"))
    assert feito == ["f"]
`
    }
  ],
  11: [
    {
      min: 11,
      ficheiro: "t_horario.py",
      enunciado: "Escreve um programa pequeno em três funções. `ler(linhas)` recebe textos como `\"Ana;8\"` e devolve uma lista de tuplos `(nome, horas)`, com as horas em inteiro, sem espaços à volta do nome e ignorando linhas vazias. `totais(registos)` devolve um dicionário de nome para total de horas. `relatorio(linhas)` usa as duas e devolve uma lista de textos `\"Ana: 8 h\"`, por ordem alfabética.",
      inicio: String.raw`def ler(linhas):
    pass


def totais(registos):
    pass


def relatorio(linhas):
    pass
`,
      testes: String.raw`from t_horario import ler, relatorio, totais


def test_ler_limpa_e_converte():
    assert ler([" Ana ;8", "", "  ", "Rui; 5"]) == [("Ana", 8), ("Rui", 5)]


def test_totais_soma_por_nome():
    assert totais([("Ana", 8), ("Rui", 5), ("Ana", 2)]) == {"Ana": 10, "Rui": 5}


def test_relatorio_por_ordem():
    assert relatorio(["Rui;5", "Ana;8", "Ana;2"]) == ["Ana: 10 h", "Rui: 5 h"]


def test_sem_linhas():
    assert relatorio([]) == []
`
    }
  ],
  12: [
    {
      min: 11,
      ficheiro: "t_diario.py",
      enunciado: "Escreve três funções para um diário em texto, sempre em UTF-8. `acrescentar(caminho, texto)` acrescenta uma linha ao fim do ficheiro, que é criado se não existir. `ler_linhas(caminho)` devolve a lista das linhas sem a mudança de linha, ou a lista vazia se o ficheiro não existir. `exportar(caminho, destino)` grava em `destino` um JSON com o formato `{\"total\": 2, \"linhas\": [...]}`.",
      inicio: String.raw`def acrescentar(caminho, texto):
    pass


def ler_linhas(caminho):
    pass


def exportar(caminho, destino):
    pass
`,
      testes: String.raw`from t_diario import acrescentar, exportar, ler_linhas


def test_acrescenta_sem_apagar(tmp_path):
    f = tmp_path / "d.txt"
    acrescentar(f, "olá")
    acrescentar(f, "pão")
    assert f.read_text(encoding="utf-8") == "olá\npão\n"


def test_le_as_linhas(tmp_path):
    f = tmp_path / "d.txt"
    f.write_text("a\nção\n", encoding="utf-8")
    assert ler_linhas(f) == ["a", "ção"]


def test_ficheiro_que_nao_existe(tmp_path):
    assert ler_linhas(tmp_path / "nada.txt") == []


def test_exporta_json(tmp_path):
    import json

    f = tmp_path / "d.txt"
    f.write_text("a\nb\n", encoding="utf-8")
    exportar(f, tmp_path / "d.json")
    assert json.loads((tmp_path / "d.json").read_text(encoding="utf-8")) == {
        "total": 2,
        "linhas": ["a", "b"],
    }
`
    }
  ],
  13: [
    {
      min: 10,
      ficheiro: "t_dependencias.py",
      enunciado: "Escreve `modulos_importados(codigo)`, que recebe o texto de um programa e devolve, por ordem alfabética e sem repetidos, o primeiro nome dos módulos importados no início de uma linha com `import x`, `import x.y as z` ou `from x.y import z`. Não precisas de tratar vários módulos na mesma linha. Escreve `por_instalar(codigo, instalados)`, que devolve os que não estão em `instalados` nem na biblioteca padrão (`sys.stdlib_module_names`).",
      inicio: String.raw`def modulos_importados(codigo):
    pass


def por_instalar(codigo, instalados):
    pass
`,
      testes: String.raw`from t_dependencias import modulos_importados, por_instalar


def test_import_simples():
    assert modulos_importados("import json\nimport csv\nimport json") == ["csv", "json"]


def test_from_e_subpacotes():
    assert modulos_importados("from pathlib import Path\nimport os.path as p") == [
        "os",
        "pathlib",
    ]


def test_outras_linhas_nao_contam():
    assert modulos_importados("importante = 1\nprint('import x')") == []


def test_so_o_que_falta():
    assert por_instalar(
        "import json\nimport httpx\nfrom rich.table import Table", {"rich"}
    ) == ["httpx"]
`
    },
    {
      min: 11,
      ficheiro: "t_versoes.py",
      enunciado: "Escreve `comparar(a, b)`, que recebe duas versões como `\"1.10.0\"` e devolve -1, 0 ou 1 conforme a primeira é menor, igual ou maior. Os números comparam-se como números (1.10 é maior do que 1.9) e as partes em falta contam como zero. Escreve `cumpre(versao, regra)`, em que a regra é `\"==1.2\"`, `\">=1.2\"` ou `\"<2\"`; outra regra levanta `ValueError`.",
      inicio: String.raw`def comparar(a, b):
    pass


def cumpre(versao, regra):
    pass
`,
      testes: String.raw`import pytest
from t_versoes import comparar, cumpre


def test_compara_como_numeros():
    assert comparar("1.10", "1.9") == 1
    assert comparar("1.9", "1.10") == -1


def test_partes_em_falta_sao_zero():
    assert comparar("1.0", "1") == 0
    assert comparar("1", "1.0.1") == -1


def test_igual():
    assert cumpre("1.2.0", "==1.2") is True
    assert cumpre("1.2.1", "==1.2") is False


def test_minimo_e_maximo():
    assert cumpre("1.2", ">=1.2") is True
    assert cumpre("2.0", "<2") is False
    assert cumpre("1.99", "<2") is True


def test_regra_desconhecida():
    with pytest.raises(ValueError):
        cumpre("1", "~1")
`
    },
    {
      min: 9,
      ficheiro: "t_ciclos_import.py",
      enunciado: "Um projeto descreve-se com um dicionário de módulo para a lista dos módulos que ele importa. Escreve `quem_importa(projeto, nome)`, que devolve, por ordem alfabética, os módulos que importam `nome` diretamente, e `circulares(projeto)`, que devolve a lista ordenada dos pares `(a, b)`, com `a` antes de `b` no alfabeto, em que os dois se importam um ao outro. Um módulo importado pode não aparecer como chave.",
      inicio: String.raw`def quem_importa(projeto, nome):
    pass


def circulares(projeto):
    pass
`,
      testes: String.raw`from t_ciclos_import import circulares, quem_importa


def test_quem_importa():
    assert quem_importa(
        {"main": ["bd", "util"], "bd": ["util"], "util": []}, "util"
    ) == ["bd", "main"]


def test_ninguem_importa():
    assert quem_importa({"main": ["bd"]}, "main") == []


def test_par_circular():
    assert circulares({"b": ["a"], "a": ["b", "json"], "c": ["a"]}) == [("a", "b")]


def test_sem_ciclos():
    assert circulares({"a": ["b"], "b": []}) == []
`
    }
  ],
  15: [
    {
      min: 10,
      ficheiro: "t_leitura_preguicosa.py",
      enunciado: "Escreve dois geradores. `sem_comentarios(linhas)` dá as linhas sem espaços nas pontas, saltando as vazias e as que começam por `#`. `ate_soma(numeros, limite)` dá os números enquanto a soma deles não ultrapassar o limite, e pára no primeiro que a faria ultrapassar. Os dois têm de funcionar com sequências infinitas, por isso não podem converter a entrada numa lista.",
      inicio: String.raw`def sem_comentarios(linhas):
    pass


def ate_soma(numeros, limite):
    pass
`,
      testes: String.raw`from t_leitura_preguicosa import ate_soma, sem_comentarios


def test_limpa_linhas():
    assert list(sem_comentarios([" a ", "", "# x", "  # y", "b"])) == ["a", "b"]


def test_sao_geradores():
    assert next(sem_comentarios(iter(["#", "z"]))) == "z"


def test_para_antes_do_limite():
    assert list(ate_soma([3, 4, 5, 1], 8)) == [3, 4]


def test_soma_igual_ao_limite_ainda_entra():
    assert list(ate_soma([3, 5, 1], 8)) == [3, 5]


def test_sequencia_infinita():
    from itertools import count

    assert list(ate_soma(count(1), 10)) == [1, 2, 3, 4]
`
    },
    {
      min: 11,
      ficheiro: "t_janelas.py",
      enunciado: "Escreve dois geradores que aceitam qualquer iterável. `pares_seguidos(valores)` dá os tuplos de elementos consecutivos: de 1, 2, 3 saem `(1, 2)` e `(2, 3)`. `blocos(valores, n)` dá listas de `n` elementos, e a última pode ser mais curta. Escreve também a função `subidas(valores)`, que usa `pares_seguidos` para contar quantas vezes um valor é maior do que o anterior.",
      inicio: String.raw`def pares_seguidos(valores):
    pass


def blocos(valores, n):
    pass


def subidas(valores):
    pass
`,
      testes: String.raw`from t_janelas import blocos, pares_seguidos, subidas


def test_pares():
    assert list(pares_seguidos([1, 2, 3])) == [(1, 2), (2, 3)]


def test_pares_de_um_iterador():
    assert list(pares_seguidos(iter("abc"))) == [("a", "b"), ("b", "c")]


def test_sem_pares():
    assert list(pares_seguidos([1])) == []
    assert list(pares_seguidos([])) == []


def test_blocos_com_resto():
    assert list(blocos(range(5), 2)) == [[0, 1], [2, 3], [4]]


def test_blocos_certos():
    assert list(blocos("abcd", 2)) == [["a", "b"], ["c", "d"]]
    assert list(blocos([], 3)) == []


def test_conta_subidas():
    assert subidas([1, 3, 2, 5, 5]) == 2
`
    },
    {
      min: 9,
      ficheiro: "t_contagem_regressiva.py",
      enunciado: "Escreve a classe `Regressiva(inicio)`, que se percorre com `for` de `inicio` até 1. Tem de se poder percorrer mais do que uma vez, e `len` devolve quantos números dá. Um início menor do que 1 não dá nada.",
      inicio: String.raw`class Regressiva:
    def __init__(self, inicio):
        pass
`,
      testes: String.raw`from t_contagem_regressiva import Regressiva


def test_percorre():
    assert list(Regressiva(3)) == [3, 2, 1]


def test_duas_vezes():
    r = Regressiva(2)
    assert list(r) == [2, 1]
    assert list(r) == [2, 1]


def test_tamanho():
    assert len(Regressiva(4)) == 4


def test_vazia():
    assert list(Regressiva(0)) == []
    assert list(Regressiva(-3)) == []
    assert len(Regressiva(-3)) == 0
`
    }
  ],
  16: [
    {
      min: 10,
      ficheiro: "t_historico.py",
      enunciado: "Escreve `criar_historico(maximo)`, que devolve duas funções, `(guardar, ver)`. `guardar(valor)` guarda um valor e `ver()` devolve uma lista com os últimos `maximo` valores, do mais antigo para o mais recente. Cada chamada a `criar_historico` tem o seu próprio histórico, e alterar a lista que `ver()` devolve não pode estragá-lo.",
      inicio: String.raw`def criar_historico(maximo):
    pass
`,
      testes: String.raw`from t_historico import criar_historico


def test_guarda_e_mostra():
    guardar, ver = criar_historico(3)
    guardar(1)
    guardar(2)
    assert ver() == [1, 2]


def test_so_os_ultimos():
    guardar, ver = criar_historico(2)
    for n in (1, 2, 3):
        guardar(n)
    assert ver() == [2, 3]


def test_historicos_independentes():
    guardar, _ = criar_historico(2)
    _, ver = criar_historico(2)
    guardar(1)
    assert ver() == []


def test_a_lista_devolvida_e_uma_copia():
    guardar, ver = criar_historico(2)
    guardar(1)
    ver().append(9)
    assert ver() == [1]
`
    },
    {
      min: 11,
      ficheiro: "t_exigir.py",
      enunciado: "Escreve o decorador com argumentos `exigir_positivos(mensagem=\"valor inválido\")`. A função decorada levanta `ValueError` com essa mensagem se algum argumento posicional for menor ou igual a zero; caso contrário corre normalmente e devolve o seu resultado. O nome da função original tem de se manter, e os argumentos por nome passam sem verificação.",
      inicio: String.raw`def exigir_positivos(mensagem="valor inválido"):
    pass
`,
      testes: String.raw`import pytest
from t_exigir import exigir_positivos


def test_devolve_o_resultado():
    area = exigir_positivos()(lambda a, b: a * b)
    assert area(2, 3) == 6


def test_recusa_nao_positivos():
    area = exigir_positivos()(lambda a, b: a * b)
    with pytest.raises(ValueError, match="valor inválido"):
        area(2, 0)


def test_mensagem_propria():
    f = exigir_positivos("só positivos")(lambda a: a)
    with pytest.raises(ValueError, match="só positivos"):
        f(-1)


def test_mantem_o_nome():
    @exigir_positivos()
    def area(a):
        return a

    assert area.__name__ == "area"


def test_argumentos_por_nome():
    f = exigir_positivos()(lambda a, desconto=0: a - desconto)
    assert f(5, desconto=-1) == 6
`
    }
  ],
  17: [
    {
      min: 11,
      ficheiro: "t_agenda.py",
      enunciado: "Escreve `dias_ate(data, hoje)`, que recebe dois textos no formato `dd/mm/aaaa` e devolve os dias que faltam (negativo se já passou). Escreve `proxima_segunda(hoje)`, que recebe um `date` e devolve o `date` da segunda-feira seguinte, sempre depois de hoje. Escreve `por_mes(datas)`, que recebe uma lista de `date` e devolve um dicionário com chaves como `\"2025-03\"` e o número de datas de cada mês.",
      inicio: String.raw`def dias_ate(data, hoje):
    pass


def proxima_segunda(hoje):
    pass


def por_mes(datas):
    pass
`,
      testes: String.raw`from t_agenda import dias_ate, por_mes, proxima_segunda


def test_dias_que_faltam():
    assert dias_ate("01/03/2024", "28/02/2024") == 2
    assert dias_ate("01/01/2025", "02/01/2025") == -1


def test_segunda_a_partir_de_domingo():
    from datetime import date

    assert proxima_segunda(date(2025, 3, 9)) == date(2025, 3, 10)


def test_segunda_a_partir_de_segunda():
    from datetime import date

    assert proxima_segunda(date(2025, 3, 10)) == date(2025, 3, 17)


def test_conta_por_mes():
    from datetime import date

    assert por_mes([date(2025, 3, 1), date(2025, 3, 9), date(2024, 3, 1)]) == {
        "2025-03": 2,
        "2024-03": 1,
    }
`
    },
    {
      min: 11,
      ficheiro: "t_registos_web.py",
      enunciado: "Cada linha de registo tem o formato `2025-03-01 GET /produtos 200`. Escreve `ler_linha(linha)`, que com uma expressão regular devolve o dicionário com as chaves `data`, `metodo`, `caminho` e `codigo` (em inteiro), ou `None` se a linha não tiver exatamente esse formato: o método em maiúsculas e o código com três algarismos. Escreve `mais_pedidos(linhas, n)`, que devolve a lista dos `n` pares `(caminho, vezes)` mais frequentes, ignorando as linhas inválidas.",
      inicio: String.raw`def ler_linha(linha):
    pass


def mais_pedidos(linhas, n):
    pass
`,
      testes: String.raw`from t_registos_web import ler_linha, mais_pedidos


def test_linha_valida():
    assert ler_linha("2025-03-01 GET /a 200") == {
        "data": "2025-03-01",
        "metodo": "GET",
        "caminho": "/a",
        "codigo": 200,
    }


def test_metodo_em_minusculas():
    assert ler_linha("2025-03-01 get /a 200") is None


def test_codigo_errado():
    assert ler_linha("2025-03-01 GET /a 20") is None
    assert ler_linha("2025-03-01 GET /a 2000") is None


def test_os_mais_pedidos():
    assert mais_pedidos(
        [
            "2025-03-01 GET /a 200",
            "lixo",
            "2025-03-01 GET /b 200",
            "2025-03-02 GET /b 404",
        ],
        1,
    ) == [("/b", 2)]
`
    }
  ],
  20: [
    {
      min: 11,
      ficheiro: "t_repositorio_tipado.py",
      enunciado: "Escreve com anotações de tipo. `Produto` é uma `TypedDict` com `nome: str` e `preco: float`. `mais_barato(produtos)` devolve o produto com menor preço, ou `None` se a lista estiver vazia. `primeiro(itens, por_omissao)` é genérica: devolve o primeiro elemento da lista ou o valor por omissão. `precos_por_nome(produtos)` devolve um dicionário de nome para preço. Todas as funções têm de ter os parâmetros e o retorno anotados.",
      inicio: String.raw`from typing import TypedDict


class Produto(TypedDict):
    pass


def mais_barato(produtos):
    pass


def primeiro(itens, por_omissao):
    pass


def precos_por_nome(produtos):
    pass
`,
      testes: String.raw`from t_repositorio_tipado import Produto, mais_barato, precos_por_nome, primeiro


def test_o_mais_barato():
    assert mais_barato([{"nome": "a", "preco": 2.0}, {"nome": "b", "preco": 1.0}]) == {
        "nome": "b",
        "preco": 1.0,
    }


def test_lista_vazia():
    assert mais_barato([]) is None


def test_primeiro_ou_omissao():
    assert primeiro([3, 4], 0) == 3
    assert primeiro([], "x") == "x"


def test_precos():
    assert precos_por_nome([{"nome": "a", "preco": 2.0}]) == {"a": 2.0}


def test_campos_do_produto():
    assert Produto.__annotations__.keys() == {"nome", "preco"}


def test_tudo_anotado():
    for f in (mais_barato, primeiro, precos_por_nome):
        assert len(f.__annotations__) == f.__code__.co_argcount + 1
`
    },
    {
      min: 10,
      ficheiro: "t_relatorio_ci.py",
      enunciado: "Cada passo da integração contínua é um tuplo `(nome, codigo, segundos)`, e o código 0 quer dizer que correu bem. Escreve `resumo(passos)`, que devolve um dicionário com `ok` (`True` se todos correram bem), `falhas` (nomes dos passos que falharam, por ordem) e `segundos` (total). Escreve `correr(passos)`, que recebe tuplos `(nome, funcao)`, chama as funções por ordem, pára na primeira que devolver um código diferente de 0 e devolve a lista dos nomes que correram.",
      inicio: String.raw`def resumo(passos):
    pass


def correr(passos):
    pass
`,
      testes: String.raw`from t_relatorio_ci import correr, resumo


def test_tudo_bem():
    assert resumo([("ruff", 0, 2), ("pytest", 0, 10)]) == {
        "ok": True,
        "falhas": [],
        "segundos": 12,
    }


def test_com_falhas():
    assert resumo([("ruff", 1, 2), ("mypy", 0, 3), ("pytest", 2, 5)]) == {
        "ok": False,
        "falhas": ["ruff", "pytest"],
        "segundos": 10,
    }


def test_para_na_primeira_falha():
    chamados = []
    passos = [
        ("a", lambda: 0),
        ("b", lambda: 1),
        ("c", lambda: chamados.append("c") or 0),
    ]
    assert correr(passos) == ["a", "b"]
    assert chamados == []


def test_corre_todos():
    assert correr([("a", lambda: 0), ("b", lambda: 0)]) == ["a", "b"]
`
    }
  ],
  21: [
    {
      min: 10,
      ficheiro: "t_nome_ramo.py",
      enunciado: "Escreve `nome_ramo(tipo, numero, titulo)`, que devolve nomes como `correcao/42-login-nao-abre`: o tipo, uma barra, o número e o título em minúsculas, com as palavras separadas por um só hífen. Só ficam letras de a a z e algarismos: os acentos são retirados (`ã` passa a `a`, `ç` a `c`) e tudo o resto separa palavras. O tipo tem de ser `\"correcao\"` ou `\"funcionalidade\"`; outro levanta `ValueError`. Podes usar `unicodedata.normalize(\"NFD\", texto)`, que separa cada letra do seu acento.",
      inicio: String.raw`def nome_ramo(tipo, numero, titulo):
    pass
`,
      testes: String.raw`import pytest
from t_nome_ramo import nome_ramo


def test_nome_simples():
    assert nome_ramo("correcao", 42, "Login nao abre") == "correcao/42-login-nao-abre"


def test_sem_acentos():
    assert (
        nome_ramo("funcionalidade", 7, "Exportação à mão")
        == "funcionalidade/7-exportacao-a-mao"
    )


def test_pontuacao_e_espacos_a_mais():
    assert nome_ramo("correcao", 1, "  Erro 500:  /api!! ") == "correcao/1-erro-500-api"


def test_tipo_desconhecido():
    with pytest.raises(ValueError):
        nome_ramo("teste", 1, "x")
`
    },
    {
      min: 11,
      ficheiro: "t_conflitos.py",
      enunciado: "Quando o git não consegue juntar dois ramos, deixa no ficheiro blocos assim: uma linha que começa por `<<<<<<<`, a tua versão, uma linha `=======`, a versão do outro ramo e uma linha que começa por `>>>>>>>`. Escreve `tem_conflitos(texto)`, que devolve `True` se houver algum bloco, e `resolver(texto, lado)`, que devolve o texto sem marcadores, só com a tua versão (`lado` igual a `\"nosso\"`) ou só com a outra (`\"deles\"`) em cada bloco. As linhas fora dos blocos ficam iguais.",
      inicio: String.raw`def tem_conflitos(texto):
    pass


def resolver(texto, lado):
    pass
`,
      testes: String.raw`from t_conflitos import resolver, tem_conflitos


def test_deteta():
    assert tem_conflitos("a\n<<<<<<< HEAD\nb\n=======\nc\n>>>>>>> x") is True
    assert tem_conflitos("a\nb") is False


def test_fica_com_o_nosso():
    assert (
        resolver("a\n<<<<<<< HEAD\nb\n=======\nc\n>>>>>>> x\nd", "nosso") == "a\nb\nd"
    )


def test_fica_com_o_deles():
    assert (
        resolver("a\n<<<<<<< HEAD\nb\n=======\nc\n>>>>>>> x\nd", "deles") == "a\nc\nd"
    )


def test_dois_blocos():
    bloco = "<<<<<<< H\n{}\n=======\n{}\n>>>>>>> x"
    texto = bloco.format(1, 2) + "\nmeio\n" + bloco.format(3, 4)
    assert resolver(texto, "deles") == "2\nmeio\n4"


def test_sem_conflitos_fica_igual():
    assert resolver("a\nb\n", "nosso") == "a\nb\n"
`
    },
    {
      min: 12,
      ficheiro: "t_historico_git.py",
      enunciado: "O comando `git log --oneline` mostra uma linha por commit, como `a1b2c3d Corrigir o login`, do mais recente para o mais antigo. Escreve `ler_log(texto)`, que devolve a lista de tuplos `(codigo, mensagem)` e ignora linhas vazias. Escreve `desde(texto, codigo)`, que devolve as mensagens dos commits mais recentes do que esse, pela mesma ordem, e levanta `ValueError` se o código não existir. Escreve `notas_de_versao(texto)`, que agrupa as mensagens pela primeira palavra num dicionário de palavra para lista de mensagens.",
      inicio: String.raw`def ler_log(texto):
    pass


def desde(texto, codigo):
    pass


def notas_de_versao(texto):
    pass
`,
      testes: String.raw`import pytest
from t_historico_git import desde, ler_log, notas_de_versao


def test_le_as_linhas():
    assert ler_log("a1 Corrigir o login\n\nb2 Criar a API\n") == [
        ("a1", "Corrigir o login"),
        ("b2", "Criar a API"),
    ]


def test_os_mais_recentes():
    assert desde("c3 Três\nb2 Dois\na1 Um", "a1") == ["Três", "Dois"]
    assert desde("c3 Três\nb2 Dois", "c3") == []


def test_codigo_desconhecido():
    with pytest.raises(ValueError):
        desde("a1 Um", "zz")


def test_agrupa_pela_primeira_palavra():
    assert notas_de_versao("c Corrigir x\nb Criar y\na Corrigir z") == {
        "Corrigir": ["Corrigir x", "Corrigir z"],
        "Criar": ["Criar y"],
    }
`
    }
  ],
  22: [
    {
      min: 10,
      ficheiro: "t_caca_bugs.py",
      enunciado: "Estas três funções têm um bug cada uma. Corrige-as sem mudar os nomes nem os parâmetros. `juntar(item, lista=None)` acrescenta o item à lista dada e devolve-a; sem lista, começa sempre uma nova. `sem_negativos(numeros)` devolve uma lista nova sem os negativos e não altera a original. `media(valores)` devolve a média, ou 0 se não houver valores.",
      inicio: String.raw`def juntar(item, lista=[]):
    lista.append(item)
    return lista


def sem_negativos(numeros):
    for n in numeros:
        if n < 0:
            numeros.remove(n)
    return numeros


def media(valores):
    return sum(valores) // len(valores)
`,
      testes: String.raw`from t_caca_bugs import juntar, media, sem_negativos


def test_lista_nova_de_cada_vez():
    juntar(1)
    assert juntar(2) == [2]


def test_usa_a_lista_dada():
    lista = [1]
    assert juntar(2, lista) is lista
    assert lista == [1, 2]


def test_negativos_seguidos():
    assert sem_negativos([1, -1, -2, 3]) == [1, 3]


def test_nao_altera_a_original():
    numeros = [-1, 2]
    sem_negativos(numeros)
    assert numeros == [-1, 2]


def test_media_com_decimais():
    assert media([1, 2]) == 1.5


def test_media_sem_valores():
    assert media([]) == 0
`
    }
  ],
  23: [
    {
      min: 12,
      ficheiro: "t_tentar_pedido.py",
      enunciado: "Escreve `pedir_com_tentativas(pedir, tentativas=3, esperar=lambda s: None)`. `pedir()` devolve o tuplo `(codigo, corpo)`. Com um código de 200 a 299, devolve o corpo. Com 429 ou de 500 para cima, tenta outra vez, chamando antes `esperar` com 1, 2, 4... segundos. Com outro código, levanta logo `RuntimeError`. Se esgotar as tentativas, levanta `RuntimeError` sem esperar depois da última.",
      inicio: String.raw`def pedir_com_tentativas(pedir, tentativas=3, esperar=lambda s: None):
    pass
`,
      testes: String.raw`import pytest
from t_tentar_pedido import pedir_com_tentativas


def test_a_primeira():
    assert pedir_com_tentativas(lambda: (200, "ok")) == "ok"


def test_repete_ate_correr_bem():
    respostas = iter([(500, ""), (429, ""), (201, "ok")])
    esperas = []
    assert pedir_com_tentativas(lambda: next(respostas), esperar=esperas.append) == "ok"
    assert esperas == [1, 2]


def test_nao_repete_um_404():
    respostas = iter([(404, ""), (200, "ok")])
    with pytest.raises(RuntimeError):
        pedir_com_tentativas(lambda: next(respostas))


def test_desiste():
    esperas = []
    with pytest.raises(RuntimeError):
        pedir_com_tentativas(lambda: (503, ""), tentativas=3, esperar=esperas.append)
    assert esperas == [1, 2]
`
    },
    {
      min: 12,
      ficheiro: "t_paginas_api.py",
      enunciado: "Escreve `todas(obter)`, um gerador que percorre uma API paginada. `obter(cursor)` devolve um dicionário com `itens` (lista) e `seguinte` (o cursor da página seguinte, ou `None` na última); a primeira chamada leva `None`. O gerador dá os itens um a um e só pede uma página quando precisa dela. Escreve também `procurar(obter, nome)`, que devolve o primeiro item cujo `nome` é esse, sem pedir mais páginas do que as necessárias, ou `None`.",
      inicio: String.raw`def todas(obter):
    pass


def procurar(obter, nome):
    pass
`,
      testes: String.raw`from t_paginas_api import procurar, todas


def test_junta_as_paginas():
    paginas = {
        None: {"itens": [1, 2], "seguinte": "b"},
        "b": {"itens": [3], "seguinte": None},
    }
    assert list(todas(paginas.get)) == [1, 2, 3]


def test_pagina_vazia_a_meio():
    paginas = {
        None: {"itens": [], "seguinte": "b"},
        "b": {"itens": [3], "seguinte": None},
    }
    assert list(todas(paginas.get)) == [3]


def test_nao_pede_paginas_a_mais():
    pedidos = []

    def obter(cursor):
        pedidos.append(cursor)
        return {"itens": [{"nome": "ana"}, {"nome": "rui"}], "seguinte": "b"}

    assert procurar(obter, "rui") == {"nome": "rui"}
    assert pedidos == [None]


def test_nao_encontra():
    assert procurar(lambda c: {"itens": [], "seguinte": None}, "ana") is None
`
    },
    {
      min: 11,
      ficheiro: "t_construir_url.py",
      enunciado: "Escreve `construir_url(base, caminho, **parametros)`, que junta a base e o caminho com uma só barra entre eles e acrescenta os parâmetros depois de `?`, codificados com `urllib.parse.urlencode`, por ordem alfabética dos nomes. Os parâmetros a `None` ficam de fora, e sem parâmetros não há `?`. Escreve `cabecalhos(token=None)`, que devolve `{\"Accept\": \"application/json\"}` e, quando há token, também `Authorization` com `Bearer` e o token.",
      inicio: String.raw`def construir_url(base, caminho, **parametros):
    pass


def cabecalhos(token=None):
    pass
`,
      testes: String.raw`from t_construir_url import cabecalhos, construir_url


def test_uma_so_barra():
    assert construir_url("https://x.pt/", "/a") == "https://x.pt/a"
    assert construir_url("https://x.pt", "a") == "https://x.pt/a"


def test_parametros_por_ordem():
    assert (
        construir_url("https://x.pt", "a", pagina=2, filtro="b")
        == "https://x.pt/a?filtro=b&pagina=2"
    )


def test_codifica_e_ignora_none():
    assert (
        construir_url("https://x.pt", "a", q="pão e", z=None)
        == "https://x.pt/a?q=p%C3%A3o+e"
    )


def test_so_parametros_none():
    assert construir_url("https://x.pt", "a", z=None) == "https://x.pt/a"


def test_cabecalho_com_e_sem_token():
    assert cabecalhos() == {"Accept": "application/json"}
    assert cabecalhos("abc") == {
        "Accept": "application/json",
        "Authorization": "Bearer abc",
    }
`
    }
  ],
  24: [
    {
      min: 12,
      ficheiro: "t_consultas_loja.py",
      enunciado: "A base tem as tabelas `clientes (id, nome)` e `encomendas (id, cliente_id, valor)`. Recebes uma ligação `sqlite3`. Escreve `total_por_cliente(bd)`, que devolve a lista de tuplos `(nome, total)` por ordem alfabética, com 0 para quem não tem encomendas, e `melhores(bd, minimo)`, que devolve a lista de nomes, por ordem alfabética, cujo total é maior ou igual ao mínimo. Faz as contas em SQL e passa o mínimo como parâmetro.",
      inicio: String.raw`def total_por_cliente(bd):
    pass


def melhores(bd, minimo):
    pass
`,
      testes: String.raw`import sqlite3

import pytest
from t_consultas_loja import melhores, total_por_cliente


@pytest.fixture
def bd():
    ligacao = sqlite3.connect(":memory:")
    ligacao.execute("CREATE TABLE clientes (id INTEGER PRIMARY KEY, nome TEXT)")
    ligacao.execute(
        "CREATE TABLE encomendas (id INTEGER PRIMARY KEY, cliente_id INTEGER, valor INTEGER)"
    )
    ligacao.executemany(
        "INSERT INTO clientes VALUES (?, ?)", [(1, "Rui"), (2, "Ana"), (3, "Eva")]
    )
    ligacao.executemany(
        "INSERT INTO encomendas (cliente_id, valor) VALUES (?, ?)",
        [(1, 10), (1, 5), (2, 40)],
    )
    yield ligacao
    ligacao.close()


def test_totais_com_zero(bd):
    assert total_por_cliente(bd) == [("Ana", 40), ("Eva", 0), ("Rui", 15)]


def test_minimo_incluido(bd):
    assert melhores(bd, 15) == ["Ana", "Rui"]


def test_minimo_alto(bd):
    assert melhores(bd, 41) == []
`
    },
    {
      min: 12,
      ficheiro: "t_transferencia.py",
      enunciado: "A tabela `contas (nome, saldo)` já existe. Recebes uma ligação `sqlite3`. Escreve `saldo(bd, nome)`, que devolve o saldo ou `None` se a conta não existir, e `transferir(bd, origem, destino, valor)`, que passa o valor de uma conta para a outra. Se faltar saldo ou uma das contas não existir, levanta `ValueError` e nenhum saldo muda. No fim, a transferência tem de ficar gravada (commit).",
      inicio: String.raw`def saldo(bd, nome):
    pass


def transferir(bd, origem, destino, valor):
    pass
`,
      testes: String.raw`import sqlite3

import pytest
from t_transferencia import saldo, transferir


@pytest.fixture
def bd():
    ligacao = sqlite3.connect(":memory:")
    ligacao.execute("CREATE TABLE contas (nome TEXT PRIMARY KEY, saldo INTEGER)")
    ligacao.executemany("INSERT INTO contas VALUES (?, ?)", [("Ana", 50), ("Rui", 10)])
    ligacao.commit()
    yield ligacao
    ligacao.close()


def test_le_o_saldo(bd):
    assert saldo(bd, "Ana") == 50
    assert saldo(bd, "Eva") is None


def test_transfere_e_grava(bd):
    transferir(bd, "Ana", "Rui", 50)
    assert not bd.in_transaction
    assert (saldo(bd, "Ana"), saldo(bd, "Rui")) == (0, 60)


def test_sem_saldo_nada_muda(bd):
    with pytest.raises(ValueError):
        transferir(bd, "Rui", "Ana", 11)
    assert (saldo(bd, "Ana"), saldo(bd, "Rui")) == (50, 10)


def test_destino_desconhecido(bd):
    with pytest.raises(ValueError):
        transferir(bd, "Ana", "Eva", 5)
    assert saldo(bd, "Ana") == 50
`
    },
    {
      min: 11,
      ficheiro: "t_etiquetas_bd.py",
      enunciado: "Escreve `criar(bd)`, que cria a tabela `etiquetas (produto, etiqueta)` se ainda não existir e impede pares repetidos; `etiquetar(bd, produto, etiqueta)`, que grava o par e devolve `True`, ou `False` se já existia; e `produtos_com(bd, etiqueta)`, que devolve os produtos com essa etiqueta por ordem alfabética. Usa sempre parâmetros. `criar` pode ser chamada mais do que uma vez.",
      inicio: String.raw`def criar(bd):
    pass


def etiquetar(bd, produto, etiqueta):
    pass


def produtos_com(bd, etiqueta):
    pass
`,
      testes: String.raw`import sqlite3

import pytest
from t_etiquetas_bd import criar, etiquetar, produtos_com


@pytest.fixture
def bd():
    ligacao = sqlite3.connect(":memory:")
    criar(ligacao)
    yield ligacao
    ligacao.close()


def test_criar_duas_vezes(bd):
    etiquetar(bd, "pão", "novo")
    criar(bd)
    assert produtos_com(bd, "novo") == ["pão"]


def test_nao_repete(bd):
    assert etiquetar(bd, "pão", "novo") is True
    assert etiquetar(bd, "pão", "novo") is False
    assert produtos_com(bd, "novo") == ["pão"]


def test_por_ordem(bd):
    etiquetar(bd, "vinho", "bio")
    etiquetar(bd, "azeite", "bio")
    etiquetar(bd, "pão", "novo")
    assert produtos_com(bd, "bio") == ["azeite", "vinho"]


def test_texto_com_plica(bd):
    etiquetar(bd, "d'água", "x' OR '1'='1")
    assert produtos_com(bd, "bio") == []
    assert produtos_com(bd, "x' OR '1'='1") == ["d'água"]
`
    }
  ],
  25: [
    {
      min: 11,
      ficheiro: "t_atualizar_parcial.py",
      enunciado: "Escreve o miolo de uma rota `PATCH`, sem FastAPI. `atualizar(produtos, id_, dados)` recebe um dicionário de id para produto e altera só os campos enviados. Devolve `(200, produto)`, ou `(404, {\"detail\": \"não existe\"})`. Se `dados` tiver um campo que não seja `nome` ou `preco`, ou um `preco` que não seja um número maior que zero, devolve `(422, {\"campos\": [...]})` com os campos errados por ordem alfabética, sem alterar nada. O 404 tem prioridade sobre o 422.",
      inicio: String.raw`def atualizar(produtos, id_, dados):
    pass
`,
      testes: String.raw`from t_atualizar_parcial import atualizar


def test_altera_so_o_enviado():
    produtos = {1: {"nome": "pão", "preco": 1}}
    assert atualizar(produtos, 1, {"preco": 2}) == (200, {"nome": "pão", "preco": 2})
    assert produtos[1]["preco"] == 2


def test_nao_existe():
    assert atualizar({}, 9, {"cor": 1}) == (404, {"detail": "não existe"})


def test_campos_errados_nao_alteram_nada():
    produtos = {1: {"nome": "pão", "preco": 1}}
    assert atualizar(produtos, 1, {"preco": "2", "nome": "x", "cor": "z"}) == (
        422,
        {"campos": ["cor", "preco"]},
    )
    assert produtos == {1: {"nome": "pão", "preco": 1}}


def test_preco_zero():
    assert atualizar({1: {"nome": "pão", "preco": 1}}, 1, {"preco": 0})[0] == 422
`
    },
    {
      min: 11,
      ficheiro: "t_listagem.py",
      enunciado: "Escreve o miolo de uma rota de listagem. `listar(produtos, pagina=1, tamanho=10, procurar=\"\")` devolve `(200, corpo)`, em que o corpo tem `total` (quantos produtos correspondem à procura), `pagina` e `itens` (só os dessa página). A procura é no `nome`, sem distinguir maiúsculas. Uma página além do fim tem `itens` vazio. Se `pagina` for menor que 1, ou `tamanho` estiver fora de 1 a 100, devolve `(422, {\"detail\": \"paginação inválida\"})`.",
      inicio: String.raw`def listar(produtos, pagina=1, tamanho=10, procurar=""):
    pass
`,
      testes: String.raw`from t_listagem import listar


def test_segunda_pagina():
    produtos = [{"nome": n} for n in "abcde"]
    assert listar(produtos, pagina=2, tamanho=2) == (
        200,
        {"total": 5, "pagina": 2, "itens": [{"nome": "c"}, {"nome": "d"}]},
    )


def test_alem_do_fim():
    assert listar([{"nome": "a"}], pagina=3) == (
        200,
        {"total": 1, "pagina": 3, "itens": []},
    )


def test_procura_sem_maiusculas():
    codigo, corpo = listar([{"nome": "Pão"}, {"nome": "Leite"}], procurar="PÃ")
    assert corpo["itens"] == [{"nome": "Pão"}] and corpo["total"] == 1


def test_paginacao_invalida():
    for argumentos in ({"pagina": 0}, {"tamanho": 0}, {"tamanho": 101}):
        assert listar([], **argumentos) == (422, {"detail": "paginação inválida"})
`
    }
  ],
  26: [
    {
      min: 12,
      ficheiro: "t_tarefas_threads.py",
      soLocal: true,
      enunciado: "Escreve `correr_todas(funcao, itens, trabalhadores=4)`, que chama `funcao(item)` para cada item com um `ThreadPoolExecutor` e devolve dois dicionários, `(resultados, erros)`: o primeiro de item para resultado, o segundo de item para o texto do erro nos que levantaram uma exceção. Um erro num item não pode impedir os outros.",
      inicio: String.raw`def correr_todas(funcao, itens, trabalhadores=4):
    pass
`,
      testes: String.raw`from t_tarefas_threads import correr_todas


def test_todos_os_resultados():
    assert correr_todas(lambda n: n * 2, [1, 2, 3]) == ({1: 2, 2: 4, 3: 6}, {})


def test_os_erros_ficam_a_parte():
    assert correr_todas(int, ["1", "2"]) == ({"1": 1, "2": 2}, {})
    resultados, erros = correr_todas(lambda n: 1 / n, [1, 0])
    assert resultados == {1: 1.0}
    assert "division" in erros[0]


def test_corre_ao_mesmo_tempo():
    import threading

    barreira = threading.Barrier(3, timeout=5)
    resultados, erros = correr_todas(
        lambda n: barreira.wait() >= 0, [1, 2, 3], trabalhadores=3
    )
    assert erros == {}


def test_sem_itens():
    assert correr_todas(int, []) == ({}, {})
`
    },
    {
      min: 13,
      ficheiro: "t_primeiro_a_responder.py",
      soLocal: true,
      enunciado: "Escreve duas corotinas. `com_limite(corotina, segundos, por_omissao=None)` devolve o resultado da corotina, ou `por_omissao` se ela demorar mais do que esse tempo. `recolher(fontes, segundos)` recebe um dicionário de nome para função assíncrona sem argumentos, chama-as todas ao mesmo tempo com esse limite e devolve um dicionário de nome para resultado, com `None` nas que não chegaram a tempo.",
      inicio: String.raw`async def com_limite(corotina, segundos, por_omissao=None):
    pass


async def recolher(fontes, segundos):
    pass
`,
      testes: String.raw`import asyncio

from t_primeiro_a_responder import com_limite, recolher


def fonte(valor, espera=0):
    async def obter():
        await asyncio.sleep(espera)
        return valor

    return obter


def test_a_tempo():
    assert asyncio.run(com_limite(fonte(5)(), 1)) == 5


def test_fora_de_tempo():
    assert asyncio.run(com_limite(fonte(5, 5)(), 0.05, "tarde")) == "tarde"


def test_recolhe_por_nome():
    assert asyncio.run(recolher({"a": fonte(1), "b": fonte(2, 5)}, 0.1)) == {
        "a": 1,
        "b": None,
    }


def test_ao_mesmo_tempo():
    import time

    inicio = time.perf_counter()
    asyncio.run(recolher({n: fonte(n, 0.2) for n in "abcde"}, 5))
    assert time.perf_counter() - inicio < 0.8
`
    }
  ],
  27: [
    {
      min: 11,
      ficheiro: "t_ler_env.py",
      enunciado: "Escreve `ler_env(texto)`, que lê o conteúdo de um ficheiro `.env` e devolve um dicionário. Ignora linhas vazias e as que começam por `#`. Cada linha é `NOME=valor`: só conta o primeiro `=`, tiram-se os espaços das pontas do nome e do valor, e as aspas duplas à volta do valor. Uma linha sem `=` levanta `ValueError` com o número da linha, a contar de 1, na mensagem. Escreve `mascarar(config)`, que devolve uma cópia em que os valores das chaves com `CHAVE` ou `SENHA` no nome passam a `\"***\"`.",
      inicio: String.raw`def ler_env(texto):
    pass


def mascarar(config):
    pass
`,
      testes: String.raw`import pytest
from t_ler_env import ler_env, mascarar


def test_le_o_basico():
    assert ler_env('# nota\n\nPORTA = 80\nNOME="a b"\n') == {
        "PORTA": "80",
        "NOME": "a b",
    }


def test_so_o_primeiro_igual():
    assert ler_env("URL=x?a=1") == {"URL": "x?a=1"}


def test_linha_errada():
    with pytest.raises(ValueError, match="2"):
        ler_env("A=1\nlixo")


def test_mascara_sem_alterar():
    config = {"CHAVE_API": "x", "SENHA": "y", "PORTA": "80"}
    assert mascarar(config) == {"CHAVE_API": "***", "SENHA": "***", "PORTA": "80"}
    assert config["SENHA"] == "y"
`
    },
    {
      min: 12,
      ficheiro: "t_alertas.py",
      enunciado: "O serviço é verificado de minuto a minuto, e a lista `verificacoes` tem `True` (de pé) ou `False` (em baixo). Escreve `disponibilidade(verificacoes)`, que devolve a percentagem de `True` com duas casas decimais, ou 100.0 para uma lista vazia. Escreve `quando_alertar(verificacoes, seguidas=3)`, que devolve a lista dos índices em que se deve alertar: um só alerta por cada falha prolongada, no momento em que ela chega a esse número de `False` seguidos.",
      inicio: String.raw`def disponibilidade(verificacoes):
    pass


def quando_alertar(verificacoes, seguidas=3):
    pass
`,
      testes: String.raw`from t_alertas import disponibilidade, quando_alertar


def test_percentagem():
    assert disponibilidade([True, True, False]) == 66.67
    assert disponibilidade([]) == 100.0


def test_uma_falha_curta_nao_alerta():
    assert quando_alertar([True, False, False, True]) == []


def test_um_alerta_por_falha_prolongada():
    assert quando_alertar([False] * 6) == [2]


def test_duas_falhas_prolongadas():
    assert quando_alertar([False, False, True, False, False, False], seguidas=2) == [
        1,
        4,
    ]
`
    },
    {
      min: 11,
      ficheiro: "t_ordem_docker.py",
      enunciado: "Recebes um Dockerfile em texto. Escreve `instrucoes(texto)`, que devolve a lista de tuplos `(instrucao, resto)`, com a instrução em maiúsculas, ignorando linhas vazias e as que começam por `#`. Escreve `problemas(texto)`, que devolve por esta ordem: `\"sem FROM\"` se a primeira instrução não for `FROM`; `\"versão solta\"` se a imagem do primeiro `FROM` não tiver `:` ou acabar em `:latest`; `\"corre como root\"` se não houver nenhum `USER`. Podes assumir que cada instrução ocupa uma linha.",
      inicio: String.raw`def instrucoes(texto):
    pass


def problemas(texto):
    pass
`,
      testes: String.raw`from t_ordem_docker import instrucoes, problemas


def test_le_instrucoes():
    assert instrucoes("# x\nfrom python:3.13\n\nRUN pip install x") == [
        ("FROM", "python:3.13"),
        ("RUN", "pip install x"),
    ]


def test_sem_problemas():
    assert problemas("FROM python:3.13-slim\nUSER app") == []


def test_versao_solta():
    assert problemas("FROM python\nUSER app") == ["versão solta"]
    assert problemas("FROM python:latest AS base\nUSER app") == ["versão solta"]


def test_tudo_mal():
    assert problemas("RUN x\nFROM python") == [
        "sem FROM",
        "versão solta",
        "corre como root",
    ]
`
    }
  ],
  28: [
    {
      min: 11,
      ficheiro: "t_renomear.py",
      enunciado: "Escreve `plano(nomes, prefixo)`, que prepara a mudança de nome de ficheiros sem tocar em nada. Recebe uma lista de nomes e devolve uma lista de tuplos `(antigo, novo)`, por ordem alfabética do nome antigo. O novo é o prefixo, um hífen, um número com três algarismos a partir de 001 e a extensão original em minúsculas: `férias-001.jpg`. Escreve `conflitos(plano, existentes)`, que devolve, ordenados, os nomes novos que já estão em `existentes` e não vão ser libertados pelo próprio plano.",
      inicio: String.raw`def plano(nomes, prefixo):
    pass


def conflitos(plano, existentes):
    pass
`,
      testes: String.raw`from t_renomear import conflitos, plano


def test_numera_por_ordem():
    assert plano(["b.JPG", "a.png"], "férias") == [
        ("a.png", "férias-001.png"),
        ("b.JPG", "férias-002.jpg"),
    ]


def test_sem_extensao():
    assert plano(["LEIAME"], "x") == [("LEIAME", "x-001")]


def test_sem_conflitos():
    assert conflitos([("a.png", "x-001.png")], ["a.png", "b.png"]) == []


def test_com_conflito():
    assert conflitos([("a.png", "x-001.png")], ["a.png", "x-001.png"]) == ["x-001.png"]


def test_nome_que_vai_ser_libertado():
    assert conflitos([("a", "b"), ("b", "c")], ["a", "b"]) == []
`
    }
  ],
  29: [
    {
      min: 12,
      ficheiro: "t_gastos_grupo.py",
      enunciado: "Uma ideia de projeto pequeno: dividir despesas de grupo. Cada despesa é um tuplo `(quem_pagou, valor)`, em cêntimos. Escreve `saldos(pessoas, despesas)`, que divide o total em partes iguais e devolve um dicionário de pessoa para saldo: positivo se tem a receber, negativo se tem a pagar. Podes assumir que o total é divisível pelo número de pessoas. Levanta `ValueError` se alguém pagou e não está no grupo. Escreve `acertos(saldos)`, que devolve uma lista de tuplos `(de, para, valor)` que põe todos os saldos a zero.",
      inicio: String.raw`def saldos(pessoas, despesas):
    pass


def acertos(saldos):
    pass
`,
      testes: String.raw`import pytest
from t_gastos_grupo import acertos, saldos


def test_calcula_saldos():
    assert saldos(["Ana", "Rui", "Eva"], [("Ana", 900), ("Rui", 300)]) == {
        "Ana": 500,
        "Rui": -100,
        "Eva": -400,
    }


def test_pessoa_de_fora():
    with pytest.raises(ValueError):
        saldos(["Ana"], [("Rui", 10)])


def test_acertos_poem_tudo_a_zero():
    contas = {"Ana": 500, "Rui": -100, "Eva": -600, "Gil": 200}
    finais = dict(contas)
    for de, para, valor in acertos(contas):
        assert valor > 0
        finais[de] += valor
        finais[para] -= valor
    assert set(finais.values()) == {0}


def test_nada_a_acertar():
    assert acertos({"Ana": 0, "Rui": 0}) == []
`
    },
    {
      min: 11,
      ficheiro: "t_indice_readme.py",
      enunciado: "Escreve `indice(markdown)`, que gera o índice de um README. Cada linha que começa por `## ` ou `### ` dá um tuplo `(nivel, titulo, ancora)`, com o nível 2 ou 3. A âncora é o título em minúsculas com os espaços trocados por hífenes. As linhas dentro de blocos de código, delimitados por linhas que começam por três crases, não contam. Escreve `texto_indice(markdown)`, que devolve uma linha por título no formato `- [Título](#âncora)`, com dois espaços antes do hífen nos de nível 3.",
      inicio: String.raw`def indice(markdown):
    pass


def texto_indice(markdown):
    pass
`,
      testes: "from t_indice_readme import indice, texto_indice\n\n\ndef test_dois_niveis():\n    assert indice(\"# Projeto\\n## Como instalar\\ntexto\\n### Windows\") == [\n        (2, \"Como instalar\", \"como-instalar\"),\n        (3, \"Windows\", \"windows\"),\n    ]\n\n\ndef test_ignora_codigo():\n    crases = \"`\" * 3\n    assert indice(f\"{crases}bash\\n## não\\n{crases}\\n## Sim\") == [(2, \"Sim\", \"sim\")]\n\n\ndef test_em_texto():\n    assert (\n        texto_indice(\"## Como instalar\\n### Windows\")\n        == \"- [Como instalar](#como-instalar)\\n  - [Windows](#windows)\"\n    )\n\n\ndef test_sem_titulos():\n    assert indice(\"só texto\") == []\n    assert texto_indice(\"\") == \"\"\n"
    },
    {
      min: 12,
      ficheiro: "t_prioridades.py",
      enunciado: "Tens uma lista de funcionalidades para o teu projeto, cada uma um dicionário com `nome`, `valor` (1 a 5), `horas` e, opcionalmente, `depende` (lista de nomes). Escreve `planear(funcionalidades, horas)`, que escolhe uma de cada vez e devolve a lista dos nomes pela ordem escolhida. Em cada passo escolhe, entre as que cabem nas horas que restam e cujas dependências já foram escolhidas, a de maior valor; em caso de empate a de menos horas e, se continuar empatado, a primeira por ordem alfabética. Pára quando nenhuma servir.",
      inicio: String.raw`def planear(funcionalidades, horas):
    pass
`,
      testes: String.raw`from t_prioridades import planear


def test_por_valor():
    assert planear(
        [{"nome": "a", "valor": 2, "horas": 1}, {"nome": "b", "valor": 5, "horas": 1}],
        10,
    ) == ["b", "a"]


def test_desempates():
    assert planear(
        [
            {"nome": "c", "valor": 3, "horas": 2},
            {"nome": "b", "valor": 3, "horas": 2},
            {"nome": "d", "valor": 3, "horas": 1},
        ],
        10,
    ) == ["d", "b", "c"]


def test_respeita_as_horas():
    assert planear(
        [
            {"nome": "a", "valor": 5, "horas": 8},
            {"nome": "b", "valor": 4, "horas": 5},
            {"nome": "c", "valor": 1, "horas": 2},
        ],
        10,
    ) == ["a", "c"]


def test_respeita_dependencias():
    assert planear(
        [
            {"nome": "site", "valor": 5, "horas": 1, "depende": ["api"]},
            {"nome": "api", "valor": 1, "horas": 1},
        ],
        5,
    ) == ["api", "site"]


def test_sem_horas():
    assert planear([{"nome": "a", "valor": 5, "horas": 1}], 0) == []
`
    }
  ],
  30: [
    {
      min: 10,
      ficheiro: "t_anagramas.py",
      enunciado: "Pergunta de entrevista. Escreve `sao_anagramas(a, b)`, que diz se dois textos têm as mesmas letras o mesmo número de vezes, ignorando maiúsculas e espaços. Escreve `primeiro_unico(texto)`, que devolve o primeiro caractere que só aparece uma vez, ou `None`, sem ciclos encaixados.",
      inicio: String.raw`def sao_anagramas(a, b):
    pass


def primeiro_unico(texto):
    pass
`,
      testes: String.raw`from t_anagramas import primeiro_unico, sao_anagramas


def test_anagramas():
    assert sao_anagramas("Roma", "a mor") is True


def test_conta_repeticoes():
    assert sao_anagramas("aab", "abb") is False


def test_primeiro_que_nao_repete():
    assert primeiro_unico("abacb") == "c"


def test_todos_repetidos():
    assert primeiro_unico("aabb") is None
    assert primeiro_unico("") is None
`
    },
    {
      min: 11,
      ficheiro: "t_intervalos_juntos.py",
      enunciado: "Pergunta de entrevista. Escreve `juntar_intervalos(intervalos)`, que recebe uma lista de tuplos `(inicio, fim)`, por qualquer ordem, e devolve a lista ordenada com os que se tocam ou sobrepõem juntos num só: `(1, 3)` e `(3, 5)` dão `(1, 5)`. Não alteres a lista recebida. Escreve `tempo_ocupado(intervalos)`, que usa a primeira e devolve a soma das durações, sem contar sobreposições duas vezes.",
      inicio: String.raw`def juntar_intervalos(intervalos):
    pass


def tempo_ocupado(intervalos):
    pass
`,
      testes: String.raw`from t_intervalos_juntos import juntar_intervalos, tempo_ocupado


def test_sobrepostos():
    assert juntar_intervalos([(1, 4), (2, 6)]) == [(1, 6)]


def test_que_se_tocam():
    assert juntar_intervalos([(3, 5), (1, 3)]) == [(1, 5)]


def test_um_dentro_do_outro():
    assert juntar_intervalos([(1, 10), (2, 3)]) == [(1, 10)]


def test_separados():
    assert juntar_intervalos([(5, 6), (1, 2)]) == [(1, 2), (5, 6)]


def test_nao_altera():
    dados = [(5, 6), (1, 2)]
    juntar_intervalos(dados)
    assert dados == [(5, 6), (1, 2)]


def test_tempo():
    assert tempo_ocupado([(1, 4), (2, 6), (8, 9)]) == 6
    assert tempo_ocupado([]) == 0
`
    },
    {
      min: 11,
      ficheiro: "t_saldo_diario.py",
      enunciado: "Exercício de código ao vivo. Escreve `melhor_dia(precos)`, que recebe os preços de um produto dia a dia e devolve o maior lucro possível comprando num dia e vendendo num dia posterior, ou 0 se nunca compensar. Faz uma só passagem. Escreve `acumulados(valores)`, que devolve a lista das somas parciais: de 1, 2, 3 sai `[1, 3, 6]`.",
      inicio: String.raw`def melhor_dia(precos):
    pass


def acumulados(valores):
    pass
`,
      testes: String.raw`from t_saldo_diario import acumulados, melhor_dia


def test_compra_antes_de_vender():
    assert melhor_dia([7, 1, 5, 3, 6, 4]) == 5


def test_sempre_a_descer():
    assert melhor_dia([5, 4, 1]) == 0


def test_poucos_dias():
    assert melhor_dia([]) == 0
    assert melhor_dia([3]) == 0


def test_somas_parciais():
    assert acumulados([1, 2, 3]) == [1, 3, 6]
    assert acumulados([]) == []
`
    }
  ]
};

CURSO.perguntasTeste = {
  1: [
    { p: "Escreves `python apresentacao.py` e o terminal responde que o ficheiro não existe. O que verificas primeiro?",
      o: ["Em que pasta estás, com `pwd` e `ls`", "Se o Python está atualizado", "Se o ficheiro tem erros de sintaxe"], c: 0,
      e: "O terminal procura o ficheiro na pasta onde estás. Um erro de sintaxe só apareceria depois de o ficheiro ser encontrado." },
    { p: "O que faz `cd ..`?",
      o: ["Sobe para a pasta que contém a atual", "Mostra o que há na pasta", "Volta à pasta onde estavas antes"], c: 0,
      e: "Os dois pontos seguidos são sempre a pasta de cima." },
    { p: "A linha do terminal começa por `>>>`. O que podes escrever ali?",
      o: ["Só código Python", "Comandos como `ls` e `cd`", "As duas coisas"], c: 0,
      e: "É o REPL. Para voltar aos comandos do terminal, sai com `exit()`." },
    { p: "Para que serve o ambiente virtual do curso?",
      o: ["Guardar as bibliotecas deste projeto separadas das outras", "Correr os programas deste projeto mais depressa do que os outros", "Proteger o computador de vírus"], c: 0,
      e: "Cada projeto fica com as suas bibliotecas e versões, sem estragar as dos outros." },
    { p: "`No module named pytest`, e ontem funcionava. Qual é a causa mais provável?",
      o: ["O ambiente virtual não está ativo neste terminal", "O pytest foi apagado quando o computador se desligou", "Os testes têm um erro"], c: 0,
      e: "Cada terminal novo começa sem o ambiente ativo. O prompt deve começar por `(.venv)`." },
    { p: "Escreves código no REPL e fechas o terminal. O que acontece ao código?",
      o: ["Perde-se", "Fica em `rascunho.py`", "Volta a aparecer quando abres o REPL"], c: 0,
      e: "O REPL serve para experimentar. O que queres guardar escreve-se num ficheiro." }
  ],
  2: [
    { p: "`idade = input(\"Idade? \")` e depois `idade + 1`. O que acontece?",
      o: ["Dá `TypeError`, porque `idade` é texto", "Soma 1 à idade", "Junta o 1 ao fim do texto, como em `201`"], c: 0,
      e: "`input` devolve sempre texto. Falta converter com `int(idade)`." },
    { p: "Que tipo tem o resultado de `10 / 5`?",
      o: ["`float`", "`int`", "Depende de a divisão ser exata"], c: 0,
      e: "`/` dá sempre `float`: o resultado é `2.0`. Para um inteiro usa-se `//`." },
    { p: "Que instrução mostra `Total: 7.50` quando `t = 7.5`?",
      o: ["`print(f\"Total: {t:.2f}\")`", "`print(\"Total: {t:.2f}\")`", "`print(f\"Total: {t}\")`"], c: 0,
      e: "Sem o `f` as chavetas aparecem tal e qual, e sem `:.2f` aparece `7.5`." },
    { p: "Um traceback tem oito linhas. Por qual começas?",
      o: ["Pela última, que diz o tipo de erro", "Pela primeira, onde o erro começou", "Pela mais comprida"], c: 0,
      e: "A última linha diz o que correu mal. Depois sobe-se até à linha do teu ficheiro." }
  ],
  3: [
    { p: "Uma função tem `return total` e, na linha a seguir, `print(total)`. O que acontece ao `print`?",
      o: ["Nunca corre", "Corre depois de a função devolver", "Dá erro de sintaxe"], c: 0,
      e: "O `return` acaba a função naquele momento." },
    { p: "Qual destas definições dá erro?",
      o: ["`def f(a=1, b):`", "`def f(a, b=1):`", "`def f(a=1, b=2):`"], c: 0,
      e: "Os parâmetros com valor por omissão vêm depois dos que não têm." },
    { p: "Porque é que uma função deve devolver o resultado em vez de o mostrar com `print`?",
      o: ["Porque quem a chama pode usar o valor e testá-lo", "Porque o `print` é mais lento", "Porque `print` não funciona dentro de funções"], c: 0,
      e: "Um valor impresso só serve para ser lido por uma pessoa." },
    { p: "Que teste faz mais falta a uma função `desconto(preco, percentagem)` que já tem um teste com 10 por cento?",
      o: ["Um com 0 ou 100 por cento", "Um com 20 por cento", "O mesmo teste com outro nome"], c: 0,
      e: "Os erros escondem-se nos limites. Um teste com 20 por cento repete o que o de 10 já prova." }
  ],
  4: [
    { p: "Qual é a forma certa de testar se `x` é 1 ou 2?",
      o: ["`x == 1 or x == 2`", "`x == 1 or 2`", "`x = 1 or x = 2`"], c: 0,
      e: "`x == 1 or 2` é sempre verdadeiro, porque o 2 sozinho conta como verdadeiro." },
    { p: "O que acontece em `n != 0 and 10 / n > 1` quando `n` é 0?",
      o: ["Dá `False`, sem erro", "Dá `ZeroDivisionError`", "Dá `None`"], c: 0,
      e: "O `and` pára no primeiro valor falso, por isso a divisão nem é feita." },
    { p: "Qual é o contrário de `idade >= 18 and tem_carta`?",
      o: ["`idade < 18 or not tem_carta`", "`idade < 18 and not tem_carta`", "`idade <= 18 or not tem_carta`"], c: 0,
      e: "Ao negar, o `and` passa a `or` e cada parte é negada. O contrário de `>=` é `<`." },
    { p: "Uma função recebe um preço negativo, o que não faz sentido. O que deve fazer?",
      o: ["Levantar `ValueError`", "Devolver 0", "Imprimir um aviso e continuar"], c: 0,
      e: "Devolver 0 ou continuar esconde o erro e faz com que apareça mais tarde, longe da causa." }
  ],
  5: [
    { p: "Quantas vezes corre o corpo de `for i in range(3, 8)`?",
      o: ["5", "6", "8"], c: 0,
      e: "Vai de 3 a 7. São 8 menos 3 voltas." },
    { p: "Um `while saldo > 0:` nunca acaba. Qual é a causa mais provável?",
      o: ["O corpo não altera `saldo`", "O `saldo` começou negativo", "Falta um `else`"], c: 0,
      e: "Se nada dentro do ciclo muda a condição, ela fica verdadeira para sempre." },
    { p: "Queres somar os números de uma lista. Onde pões `total = 0`?",
      o: ["Antes do ciclo", "Na primeira linha dentro do ciclo", "Depois do ciclo"], c: 0,
      e: "Dentro do ciclo, o total voltaria a zero em cada volta." },
    { p: "Dois ciclos encaixados percorrem cada um 1000 elementos. Quantas vezes corre o corpo de dentro?",
      o: ["1 000 000", "2000", "1000"], c: 0,
      e: "O de dentro dá 1000 voltas por cada uma das 1000 do de fora." }
  ],
  6: [
    { p: "`nomes = nomes.sort()`. Quanto vale `nomes` a seguir?",
      o: ["`None`", "A lista ordenada", "A lista original"], c: 0,
      e: "`sort` altera a lista e devolve `None`, e a atribuição deita fora a lista." },
    { p: "`lista = [1, 2, 3]`. O que dá `lista[1:10]`?",
      o: ["`[2, 3]`", "`IndexError`", "`[1, 2, 3]`"], c: 0,
      e: "As fatias não dão erro quando passam do fim. Só um índice sozinho, como `lista[10]`, dá." },
    { p: "Qual destas cria um tuplo com um só elemento?",
      o: ["`(5,)`", "`(5)`", "`tuple(5)`"], c: 0,
      e: "É a vírgula que faz o tuplo. `(5)` é só o número 5." },
    { p: "Como juntas `[\"a\", \"b\"]` no texto `a-b`?",
      o: ["`\"-\".join([\"a\", \"b\"])`", "`[\"a\", \"b\"].join(\"-\")`", "`\"-\" + [\"a\", \"b\"]`"], c: 0,
      e: "O `join` é um método do texto separador e recebe a lista." }
  ],
  7: [
    { p: "Qual destes valores não pode ser chave de um dicionário?",
      o: ["Uma lista", "Um tuplo de números", "Um número"], c: 0,
      e: "As chaves têm de ser imutáveis, e uma lista pode mudar." },
    { p: "`d[\"x\"]` e `d.get(\"x\")` quando a chave não existe: qual é a diferença?",
      o: ["O primeiro dá `KeyError` e o segundo devolve `None`", "Os dois devolvem `None`", "O primeiro cria a chave e o segundo devolve só o valor `None`"], c: 0,
      e: "Usa-se `d[\"x\"]` quando a chave tem de existir, e `get` quando a falta é normal." },
    { p: "Como crias um conjunto vazio?",
      o: ["`set()`", "`{}`", "`[]`"], c: 0,
      e: "`{}` cria um dicionário vazio." },
    { p: "Que expressão dá os inscritos que não apareceram, com dois conjuntos?",
      o: ["`inscritos - presentes`", "`presentes - inscritos`", "`inscritos & presentes`"], c: 0,
      e: "A diferença fica com o que está no primeiro e não no segundo." }
  ],
  8: [
    { p: "Em `def f(a, *, b):`, o que faz o asterisco sozinho?",
      o: ["Obriga a escrever `b=` na chamada", "Torna `b` opcional", "Aceita vários valores em `a`"], c: 0,
      e: "Tudo o que vem depois do `*` só se passa pelo nome." },
    { p: "`sorted(alunos, key=nota())` dá erro. O que falta corrigir?",
      o: ["Passar a função sem a chamar: `key=nota`", "Trocar `sorted` por `sort`", "Acrescentar outro argumento: `reverse=True`"], c: 0,
      e: "`key` quer a função, para a chamar com cada elemento." },
    { p: "Que docstring é mais útil para `limpar(texto)`?",
      o: ["`\"\"\"Devolve o texto sem espaços repetidos nem pontuação.\"\"\"`", "`\"\"\"Esta função recebe um texto, limpa esse texto e devolve-o.\"\"\"`", "`\"\"\"Função limpar, versão 2.\"\"\"`"], c: 0,
      e: "Diz o que o nome não diz: o que se considera limpar." },
    { p: "O que faz o Python se chamares `f(\"a\")` com `def f(n: int):`?",
      o: ["Corre a função normalmente", "Dá `TypeError` na chamada", "Converte o texto em número"], c: 0,
      e: "As anotações servem a quem lê, ao editor e ao mypy. O Python ignora-as ao correr." }
  ],
  9: [
    { p: "Como guardas um preço de 19,99 euros para fazer somas exatas?",
      o: ["Em cêntimos, como `1999`", "Como `19.99`", "Em texto, como `\"19,99\"`"], c: 0,
      e: "Os `float` guardam aproximações. Inteiros em cêntimos, ou `Decimal`, dão contas exatas." },
    { p: "Porque é que se escreve `x is None` e não `x == None`?",
      o: ["Porque `None` é um só objeto e `is` pergunta se é esse", "Porque `==` dá erro com `None`", "Porque `is` é uma versão mais antiga e mais rápida de `==`"], c: 0,
      e: "`==` pode ser redefinido por uma classe. `is` compara a identidade." },
    { p: "Um ficheiro mostra `JoÃ£o` em vez de `João`. O que aconteceu?",
      o: ["Foi gravado em UTF-8 e lido com outra codificação", "O ficheiro ficou corrompido", "O nome foi escrito num computador sem teclado português"], c: 0,
      e: "Os bytes estão certos. Lê-se com `encoding=\"utf-8\"`." },
    { p: "`if desconto:` não corre quando o desconto é 0. Como distingues 0 de \"não indicado\"?",
      o: ["`if desconto is not None:`", "`if desconto == True:`", "`if bool(desconto):`"], c: 0,
      e: "O 0 conta como falso. Só a comparação com `None` separa os dois casos." }
  ],
  10: [
    { p: "Qual é o problema de `except: pass`?",
      o: ["Esconde todos os erros, mesmo os que não esperavas", "É mais lento do que um `if`", "Só apanha erros de sintaxe e deixa passar todos os outros"], c: 0,
      e: "O programa continua com dados errados e ninguém fica a saber." },
    { p: "Onde deves pôr as linhas que não podem falhar com o erro esperado?",
      o: ["Fora do `try`", "Todas dentro do `try`", "Dentro do `except`"], c: 0,
      e: "Um `try` curto evita apanhar por engano o erro de outra linha." },
    { p: "Quando corre o `else` de um `try`?",
      o: ["Quando o `try` acaba sem exceção", "Quando nenhum `except` apanha o erro", "Sempre, no fim"], c: 0,
      e: "O que corre sempre é o `finally`." },
    { p: "Dentro de um `except`, o que faz `raise` sozinho?",
      o: ["Volta a levantar a mesma exceção", "Acaba o programa sem mensagem", "Levanta um `ValueError` vazio"], c: 0,
      e: "Serve para registar o erro e deixar que quem chamou o trate." },
    { p: "Porque se cria uma exceção como `SaldoInsuficiente`?",
      o: ["Para quem chama poder tratar esse caso à parte", "Para o erro aparecer a vermelho", "Porque `ValueError` não aceita mensagem"], c: 0,
      e: "Com um tipo próprio, `except SaldoInsuficiente` apanha só esse caso." }
  ],
  11: [
    { p: "Pedem-te \"um relatório das vendas\". Qual é o melhor primeiro passo?",
      o: ["Pedir um exemplo do resultado e dos dados de entrada", "Escrever a função que lê o ficheiro e ver o que lá vem dentro", "Escolher a biblioteca de gráficos"], c: 0,
      e: "Um exemplo concreto mostra as dúvidas antes de haver código para deitar fora." },
    { p: "Qual destas funções é mais fácil de testar?",
      o: ["Uma que recebe uma lista e devolve um total", "Uma que lê um ficheiro e imprime o total", "Uma que pede os valores com `input`"], c: 0,
      e: "Só depende do que recebe, e o resultado verifica-se com um `assert`." },
    { p: "Um script acaba com código de saída 1. O que quer dizer?",
      o: ["Que falhou", "Que correu bem", "Que processou um ficheiro"], c: 0,
      e: "Zero é sucesso. Qualquer outro número é falha." },
    { p: "Para que serve `if __name__ == \"__main__\":`?",
      o: ["Para o ficheiro se poder importar sem o programa correr", "Para o Python encontrar a função `main` e correr só essa", "Para o programa correr mais depressa"], c: 0,
      e: "O Python não procura nenhuma função `main`. Esta condição só é verdadeira quando o ficheiro é corrido diretamente." }
  ],
  12: [
    { p: "Porque se usa `with open(...)`?",
      o: ["Para o ficheiro ser fechado mesmo que haja um erro", "Para o ficheiro ser lido mais depressa", "Para o ficheiro ser criado se ainda não existir na pasta"], c: 0,
      e: "Ao sair do bloco, o ficheiro é sempre fechado." },
    { p: "Abres com `\"w\"` um ficheiro que já tem dados. O que acontece?",
      o: ["O conteúdo é apagado logo ao abrir", "As linhas novas vão para o fim", "Dá `FileExistsError`"], c: 0,
      e: "Para acrescentar usa-se `\"a\"`. Para recusar um ficheiro existente, `\"x\"`." },
    { p: "Qual destes textos é JSON válido?",
      o: ["`{\"ativo\": true}`", "`{'ativo': true}`", "`{\"ativo\": True}`"], c: 0,
      e: "O JSON só aceita aspas duplas e escreve `true` em minúsculas." },
    { p: "Um CSV de 10 000 linhas tem 12 com o preço em branco. O que fazes?",
      o: ["Processas as outras e registas quais ficaram de fora", "Usas 0 no preço dessas", "Saltas essas linhas e entregas o total sem dizer nada"], c: 0,
      e: "Um 0 inventado ou uma linha perdida em silêncio estragam o total sem ninguém dar por isso." }
  ],
  13: [
    { p: "Crias um ficheiro teu chamado `random.py` e `import random` deixa de ter `randint`. Porquê?",
      o: ["O Python encontra primeiro o teu ficheiro", "O módulo foi desinstalado sem querer", "Falta ativar o ambiente"], c: 0,
      e: "A pasta do programa vem antes da biblioteca padrão. Muda o nome do ficheiro." },
    { p: "`a.py` importa `b.py` e `b.py` importa `a.py`. Qual é a melhor solução?",
      o: ["Passar o que os dois usam para um terceiro módulo", "Juntar um `try` à volta dos imports dos dois ficheiros", "Repetir o código nos dois"], c: 0,
      e: "A dependência circular mostra que falta uma peça comum." },
    { p: "O que entra no repositório git?",
      o: ["O ficheiro com as dependências, sem a pasta `.venv`", "A pasta `.venv` completa, para todos terem o mesmo", "Nenhum dos dois"], c: 0,
      e: "A pasta recria-se a partir da lista, e depende do sistema de cada um." },
    { p: "Porque se evita `from modulo import *`?",
      o: ["Não se sabe de onde vem cada nome, e pode tapar outros", "Importa o módulo duas vezes, e o programa fica mais lento", "Só funciona com módulos teus"], c: 0,
      e: "Com `from modulo import nome`, vê-se logo a origem." }
  ],
  14: [
    { p: "Onde se deve criar a lista de itens de cada carrinho?",
      o: ["No `__init__`, com `self.itens = []`", "No corpo da classe, com `itens = []`", "Numa variável global"], c: 0,
      e: "No corpo da classe, a lista seria a mesma para todos os carrinhos." },
    { p: "`print(conta)` mostra `<Conta object at 0x...>`. O que falta à classe?",
      o: ["Um `__repr__`", "Um `__print__`", "Um `__init__`"], c: 0,
      e: "O `__repr__` devolve o texto que representa o objeto." },
    { p: "Um `Relatorio` precisa de enviar emails. O que preferes?",
      o: ["Receber um objeto que envia emails", "Herdar da classe que envia emails", "Copiar o código de envio"], c: 0,
      e: "Um relatório não é um email. Receber a peça permite trocá-la e testá-la." },
    { p: "O que ganhas com `@dataclass(frozen=True)`?",
      o: ["Os objetos não se podem alterar depois de criados", "Os objetos ocupam menos memória", "Os tipos passam a ser verificados ao correr"], c: 0,
      e: "Alterar um campo dá `FrozenInstanceError`." }
  ],
  15: [
    { p: "Quanto da memória usa um gerador que dá um milhão de números?",
      o: ["Quase nada, porque só tem um de cada vez", "O mesmo que uma lista com todos os números", "Metade de uma lista"], c: 0,
      e: "Cada valor só é criado quando é pedido." },
    { p: "`g = (n for n in range(3))`. Fazes `sum(g)` e depois `max(g)`. O que acontece?",
      o: ["`max` dá `ValueError`, porque o gerador já acabou", "`max` dá 2, porque o gerador volta ao princípio", "`max` dá 0"], c: 0,
      e: "O `sum` gastou-o. Se precisas dos valores duas vezes, guarda uma lista." },
    { p: "O que sinaliza que um iterador chegou ao fim?",
      o: ["A exceção `StopIteration`", "O valor `None` no lugar do elemento", "O valor `False`"], c: 0,
      e: "O `for` apanha-a por ti e acaba o ciclo." },
    { p: "O que faz a palavra `yield` a uma função?",
      o: ["Chamá-la passa a devolver um gerador", "Passa a correr em paralelo com as outras", "Passa a devolver uma lista"], c: 0,
      e: "O corpo só avança quando se pede o valor seguinte." }
  ],
  16: [
    { p: "Porque se usa `functools.wraps` num decorador?",
      o: ["Para manter o nome e a docstring da função original", "Para o decorador poder receber argumentos entre parênteses", "Para a função correr mais depressa"], c: 0,
      e: "Sem ele, os erros e a ajuda mostram o nome da função de dentro." },
    { p: "O que é o mesmo que pôr `@medir` por cima de `def f()`?",
      o: ["`f = medir(f)`", "`medir(f())`", "`f = medir()`"], c: 0,
      e: "O decorador recebe a função e o que devolver fica com o nome dela." },
    { p: "Em que função faz sentido `functools.cache`?",
      o: ["Uma que dá sempre o mesmo resultado para os mesmos argumentos", "Uma que devolve a hora atual", "Uma que grava na base de dados e é chamada muitas vezes por dia"], c: 0,
      e: "O resultado guardado só está certo se não depender de mais nada." },
    { p: "Para que serve `nonlocal`?",
      o: ["Para alterar uma variável da função de fora", "Para ler uma variável global dentro da função", "Para criar uma constante"], c: 0,
      e: "Para ler não é preciso. Para atribuir, sem `nonlocal` cria-se uma variável local nova." }
  ],
  17: [
    { p: "Qual é a vantagem de `Counter(palavras)` sobre um dicionário feito à mão?",
      o: ["Conta numa linha e tem `most_common`", "Aceita chaves repetidas", "Mantém as palavras por ordem alfabética"], c: 0,
      e: "É um dicionário com o padrão de contar já feito." },
    { p: "Como guardas a hora de um acontecimento num servidor?",
      o: ["Com fuso, em UTC", "Na hora local do servidor, sem fuso", "Em texto, como `14:30`"], c: 0,
      e: "Converte-se para a hora de cada pessoa só ao mostrar." },
    { p: "Para validar um email num formulário, o que é razoável?",
      o: ["Uma verificação simples e um email de confirmação", "Uma expressão regular que cubra toda a norma", "Aceitar qualquer texto"], c: 0,
      e: "Só a confirmação prova que o email existe. A expressão completa é ilegível." },
    { p: "Porque se escreve `r\"\\d+\"` com o `r`?",
      o: ["Para o Python deixar as barras como estão", "Para a procura ignorar maiúsculas", "Para o texto passar a ser uma expressão regular"], c: 0,
      e: "É só uma string em que `\\` não tem significado especial." }
  ],
  18: [
    { p: "Fazes `x in lista` dentro de um ciclo com 100 000 voltas e fica lento. O que mudas?",
      o: ["Converter a lista num conjunto antes do ciclo", "Ordenar a lista por ordem crescente antes do ciclo", "Trocar o `for` por `while`"], c: 0,
      e: "Num conjunto, a procura não depende do tamanho." },
    { p: "O que é preciso para usar pesquisa binária?",
      o: ["Os dados estarem ordenados", "Os dados serem números", "Não haver repetidos"], c: 0,
      e: "É a ordem que permite deitar fora metade em cada passo." },
    { p: "Um algoritmo O(n²) demora 1 segundo com 1000 elementos. Quanto demora com 10 000?",
      o: ["Cerca de 100 segundos", "Cerca de 10 segundos", "Cerca de 2 segundos"], c: 0,
      e: "Dez vezes mais dados dão 10 vezes 10 mais trabalho." },
    { p: "Que estrutura usas para atender pedidos pela ordem de chegada?",
      o: ["`deque`, com `append` e `popleft`", "Uma lista, com `append` e `pop()`", "Um conjunto"], c: 0,
      e: "`pop()` tira o último a chegar. `popleft` tira o primeiro sem empurrar os outros." }
  ],
  19: [
    { p: "A cobertura é de 100 por cento. O que podes concluir?",
      o: ["Que todas as linhas correram durante os testes", "Que o código não tem bugs", "Que todos os casos possíveis foram verificados"], c: 0,
      e: "Uma linha pode correr sem que nenhum `assert` olhe para o resultado." },
    { p: "Um teste passa sozinho e falha quando corre com os outros. O que suspeitas?",
      o: ["Que os testes partilham estado", "Que o pytest tem um bug", "Que o teste é lento e excede o limite"], c: 0,
      e: "Cada teste deve preparar os seus dados, por exemplo com uma fixture." },
    { p: "Porque é que o teste deve falhar antes de escreveres o código?",
      o: ["Para provar que ele deteta a falta do código", "Porque o pytest obriga a ver primeiro uma falha", "Para aumentar a cobertura"], c: 0,
      e: "Um teste que nunca falhou pode não estar a testar nada." },
    { p: "Para que serve `@pytest.mark.parametrize`?",
      o: ["Correr o mesmo teste com vários valores", "Marcar testes lentos", "Partilhar dados entre vários ficheiros de testes"], c: 0,
      e: "Cada conjunto de valores aparece como um teste separado." }
  ],
  20: [
    { p: "O que apanha o mypy que o ruff não apanha?",
      o: ["Passar um `str` a uma função que pede `int`", "Um import que não é usado em lado nenhum do ficheiro", "Uma linha demasiado comprida"], c: 0,
      e: "O mypy segue os tipos entre funções. O ruff vê regras de estilo e erros comuns." },
    { p: "O que quer dizer `str | None` no retorno de uma função?",
      o: ["Que quem chama tem de tratar o caso `None`", "Que a função devolve texto vazio quando falha", "Que o retorno é opcional de escrever"], c: 0,
      e: "O mypy avisa se usares o resultado como texto sem verificar." },
    { p: "Porque se correm as verificações também na CI, se já há pre-commit?",
      o: ["Porque o pre-commit pode não estar instalado, ou ser saltado", "Porque a CI corrige sozinha os problemas que encontra no código", "Porque a CI é mais rápida"], c: 0,
      e: "A CI é a única verificação igual para toda a equipa." },
    { p: "Quando preferes um `Protocol` a uma classe base?",
      o: ["Quando só importa que o objeto tenha certos métodos", "Quando queres partilhar código entre classes", "Quando queres impedir a criação de objetos"], c: 0,
      e: "As classes nem precisam de saber que o `Protocol` existe." }
  ],
  21: [
    { p: "Qual é a melhor mensagem de commit?",
      o: ["`Corrigir o total quando o carrinho está vazio`", "`correções`", "`Alterar carrinho.py, linha 42, e testes do carrinho`"], c: 0,
      e: "Diz o que muda no comportamento. O ficheiro e a linha já se veem no diff." },
    { p: "O que é um conflito no git?",
      o: ["Dois ramos alteraram as mesmas linhas de forma diferente", "Duas pessoas fizeram commits no mesmo dia em ramos diferentes", "Um commit com testes a falhar"], c: 0,
      e: "O git junta sozinho o que não se cruza. No resto, tem de ser uma pessoa a decidir." },
    { p: "Enganaste-te na mensagem do último commit, que ainda não enviaste. O que usas?",
      o: ["`git commit --amend`", "`git revert HEAD`", "`git push --force`"], c: 0,
      e: "Reescrever é seguro enquanto o commit só existe no teu computador." },
    { p: "O teu pull request tem 1500 linhas e mistura uma correção com uma limpeza. O que fazes?",
      o: ["Divides em dois pull requests", "Pedes revisão a mais pessoas", "Explicas tudo num comentário comprido"], c: 0,
      e: "Uma revisão boa precisa de uma alteração pequena com um só assunto." },
    { p: "Um colega comenta: \"porque não usas um conjunto aqui?\". Discordas. O que respondes?",
      o: ["Explicas a razão e perguntas se a pessoa vê algum problema", "Mudas como a pessoa sugeriu, para não atrasar o pull request", "Marcas como resolvido e segues"], c: 0,
      e: "A revisão é uma conversa sobre o código. A razão pode acabar num comentário útil." },
    { p: "Enviaste por engano uma chave de API para o repositório. Qual é o primeiro passo?",
      o: ["Revogar a chave no serviço", "Apagar a linha num commit novo", "Tornar o repositório privado"], c: 0,
      e: "A chave continua no histórico e pode já ter sido copiada. Só revogá-la resolve." },
    { p: "O que faz `git switch -c correcao-login`?",
      o: ["Cria um ramo e muda para ele", "Copia o repositório", "Guarda as alterações num commit"], c: 0,
      e: "O `-c` vem de create. Sem ele, só muda para um ramo que já existe." },
    { p: "Qual é a diferença entre `git fetch` e `git pull`?",
      o: ["O `fetch` só descarrega, o `pull` também junta ao teu ramo", "O `fetch` envia os teus commits, o `pull` recebe os dos outros", "São dois nomes para o mesmo"], c: 0,
      e: "Com `fetch`, vês primeiro o que mudou." },
    { p: "Porque se trabalha num ramo e não diretamente no principal?",
      o: ["Para o principal estar sempre pronto a usar", "Porque o git não deixa fazer commits no principal", "Para o histórico ficar mais pequeno"], c: 0,
      e: "O trabalho a meio fica isolado até estar revisto e testado." },
    { p: "O que deve estar no `.gitignore`?",
      o: ["`.venv` e `__pycache__`", "Os ficheiros de testes", "O `README.md`"], c: 0,
      e: "Ignora-se o que é gerado, o que é local e os segredos." }
  ],
  22: [
    { p: "Um utilizador relata um erro que não consegues ver. Qual é o primeiro passo?",
      o: ["Encontrar os passos que o fazem aparecer", "Alterar o código onde parece estar o problema", "Atualizar as bibliotecas"], c: 0,
      e: "Sem o reproduzir, não consegues saber se o corrigiste." },
    { p: "Funcionava na versão 10 e falha na 26. Como encontras a alteração culpada mais depressa?",
      o: ["Testar a do meio e repetir na metade certa", "Testar uma a uma, por ordem, a partir da 11", "Ler todas as alterações"], c: 0,
      e: "Quatro testes chegam para 16 versões. É o que faz o `git bisect`." },
    { p: "O que faz `breakpoint()`?",
      o: ["Pára o programa ali e abre o depurador", "Sai do ciclo e continua na linha a seguir", "Acaba o programa"], c: 0,
      e: "A partir daí vês as variáveis e avanças linha a linha." },
    { p: "O programa está lento. O que fazes primeiro?",
      o: ["Medir com o cProfile", "Reescrever os ciclos como compreensões", "Usar threads"], c: 0,
      e: "O tempo quase nunca está onde se pensa." }
  ],
  23: [
    { p: "A API responde 401. O que quer dizer?",
      o: ["A autenticação falta ou é inválida", "O endereço pedido não existe na API", "O servidor rebentou"], c: 0,
      e: "O endereço inexistente é 404 e as falhas do servidor começam em 500." },
    { p: "Porque deves dar sempre um `timeout` a um pedido?",
      o: ["Para o programa não ficar preso se o servidor não responder", "Para o pedido ser mais rápido do que os que não têm limite", "Porque a API o exige"], c: 0,
      e: "Sem limite, um servidor parado pára também o teu programa." },
    { p: "Qual destes pedidos é perigoso repetir às cegas depois de um timeout?",
      o: ["`POST /pagamentos`", "`GET /produtos`", "`DELETE /produtos/7`"], c: 0,
      e: "O primeiro pode ter chegado, e repetir cobra duas vezes. Os outros dois deixam tudo no mesmo estado." },
    { p: "Onde guardas a chave da API?",
      o: ["Numa variável de ambiente", "Numa constante no código", "Num comentário no README"], c: 0,
      e: "O que entra no repositório fica no histórico, mesmo depois de apagado." },
    { p: "Porque se testa com um dublê em vez da API verdadeira?",
      o: ["Para o teste ser rápido e poder simular falhas", "Porque a API verdadeira dá respostas erradas", "Para não ser preciso escrever `assert`"], c: 0,
      e: "Um erro 500 ou um timeout são difíceis de provocar a pedido." }
  ],
  24: [
    { p: "Qual é a diferença entre `WHERE` e `HAVING`?",
      o: ["`WHERE` filtra linhas, `HAVING` filtra grupos", "`HAVING` é mais rápido", "`WHERE` só filtra números, `HAVING` filtra texto"], c: 0,
      e: "`HAVING` corre depois do `GROUP BY`, por isso pode usar somas e contagens." },
    { p: "Uma consulta por email é lenta numa tabela com milhões de linhas. O que experimentas primeiro?",
      o: ["Criar um índice na coluna do email", "Trazer tudo e filtrar em Python", "Trocar de base de dados"], c: 0,
      e: "Com índice, a base não precisa de ler a tabela inteira." },
    { p: "O que devolve um `JOIN` normal para um cliente sem encomendas?",
      o: ["Nenhuma linha", "Uma linha com `NULL`", "Uma linha com 0"], c: 0,
      e: "Para o manter usa-se `LEFT JOIN`." },
    { p: "Mostras 50 encomendas e fazes uma consulta por cada uma para ter o cliente. Qual é o problema?",
      o: ["São 51 consultas onde uma com `JOIN` chegava", "O resultado pode trazer o mesmo cliente repetido", "Só funciona com SQLAlchemy"], c: 0,
      e: "Chama-se N+1 e piora com o número de linhas." }
  ],
  25: [
    { p: "Que código devolves ao criar um recurso com sucesso?",
      o: ["201", "200", "204"], c: 0,
      e: "201 quer dizer criado. 204 é sucesso sem corpo, comum ao apagar." },
    { p: "Porque separas a rota do acesso à base de dados?",
      o: ["Para testar e alterar cada parte sozinha", "Porque o FastAPI obriga", "Para a resposta chegar mais depressa a quem pede"], c: 0,
      e: "A rota trata do HTTP e o repositório trata dos dados." },
    { p: "O modelo de resposta inclui por engano o campo `senha`. Como evitas isto?",
      o: ["Com um modelo de saída que só tem os campos públicos", "Com uma nota na documentação a pedir que o ignorem", "Escondendo-o na documentação"], c: 0,
      e: "O modelo de entrada e o de saída são diferentes de propósito." },
    { p: "Que base de dados usam os testes da API?",
      o: ["Uma só para testes, recriada de cada vez", "A de produção, só com leituras", "A que cada pessoa tem no computador"], c: 0,
      e: "Assim cada teste começa num estado conhecido e não estraga dados reais." }
  ],
  26: [
    { p: "Queres descarregar 200 páginas. O que ajuda?",
      o: ["Threads ou asyncio", "Vários processos", "Uma compreensão de lista"], c: 0,
      e: "Quase todo o tempo é à espera da rede, e enquanto uma espera as outras avançam." },
    { p: "Queres comprimir 200 imagens, só com cálculo em Python. O que ajuda?",
      o: ["`ProcessPoolExecutor`", "`ThreadPoolExecutor`", "`asyncio.gather`"], c: 0,
      e: "Na versão habitual do Python, só uma thread executa código Python de cada vez. Processos separados usam vários núcleos." },
    { p: "O que faz `time.sleep(5)` dentro de uma função `async`?",
      o: ["Pára todas as tarefas durante 5 segundos", "Pára só essa tarefa, e as outras continuam", "Dá erro"], c: 0,
      e: "Bloqueia o ciclo de eventos. Usa-se `await asyncio.sleep(5)`." },
    { p: "Para que serve o `asyncio.Semaphore(10)`?",
      o: ["Limitar a 10 as tarefas que correm ao mesmo tempo", "Tentar cada tarefa até 10 vezes antes de desistir", "Esperar 10 segundos entre cada duas tarefas"], c: 0,
      e: "Evita afogar um serviço com centenas de pedidos ao mesmo tempo." }
  ],
  27: [
    { p: "Porque se copia o `requirements.txt` antes do resto do código no Dockerfile?",
      o: ["Para não reinstalar tudo quando só o código muda", "Porque o Docker exige as dependências antes do código", "Para a imagem ficar mais segura"], c: 0,
      e: "A camada das dependências fica em cache enquanto o ficheiro não mudar." },
    { p: "Gravas ficheiros dentro de um contentor e ele é recriado. O que acontece aos ficheiros?",
      o: ["Perdem-se, se não houver um volume", "Ficam na imagem para a próxima vez", "Passam para o contentor novo"], c: 0,
      e: "O que tem de durar vai para um volume ou para um serviço externo." },
    { p: "Para que serve um endpoint `/saude`?",
      o: ["Para a plataforma saber se o serviço está de pé", "Para mostrar a versão aos utilizadores", "Para reiniciar o serviço quando alguém o visita"], c: 0,
      e: "Quem o vigia decide depois se alerta, reinicia ou deixa de lhe mandar pedidos." },
    { p: "A versão nova está a falhar em produção. O que fazes primeiro?",
      o: ["Voltar à versão anterior", "Corrigir o bug e publicar", "Aumentar o número de servidores"], c: 0,
      e: "Primeiro repõe-se o serviço. A causa procura-se depois, sem pressa." }
  ],
  28: [
    { p: "Onde deve uma ferramenta de linha de comandos escrever os erros?",
      o: ["No stderr, com código de saída diferente de zero", "No stdout, junto dos resultados, com código de saída 0", "Só num ficheiro de registo"], c: 0,
      e: "Assim quem a usa noutro script separa resultados de erros e deteta a falha." },
    { p: "Uma importação falhou a meio e tens de a correr outra vez. O que a torna segura?",
      o: ["Uma chave única que atualiza o registo em vez de o repetir", "Apagar tudo o que lá está antes de começar cada importação", "Pedir a alguém que verifique"], c: 0,
      e: "Correr duas vezes dá o mesmo resultado que correr uma." },
    { p: "Uma tarefa agendada não enviou nenhum erro esta noite. O que sabes?",
      o: ["Nada, porque pode nem ter corrido", "Que correu bem, senão havia um erro", "Que não havia dados"], c: 0,
      e: "Por isso se avisa também quando corre bem, ou quando falta esse aviso." },
    { p: "Antes de uma ferramenta apagar ficheiros, o que é boa prática oferecer?",
      o: ["Uma opção que só mostra o que faria", "Uma barra de progresso", "Uma opção para apagar mais depressa"], c: 0,
      e: "Costuma chamar-se `--dry-run`." }
  ],
  29: [
    { p: "Qual destes projetos diz mais a quem recruta?",
      o: ["Um pequeno que resolve um problema real e está no ar", "Um clone de uma rede social, com metade das funções feitas", "Vinte exercícios de tutoriais"], c: 0,
      e: "Acabado e usado prova mais do que ambicioso e parado." },
    { p: "O que deve vir primeiro no README?",
      o: ["O problema que o projeto resolve", "A lista de tecnologias que ele usa", "O histórico de versões"], c: 0,
      e: "Quem chega decide em segundos se continua a ler." },
    { p: "Um repositório público não tem licença. O que podem os outros fazer com o código?",
      o: ["Ler, mas não usar livremente", "Tudo, porque é público", "Só usá-lo sem fins comerciais"], c: 0,
      e: "Sem licença, os direitos ficam com o autor." },
    { p: "O que mostra um projeto feito num só commit chamado `final`?",
      o: ["Nada sobre a forma como trabalhas", "Que foi tudo bem planeado desde o início", "Que não teve bugs"], c: 0,
      e: "Commits pequenos contam a história das decisões." },
    { p: "Faltam-te duas semanas e a lista de funcionalidades é grande. O que fazes?",
      o: ["Acabas uma versão mínima que funcione de ponta a ponta", "Começas todas em paralelo e acabas as que conseguires", "Deixas os testes para o fim"], c: 0,
      e: "Uma versão mínima completa pode sempre crescer. Dez metades não se mostram." },
    { p: "Como confirmas que as instruções de instalação funcionam?",
      o: ["Segui-las numa pasta nova, do zero", "Relê-las com atenção", "Correr os testes no teu computador"], c: 0,
      e: "O teu computador já tem coisas instaladas que o de outra pessoa não tem." },
    { p: "O projeto precisa de uma chave de API. O que pões no repositório?",
      o: ["Um `.env.example` com os nomes e sem valores", "O `.env` com a chave, num repositório privado", "A chave no README"], c: 0,
      e: "Quem clona sabe o que preencher, e a tua chave não fica exposta." },
    { p: "Numa entrevista perguntam o que mudarias no projeto. Qual é a melhor resposta?",
      o: ["Uma limitação concreta e como a resolverias", "Que não mudarias nada", "Que o reescrevias todo noutra linguagem mais rápida"], c: 0,
      e: "Mostra que sabes avaliar as tuas próprias decisões." },
    { p: "Que dados deve usar um projeto público sobre clientes?",
      o: ["Dados inventados ou abertos", "Uma cópia dos dados da tua empresa", "Dados reais com os nomes abreviados"], c: 0,
      e: "Dados da empresa não são teus, e abreviar nomes não chega para os tornar anónimos." },
    { p: "Os testes passam no teu computador. O que acrescenta a CI ao projeto?",
      o: ["A prova, a cada push, de que passam numa máquina limpa", "Testes novos, escritos automaticamente a cada push", "Código mais rápido"], c: 0,
      e: "E quem visita o repositório vê o resultado sem instalar nada." }
  ],
  30: [
    { p: "Um anúncio pede oito requisitos e cumpres cinco. O que fazes?",
      o: ["Candidatas-te e mostras esses cinco com exemplos", "Esperas até cumprir os oito para não perder tempo", "Dizes que cumpres os oito"], c: 0,
      e: "A lista costuma ser o ideal. Mentir descobre-se na primeira pergunta técnica." },
    { p: "Dão-te um problema numa entrevista. O que fazes primeiro?",
      o: ["Perguntas pelos casos que o enunciado não diz", "Começas logo a escrever", "Escolhes a solução mais rápida possível"], c: 0,
      e: "Um exemplo e duas perguntas evitam resolver o problema errado." },
    { p: "Qual é a melhor linha para um CV?",
      o: ["Automatizei um relatório que demorava 3 horas e passou a 5 minutos", "Responsável por várias tarefas de automatização e relatórios em Python", "Conhecimentos avançados de Python"], c: 0,
      e: "Diz o que fizeste e que diferença fez." },
    { p: "Estás bloqueado há uma hora na primeira semana. Como pedes ajuda?",
      o: ["Dizes o que queres, o que tentaste e o que aconteceu", "Dizes que não funciona", "Esperas pela reunião da semana seguinte para não incomodar"], c: 0,
      e: "Quem ajuda não precisa de repetir o que já fizeste." },
    { p: "Encontras código estranho no projeto novo. O que fazes antes de o mudar?",
      o: ["Vês o histórico e perguntas porque está assim", "Reescreve-lo logo, como tu o terias feito", "Ignora-lo"], c: 0,
      e: "Muitas vezes resolve um caso que não se vê logo." }
  ]
};
