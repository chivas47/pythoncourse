/* Perguntas "O que mostra este programa?", usadas só nos testes (separador Testes). A chave é o número do módulo.
   codigo: corre sozinho, sem input() e sem nada que mude de uma vez para a outra (hora, acaso, ordem de um set)
   r:      o que aparece no ecrã, tal e qual. O validar.py corre o código e confirma
   x:      duas respostas erradas, cada uma com um engano plausível
   e:      a explicação, que só aparece depois de corrigir
   Usa só o que o módulo e os anteriores ensinam. */

CURSO.saidas = {
  2: [
    {
      codigo: String.raw`a = 10
b = a
a = a + 5
print(a, b)`,
      r: "15 10",
      x: ["15 15", "10 10"],
      e: "`b = a` dá a `b` o valor que `a` tinha naquele momento. Mudar `a` depois não mexe em `b`."
    },
    {
      codigo: String.raw`print(17 // 5, 17 % 5)
print(2 + 3 * 2 ** 2)`,
      r: "3 2\n14",
      x: ["3.4 2\n14", "3 2\n20"],
      e: "17 são 3 grupos de 5 e sobram 2. Nas contas, primeiro a potência, depois a multiplicação e só no fim a soma."
    },
    {
      codigo: String.raw`texto = "7"
print(texto * 3)
print(int(texto) * 3)`,
      r: "777\n21",
      x: ["21\n21", "777\n777"],
      e: "Repetir texto junta cópias dele. Só depois de `int()` é que `*` faz uma multiplicação."
    },
    {
      codigo: String.raw`preco = 4.5
quantidade = 3
print(f"{quantidade} x {preco:.2f} = {quantidade * preco:.2f}")`,
      r: "3 x 4.50 = 13.50",
      x: ["3 x 4.5 = 13.5", "3 x 4.50 = 13.5"],
      e: "`:.2f` mostra sempre duas casas decimais, mesmo que sejam zeros."
    },
    {
      codigo: String.raw`nome = "ana"
nome.upper()
print(nome, len(nome))`,
      r: "ana 3",
      x: ["ANA 3", "Dá erro"],
      e: "`upper()` devolve um texto novo. Como ninguém o guardou, `nome` continua igual."
    },
    {
      codigo: String.raw`segundos = 135
minutos = segundos // 60
resto = segundos % 60
print(minutos, "min", resto, "s")`,
      r: "2 min 15 s",
      x: ["2.25 min 15 s", "2 min 25 s"],
      e: "135 segundos são 2 minutos inteiros (120) e sobram 15."
    }
  ],
  3: [
    {
      codigo: String.raw`def dobro(n):
    print(n * 2)


resultado = dobro(4)
print(resultado)`,
      r: "8\nNone",
      x: ["8\n8", "8"],
      e: "A função mostra o 8 mas não tem `return`, por isso devolve `None`."
    },
    {
      codigo: String.raw`def preco_final(preco, desconto=10):
    return preco - desconto


print(preco_final(50))
print(preco_final(desconto=5, preco=20))`,
      r: "40\n15",
      x: ["50\n15", "40\n-15"],
      e: "Sem desconto na chamada usa-se o 10. Com nomes, a ordem dos argumentos não interessa."
    },
    {
      codigo: String.raw`total = 5


def somar(x):
    total = x + 1
    return total


print(somar(10))
print(total)`,
      r: "11\n5",
      x: ["11\n11", "11\n6"],
      e: "O `total` de dentro da função é uma variável local. O de fora fica como estava."
    },
    {
      codigo: String.raw`def verificar(n):
    return n + 1
    print("fim")


print(verificar(verificar(1)))`,
      r: "3",
      x: ["3\nfim", "2"],
      e: "O `return` acaba a função, por isso `fim` nunca aparece. A chamada de dentro dá 2 e a de fora dá 3."
    },
    {
      codigo: String.raw`def saudar(nome, saudacao="Olá"):
    return saudacao + ", " + nome


texto = saudar("Rui", "Bom dia")
print(len(saudar("Rui")))
print(texto)`,
      r: "8\nBom dia, Rui",
      x: ["6\nBom dia, Rui", "8\nOlá, Rui"],
      e: "`Olá, Rui` tem 8 caracteres, a contar com a vírgula e o espaço."
    }
  ],
  4: [
    {
      codigo: String.raw`nota = 15
if nota >= 10:
    print("A")
elif nota >= 14:
    print("B")
if nota > 14:
    print("C")`,
      r: "A\nC",
      x: ["A\nB\nC", "A"],
      e: "O `elif` só é avaliado se o `if` falhar. O segundo `if` é independente e também corre."
    },
    {
      codigo: String.raw`idade = 20
socio = False
print(idade >= 18 and not socio)
print(idade < 18 or socio)`,
      r: "True\nFalse",
      x: ["True\nTrue", "False\nFalse"],
      e: "`not socio` é `True`, por isso o `and` é verdadeiro. No `or` são falsos os dois lados."
    },
    {
      codigo: String.raw`def tarifa(idade):
    if idade < 0:
        return "inválida"
    if idade < 12:
        return "criança"
    if idade < 65:
        return "normal"
    return "sénior"


print(tarifa(12), tarifa(65), tarifa(-1))`,
      r: "normal sénior inválida",
      x: ["criança normal inválida", "normal sénior criança"],
      e: "Com `<`, as fronteiras 12 e 65 ficam no escalão seguinte."
    },
    {
      codigo: String.raw`nome = ""
print(nome or "anónimo")
print(bool("0"), bool(0))`,
      r: "anónimo\nTrue False",
      x: ["anónimo\nFalse False", "True\nTrue False"],
      e: "Texto vazio conta como falso, por isso o `or` passa ao segundo valor. `\"0\"` é texto não vazio, logo verdadeiro."
    },
    {
      codigo: String.raw`x = 7
if x % 2 == 0:
    x = x + 1
else:
    x = x * 2
x = x - 1
print(x)`,
      r: "13",
      x: ["14", "7"],
      e: "7 é ímpar: corre o `else` (14). A última conta está fora do `if` e corre sempre."
    }
  ],
  5: [
    {
      codigo: String.raw`n = 10
voltas = 0
while n > 1:
    n = n // 2
    voltas += 1
print(n, voltas)`,
      r: "1 3",
      x: ["1 4", "0 4"],
      e: "`n` passa por 5, 2 e 1. São três voltas."
    },
    {
      codigo: String.raw`for i in range(2, 10, 3):
    print(i, end=" ")`,
      r: "2 5 8",
      x: ["2 5 8 11", "2 3 4 5 6 7 8 9"],
      e: "Começa em 2 e soma 3 de cada vez. O 10 já não entra, e a seguir ao 8 viria o 11."
    },
    {
      codigo: String.raw`contador = 0
for letra in "banana":
    if letra == "a":
        continue
    if letra == "n":
        contador += 1
print(contador)`,
      r: "2",
      x: ["3", "0"],
      e: "O `continue` salta os `a`. Sobram um `b`, que não conta, e dois `n`."
    },
    {
      codigo: String.raw`for n in [4, 9, 7, 12]:
    if n % 7 == 0:
        print("encontrei", n)
        break
    print("vi", n)
else:
    print("não há")`,
      r: "vi 4\nvi 9\nencontrei 7",
      x: ["encontrei 7\nnão há", "vi 4\nvi 9\nencontrei 7\nvi 12"],
      e: "O `break` pára no 7. O `else` do `for` só corre quando não houve `break`."
    },
    {
      codigo: String.raw`for linha in range(1, 4):
    texto = ""
    for coluna in range(linha):
        texto += "#"
    print(texto)`,
      r: "#\n##\n###",
      x: ["#\n#\n#", "###\n###\n###"],
      e: "O ciclo de dentro dá 1, 2 e 3 voltas. `texto` recomeça vazio em cada linha."
    },
    {
      codigo: String.raw`maior = 0
for n in [-5, -2, -9]:
    if n > maior:
        maior = n
print(maior)`,
      r: "0",
      x: ["-2", "-9"],
      e: "Nenhum número é maior do que o 0 inicial, que nem está na lista. O acumulador devia começar no primeiro elemento."
    }
  ],
  6: [
    {
      codigo: String.raw`a = [1, 2, 3]
b = a
c = a[:]
b.append(4)
print(a)
print(c)`,
      r: "[1, 2, 3, 4]\n[1, 2, 3]",
      x: ["[1, 2, 3]\n[1, 2, 3]", "[1, 2, 3, 4]\n[1, 2, 3, 4]"],
      e: "`b` é outro nome para a mesma lista. A fatia `a[:]` criou uma cópia, que ficou como estava."
    },
    {
      codigo: String.raw`numeros = [3, 1, 2]
print(sorted(numeros))
print(numeros)
print(numeros.sort())`,
      r: "[1, 2, 3]\n[3, 1, 2]\nNone",
      x: ["[1, 2, 3]\n[1, 2, 3]\n[1, 2, 3]", "[1, 2, 3]\n[3, 1, 2]\n[1, 2, 3]"],
      e: "`sorted` devolve uma lista nova. `sort` altera a própria lista e devolve `None`."
    },
    {
      codigo: String.raw`letras = ["a", "b", "c", "d", "e"]
print(letras[1:3])
print(letras[-2:])
print(letras[::2])`,
      r: "['b', 'c']\n['d', 'e']\n['a', 'c', 'e']",
      x: ["['a', 'b', 'c']\n['d', 'e']\n['b', 'd']", "['b', 'c', 'd']\n['e']\n['a', 'c', 'e']"],
      e: "O fim da fatia não entra. `-2` conta a partir do fim e o passo 2 salta um de cada vez."
    },
    {
      codigo: String.raw`linha = "ana; rui ;eva"
nomes = [n.strip() for n in linha.split(";")]
print("-".join(nomes))
print(len(nomes))`,
      r: "ana-rui-eva\n3",
      x: ["ana- rui -eva\n3", "ana-rui-eva\n11"],
      e: "`split` parte pelos `;`, `strip` tira os espaços das pontas e `join` junta tudo com traços."
    },
    {
      codigo: String.raw`nomes = ["Ana", "Rui", "Eva"]
notas = [12, 9]
for i, (nome, nota) in enumerate(zip(nomes, notas), start=1):
    print(i, nome, nota)`,
      r: "1 Ana 12\n2 Rui 9",
      x: ["0 Ana 12\n1 Rui 9", "1 Ana 12\n2 Rui 9\n3 Eva None"],
      e: "O `zip` pára na lista mais curta, por isso a Eva fica de fora."
    },
    {
      codigo: String.raw`grelha = [[0] * 2] * 2
grelha[0][1] = 5
print(grelha)`,
      r: "[[0, 5], [0, 5]]",
      x: ["[[0, 5], [0, 0]]", "[[5, 0], [5, 0]]"],
      e: "O segundo `* 2` repete a mesma lista de dentro. As duas linhas são o mesmo objeto."
    }
  ],
  7: [
    {
      codigo: String.raw`stock = {"caneta": 3}
stock["lápis"] = 5
stock["caneta"] = stock["caneta"] - 1
print(stock)
print(stock.get("borracha", 0))`,
      r: "{'caneta': 2, 'lápis': 5}\n0",
      x: ["{'caneta': 3, 'lápis': 5}\n0", "{'caneta': 2, 'lápis': 5}\nNone"],
      e: "Uma chave nova acrescenta-se, uma existente é substituída. `get` devolve o valor alternativo quando a chave não existe."
    },
    {
      codigo: String.raw`contagem = {}
for letra in "arara":
    contagem[letra] = contagem.get(letra, 0) + 1
print(contagem)`,
      r: "{'a': 3, 'r': 2}",
      x: ["{'a': 1, 'r': 1}", "{'a': 2, 'r': 3}"],
      e: "As chaves ficam pela ordem em que apareceram pela primeira vez."
    },
    {
      codigo: String.raw`a = {1, 2, 3, 3}
b = {3, 4}
print(len(a))
print(sorted(a | b))
print(a & b)`,
      r: "3\n[1, 2, 3, 4]\n{3}",
      x: ["4\n[1, 2, 3, 4]\n{3}", "3\n[1, 2, 3, 3, 4]\n{1, 2, 4}"],
      e: "Um conjunto não guarda repetidos. `|` junta os dois e `&` fica com os elementos comuns."
    },
    {
      codigo: String.raw`vendas = [
    {"loja": "Porto", "valor": 10},
    {"loja": "Faro", "valor": 5},
    {"loja": "Porto", "valor": 7},
]
totais = {}
for v in vendas:
    totais[v["loja"]] = totais.get(v["loja"], 0) + v["valor"]
print(totais)`,
      r: "{'Porto': 17, 'Faro': 5}",
      x: ["{'Porto': 7, 'Faro': 5}", "{'Porto': 10, 'Faro': 5, 'Porto': 7}"],
      e: "É o padrão de agrupar e somar: o Porto junta 10 e 7."
    },
    {
      codigo: String.raw`precos = {"pão": 1, "queijo": 8, "vinho": 6}
caros = {nome: p * 2 for nome, p in precos.items() if p > 5}
print(caros)
print("pão" in caros)`,
      r: "{'queijo': 16, 'vinho': 12}\nFalse",
      x: ["{'queijo': 8, 'vinho': 6}\nFalse", "{'queijo': 16, 'vinho': 12}\nTrue"],
      e: "O filtro usa o preço original. `in` num dicionário procura nas chaves."
    }
  ],
  8: [
    {
      codigo: String.raw`def resumo(titulo, *valores, **opcoes):
    print(titulo, valores, opcoes)


resumo("x", 1, 2, cor="azul")`,
      r: "x (1, 2) {'cor': 'azul'}",
      x: ["x 1 2 cor=azul", "x [1, 2] {'cor': 'azul'}"],
      e: "Os argumentos posicionais a mais vão para o tuplo e os que têm nome vão para o dicionário."
    },
    {
      codigo: String.raw`palavras = ["pera", "uva", "banana", "kiwi"]
print(sorted(palavras, key=len))
print(max(palavras, key=lambda p: p[-1]))`,
      r: "['uva', 'pera', 'kiwi', 'banana']\nkiwi",
      x: ["['banana', 'kiwi', 'pera', 'uva']\nkiwi", "['uva', 'kiwi', 'pera', 'banana']\nbanana"],
      e: "`pera` e `kiwi` empatam no tamanho e mantêm a ordem original. O maior último caractere é o `i` de `kiwi`."
    },
    {
      codigo: String.raw`alunos = [("Ana", 14), ("Rui", 17), ("Eva", 14)]
alunos.sort(key=lambda a: (-a[1], a[0]))
print([nome for nome, nota in alunos])`,
      r: "['Rui', 'Ana', 'Eva']",
      x: ["['Ana', 'Eva', 'Rui']", "['Rui', 'Eva', 'Ana']"],
      e: "Primeiro a nota, da maior para a menor. No empate decide o nome."
    },
    {
      codigo: String.raw`def aplicar(f, valores):
    return [f(v) for v in valores]


print(aplicar(str, [1, 2]))
print(aplicar(lambda x: x * x, [3, 4]))`,
      r: "['1', '2']\n[9, 16]",
      x: ["[1, 2]\n[9, 16]", "['1', '2']\n[6, 8]"],
      e: "Uma função passa-se sem parênteses. `str` transforma os números em texto, e por isso aparecem as plicas."
    },
    {
      codigo: String.raw`def dobro(n: int) -> int:
    return n * 2


print(dobro("ab"))`,
      r: "abab",
      x: ["Dá TypeError", "ab2"],
      e: "O Python não verifica as anotações quando corre. Repetir texto é válido, e o erro só seria apanhado pelo mypy."
    }
  ],
  9: [
    {
      codigo: String.raw`print(0.1 + 0.2 == 0.3)
print(-7 // 2)
print(int(-3.7))`,
      r: "False\n-4\n-3",
      x: ["True\n-4\n-3", "False\n-3\n-4"],
      e: "Os `float` são aproximações. `//` arredonda para baixo e `int()` corta a parte decimal."
    },
    {
      codigo: String.raw`def preco(valor, desconto=None):
    if desconto is None:
        desconto = 10
    return valor - desconto


print(preco(50, 0), preco(50))`,
      r: "50 40",
      x: ["40 40", "50 50"],
      e: "Com `is None`, um desconto de 0 é respeitado. Com `desconto or 10` o 0 desaparecia."
    },
    {
      codigo: String.raw`def limpar(lista):
    lista.append(0)
    lista = []
    return lista


dados = [1, 2]
limpar(dados)
print(dados)`,
      r: "[1, 2, 0]",
      x: ["[1, 2]", "[]"],
      e: "O `append` altera a lista de quem chamou. O `lista = []` só muda para onde aponta o nome local."
    },
    {
      codigo: String.raw`a = [1, 2]
b = [1, 2]
print(a == b, a is b)
c = a
print(c is a)`,
      r: "True False\nTrue",
      x: ["True True\nTrue", "False False\nTrue"],
      e: "`==` compara o conteúdo e `is` pergunta se são o mesmo objeto."
    },
    {
      codigo: String.raw`texto = "  Olá, Mundo  "
limpo = texto.strip().lower().replace(",", "")
print(limpo)
print(len(limpo))`,
      r: "olá mundo\n9",
      x: ["olá, mundo\n10", "olámundo\n8"],
      e: "As strings não mudam: cada método devolve uma nova, e o seguinte trabalha sobre ela."
    }
  ],
  10: [
    {
      codigo: String.raw`def converter(texto):
    try:
        return int(texto)
    except ValueError:
        return -1


print(converter("12"), converter("12a"), converter(" 5 "))`,
      r: "12 -1 5",
      x: ["12 -1 -1", "12 12 5"],
      e: "`int()` aceita espaços nas pontas mas não letras."
    },
    {
      codigo: String.raw`try:
    print("A")
    valor = 10 / 0
    print("B")
except ZeroDivisionError:
    print("C")
else:
    print("D")
finally:
    print("E")`,
      r: "A\nC\nE",
      x: ["A\nB\nC\nE", "A\nC\nD\nE"],
      e: "O erro salta o resto do `try`. O `else` só corre sem erros e o `finally` corre sempre."
    },
    {
      codigo: String.raw`class SaldoInsuficiente(Exception):
    pass


def levantar(saldo, valor):
    if valor > saldo:
        raise SaldoInsuficiente(f"faltam {valor - saldo}")
    return saldo - valor


try:
    print(levantar(50, 20))
    print(levantar(50, 80))
except SaldoInsuficiente as erro:
    print("erro:", erro)`,
      r: "30\nerro: faltam 30",
      x: ["erro: faltam 30", "30\n-30"],
      e: "A primeira chamada corre bem. A segunda levanta a exceção, e `erro` mostra a mensagem dela."
    },
    {
      codigo: String.raw`try:
    {"a": 1}["b"]
except ValueError:
    print("valor")
except LookupError as erro:
    print(type(erro).__name__)`,
      r: "KeyError",
      x: ["valor", "LookupError"],
      e: "`KeyError` é um tipo de `LookupError`, por isso é o segundo `except` que o apanha."
    },
    {
      codigo: String.raw`def f():
    try:
        return "try"
    finally:
        print("limpar")


print(f())`,
      r: "limpar\ntry",
      x: ["try\nlimpar", "try"],
      e: "O `finally` corre antes de a função devolver o valor, mesmo com um `return` no `try`."
    }
  ],
  11: [
    {
      codigo: String.raw`def ler(linhas):
    return [linha.split(",") for linha in linhas if linha]


def somar(registos):
    return sum(int(valor) for _, valor in registos)


print(somar(ler(["pão,2", "", "leite,3"])))`,
      r: "5",
      x: ["23", "Dá ValueError"],
      e: "A linha vazia é filtrada em `ler`. `somar` recebe só dois registos."
    },
    {
      codigo: String.raw`def main(args):
    if len(args) != 1:
        print("uso: programa FICHEIRO")
        return 2
    print("a ler", args[0])
    return 0


print(main([]))
print(main(["a.txt"]))`,
      r: "uso: programa FICHEIRO\n2\na ler a.txt\n0",
      x: ["2\n0", "uso: programa FICHEIRO\na ler a.txt"],
      e: "Sem argumentos, mostra a ajuda e devolve 2. O zero quer dizer que correu bem."
    },
    {
      codigo: String.raw`def em_lotes(itens, tamanho):
    lotes = []
    for i in range(0, len(itens), tamanho):
        lotes.append(itens[i:i + tamanho])
    return lotes


print(em_lotes([1, 2, 3, 4, 5], 2))
print(em_lotes([], 2))`,
      r: "[[1, 2], [3, 4], [5]]\n[]",
      x: ["[[1, 2], [3, 4]]\n[]", "[[1, 2], [3, 4], [5]]\n[[]]"],
      e: "O último lote fica com o que sobrar. Uma lista vazia não dá lote nenhum."
    },
    {
      codigo: String.raw`def media(valores):
    if not valores:
        return None
    return sum(valores) / len(valores)


print(media([4, 8]))
print(media([]))`,
      r: "6.0\nNone",
      x: ["6\nNone", "6.0\n0"],
      e: "A divisão com `/` dá sempre `float`. O caso vazio é tratado antes de dividir por zero."
    }
  ],
  12: [
    {
      codigo: String.raw`from pathlib import Path

caminho = Path("dados") / "vendas" / "maio.csv"
print(caminho.name, caminho.stem, caminho.suffix)
print(caminho.parent.name)`,
      r: "maio.csv maio .csv\nvendas",
      x: ["maio.csv maio csv\nvendas", "maio maio.csv .csv\ndados"],
      e: "`name` é o nome completo, `stem` vem sem a extensão e `parent` é a pasta onde está."
    },
    {
      codigo: String.raw`import json

texto = json.dumps({"ativo": True, "nota": None})
print(texto)
print(json.loads(texto)["ativo"])`,
      r: "{\"ativo\": true, \"nota\": null}\nTrue",
      x: ["{'ativo': True, 'nota': None}\nTrue", "{\"ativo\": true, \"nota\": null}\ntrue"],
      e: "No texto JSON escreve-se `true` e `null`. Ao ler, voltam a ser `True` e `None`."
    },
    {
      codigo: String.raw`import csv
import io

ficheiro = io.StringIO("nome,preco\npão,2\nleite,3\n")
linhas = list(csv.DictReader(ficheiro))
print(len(linhas))
print(linhas[0]["preco"] + linhas[1]["preco"])`,
      r: "2\n23",
      x: ["2\n5", "3\n23"],
      e: "A primeira linha dá os nomes das colunas. O CSV só tem texto, por isso `+` junta em vez de somar."
    },
    {
      codigo: String.raw`import tempfile
from pathlib import Path

caminho = Path(tempfile.mkdtemp()) / "notas.txt"
with open(caminho, "w", encoding="utf-8") as f:
    f.write("um\n")
with open(caminho, "a", encoding="utf-8") as f:
    f.write("dois\n")
with open(caminho, "w", encoding="utf-8") as f:
    f.write("três\n")
print(caminho.read_text(encoding="utf-8").split())`,
      r: "['três']",
      x: ["['um', 'dois', 'três']", "['dois', 'três']"],
      e: "`\"a\"` acrescenta ao fim, mas `\"w\"` apaga tudo o que lá estava."
    }
  ],
  13: [
    {
      codigo: String.raw`import math
from math import sqrt as raiz

print(math.floor(3.9), raiz(16))
print("sqrt" in dir())`,
      r: "3 4.0\nFalse",
      x: ["4 4.0\nTrue", "3 4\nTrue"],
      e: "`as` dá outro nome ao que se importa: `raiz` existe, `sqrt` não. `sqrt` devolve sempre um `float`."
    },
    {
      codigo: String.raw`import sys
import types

modulo = types.ModuleType("precos")
modulo.IVA = 23
sys.modules["precos"] = modulo

import precos

precos.IVA = 6
from precos import IVA

print(IVA)`,
      r: "6",
      x: ["23", "Dá ImportError"],
      e: "Um módulo só se carrega uma vez e fica em `sys.modules`. O segundo import encontra o mesmo objeto, já alterado."
    },
    {
      codigo: String.raw`def principal():
    print("a correr")


print("a carregar")
if __name__ == "outro":
    principal()
print(__name__)`,
      r: "a carregar\n__main__",
      x: ["a carregar\na correr\n__main__", "__main__"],
      e: "O código fora das funções corre sempre. Num programa corrido diretamente, `__name__` vale `__main__`."
    },
    {
      codigo: String.raw`requisitos = ["httpx==0.27.0", "pytest>=8", "ruff"]
fixos = [r.split("==")[0] for r in requisitos if "==" in r]
print(fixos)`,
      r: "['httpx']",
      x: ["['httpx', 'pytest']", "['httpx', 'pytest', 'ruff']"],
      e: "Só `==` fixa a versão exata. As outras duas linhas podem instalar versões diferentes noutro dia."
    }
  ],
  14: [
    {
      codigo: String.raw`class Contador:
    total = 0

    def __init__(self):
        self.valor = 0
        Contador.total += 1

    def somar(self):
        self.valor += 1


a = Contador()
b = Contador()
a.somar()
a.somar()
print(a.valor, b.valor, Contador.total)`,
      r: "2 0 2",
      x: ["2 2 2", "2 0 1"],
      e: "`valor` é de cada objeto. `total` é da classe, e conta os dois objetos criados."
    },
    {
      codigo: String.raw`class Animal:
    def falar(self):
        return "..."


class Cao(Animal):
    def falar(self):
        return "ão" + super().falar()


print(Cao().falar())
print(isinstance(Cao(), Animal))`,
      r: "ão...\nTrue",
      x: ["ão\nTrue", "...\nFalse"],
      e: "`super()` chama a versão da classe mãe. Um `Cao` também é um `Animal`."
    },
    {
      codigo: String.raw`from dataclasses import dataclass


@dataclass
class Ponto:
    x: int
    y: int = 0


print(Ponto(1) == Ponto(1, 0))
print(Ponto(2))`,
      r: "True\nPonto(x=2, y=0)",
      x: ["False\nPonto(x=2, y=0)", "True\nPonto(2)"],
      e: "A `dataclass` escreve o `__init__`, a comparação por valores e o `repr`."
    },
    {
      codigo: String.raw`class Caixa:
    def __init__(self, itens):
        self.itens = itens

    def __len__(self):
        return len(self.itens)

    def __add__(self, outra):
        return Caixa(self.itens + outra.itens)


print(len(Caixa([1, 2]) + Caixa([3])))
print(bool(Caixa([])))`,
      r: "3\nFalse",
      x: ["3\nTrue", "2\nFalse"],
      e: "`+` chama `__add__` e `len` chama `__len__`. Sem `__bool__`, um objeto de tamanho zero conta como falso."
    },
    {
      codigo: String.raw`from enum import Enum


class Estado(Enum):
    ABERTO = "aberto"
    FECHADO = "fechado"


print(Estado("aberto").name)
print(Estado.ABERTO == "aberto")`,
      r: "ABERTO\nFalse",
      x: ["ABERTO\nTrue", "aberto\nFalse"],
      e: "Um membro de `Enum` não é igual ao texto que tem lá dentro. Para comparar com texto usa-se `.value`."
    }
  ],
  15: [
    {
      codigo: String.raw`numeros = iter([1, 2, 3])
print(next(numeros))
print(list(numeros))
print(list(numeros))`,
      r: "1\n[2, 3]\n[]",
      x: ["1\n[1, 2, 3]\n[1, 2, 3]", "1\n[2, 3]\n[2, 3]"],
      e: "Um iterador só anda para a frente. Depois de percorrido, não dá mais nada."
    },
    {
      codigo: String.raw`def contar():
    print("início")
    yield 1
    print("meio")
    yield 2


g = contar()
print("criado")
print(next(g))`,
      r: "criado\ninício\n1",
      x: ["início\ncriado\n1", "criado\ninício\nmeio\n1"],
      e: "Chamar a função só cria o gerador. O corpo corre com o `next`, e pára no primeiro `yield`."
    },
    {
      codigo: String.raw`from itertools import groupby

letras = "aabba"
print([(k, len(list(g))) for k, g in groupby(letras)])`,
      r: "[('a', 2), ('b', 2), ('a', 1)]",
      x: ["[('a', 3), ('b', 2)]", "[('a', 2), ('b', 2)]"],
      e: "`groupby` só junta vizinhos iguais. Sem ordenar primeiro, o último `a` forma um grupo à parte."
    },
    {
      codigo: String.raw`from itertools import islice


def pares():
    n = 0
    while True:
        yield n
        n += 2


print(list(islice(pares(), 1, 4)))`,
      r: "[2, 4, 6]",
      x: ["[0, 2, 4]", "[2, 4, 6, 8]"],
      e: "O gerador é infinito, mas só se pedem os valores necessários: salta o primeiro e fica com os três seguintes."
    }
  ],
  16: [
    {
      codigo: String.raw`def criar():
    n = 0

    def somar():
        nonlocal n
        n += 1
        return n

    return somar


a = criar()
b = criar()
a()
print(a(), b())`,
      r: "2 1",
      x: ["2 3", "1 1"],
      e: "Cada chamada a `criar` tem o seu próprio `n`. `a` já foi chamada duas vezes, `b` só uma."
    },
    {
      codigo: String.raw`funcoes = [lambda: i for i in range(3)]
print([f() for f in funcoes])`,
      r: "[2, 2, 2]",
      x: ["[0, 1, 2]", "[3, 3, 3]"],
      e: "As três funções leem o mesmo `i`, e só quando são chamadas. Nessa altura ele já vale 2."
    },
    {
      codigo: String.raw`def avisar(f):
    def dentro(*args):
        print("antes")
        r = f(*args)
        print("depois")
        return r

    return dentro


@avisar
def dobro(n):
    return n * 2


print(dobro(4))
print(dobro.__name__)`,
      r: "antes\ndepois\n8\ndentro",
      x: ["antes\ndepois\n8\ndobro", "antes\n8\ndepois\ndentro"],
      e: "O decorador troca `dobro` por `dentro`. Sem `functools.wraps`, perde-se o nome original."
    },
    {
      codigo: String.raw`from contextlib import contextmanager


@contextmanager
def ligacao():
    print("abrir")
    try:
        yield "ok"
    finally:
        print("fechar")


try:
    with ligacao() as x:
        print(x)
        raise ValueError("falhou")
except ValueError as erro:
    print(erro)`,
      r: "abrir\nok\nfechar\nfalhou",
      x: ["abrir\nok\nfalhou\nfechar", "abrir\nok\nfalhou"],
      e: "O `finally` fecha a ligação antes de o erro chegar ao `except` de fora."
    }
  ],
  17: [
    {
      codigo: String.raw`from collections import Counter

c = Counter("abracadabra")
print(c.most_common(1))
print(c["z"])`,
      r: "[('a', 5)]\n0",
      x: ["[('a', 5)]\nDá KeyError", "a\n0"],
      e: "`a` aparece cinco vezes. Um `Counter` devolve 0 para o que não existe, sem dar erro."
    },
    {
      codigo: String.raw`from collections import defaultdict, deque

ultimos = deque(maxlen=2)
grupos = defaultdict(list)
for nome in ["Ana", "Rui", "Alda"]:
    ultimos.append(nome)
    grupos[nome[0]].append(nome)
print(list(ultimos))
print(dict(grupos))`,
      r: "['Rui', 'Alda']\n{'A': ['Ana', 'Alda'], 'R': ['Rui']}",
      x: ["['Ana', 'Rui']\n{'A': ['Ana', 'Alda'], 'R': ['Rui']}", "['Rui', 'Alda']\n{'A': ['Alda'], 'R': ['Rui']}"],
      e: "Com `maxlen=2`, entrar o terceiro expulsa o primeiro. O `defaultdict` cria a lista na primeira vez que a chave aparece."
    },
    {
      codigo: String.raw`from datetime import date, timedelta

d = date(2024, 2, 28) + timedelta(days=2)
print(d.strftime("%d/%m/%Y"))
print((date(2024, 3, 10) - date(2024, 3, 1)).days)`,
      r: "01/03/2024\n9",
      x: ["02/03/2024\n9", "01/03/2024\n10"],
      e: "2024 é bissexto, por isso há 29 de fevereiro. Subtrair datas dá um `timedelta`."
    },
    {
      codigo: String.raw`import re

texto = "Fatura 12 de 2024, total 350"
print(re.findall(r"\d+", texto))
print(re.search(r"total (?P<valor>\d+)", texto)["valor"])`,
      r: "['12', '2024', '350']\n350",
      x: ["['1', '2', '2', '0', '2', '4', '3', '5', '0']\n350", "['12', '2024', '350']\ntotal 350"],
      e: "`\\d+` apanha cada sequência de algarismos. O grupo com nome devolve só a parte entre parênteses."
    }
  ],
  18: [
    {
      codigo: String.raw`def f(n):
    passos = 0
    for i in range(n):
        for j in range(i):
            passos += 1
    return passos


print(f(4), f(5))`,
      r: "6 10",
      x: ["16 25", "10 15"],
      e: "O ciclo de dentro dá 0, 1, 2, ... voltas. Com 4 são 6 passos, com 5 são 10: cresce como n ao quadrado."
    },
    {
      codigo: String.raw`def procurar(lista, alvo):
    esq, dir_, passos = 0, len(lista) - 1, 0
    while esq <= dir_:
        passos += 1
        meio = (esq + dir_) // 2
        if lista[meio] == alvo:
            return meio, passos
        if lista[meio] < alvo:
            esq = meio + 1
        else:
            dir_ = meio - 1
    return None, passos


print(procurar([2, 4, 6, 8, 10, 12, 14], 10))`,
      r: "(4, 3)",
      x: ["(4, 5)", "(4, 2)"],
      e: "Vê o 8, depois o 12 e depois o 10, que está no índice 4. São três passos em vez de cinco."
    },
    {
      codigo: String.raw`def misterio(n):
    if n < 10:
        return n
    return n % 10 + misterio(n // 10)


print(misterio(472))`,
      r: "13",
      x: ["472", "2"],
      e: "Soma o último algarismo ao resultado para o resto do número: 2 + 7 + 4."
    },
    {
      codigo: String.raw`import heapq

fila = []
for prioridade, nome in [(3, "c"), (1, "a"), (2, "b")]:
    heapq.heappush(fila, (prioridade, nome))
print(heapq.heappop(fila))
print(len(fila))`,
      r: "(1, 'a')\n2",
      x: ["(3, 'c')\n2", "(1, 'a')\n3"],
      e: "Um heap devolve sempre o menor elemento, seja qual for a ordem de entrada."
    },
    {
      codigo: String.raw`pilha = []
for c in "([)]":
    if c in "([":
        pilha.append(c)
    elif pilha and pilha[-1] + c in ("()", "[]"):
        pilha.pop()
    else:
        print("erro em", c)
        break
else:
    print("vazia" if not pilha else "falta fechar")`,
      r: "erro em )",
      x: ["vazia", "falta fechar"],
      e: "O último a abrir foi `[`, por isso o `)` não o pode fechar."
    }
  ],
  19: [
    {
      codigo: String.raw`def media(valores):
    return sum(valores) / len(valores)


def test_media():
    assert media([2, 4]) == 3
    print("primeiro")
    assert media([1, 2]) == 1
    print("segundo")


try:
    test_media()
except AssertionError:
    print("falhou")`,
      r: "primeiro\nfalhou",
      x: ["primeiro\nsegundo", "falhou"],
      e: "A média de 1 e 2 é 1.5. O primeiro `assert` que falha acaba o teste."
    },
    {
      codigo: String.raw`def e_adulto(idade):
    return idade > 18


casos = [(17, False), (18, True), (19, True)]
for idade, esperado in casos:
    if e_adulto(idade) != esperado:
        print("falha com", idade)`,
      r: "falha com 18",
      x: ["falha com 17", "falha com 19"],
      e: "O bug está na fronteira: devia ser `>=`. Só o caso do 18 o apanha."
    },
    {
      codigo: String.raw`from datetime import date


def expirou(validade, hoje):
    return hoje > validade


print(expirou(date(2025, 1, 10), hoje=date(2025, 1, 10)))
print(expirou(date(2025, 1, 10), hoje=date(2025, 1, 11)))`,
      r: "False\nTrue",
      x: ["True\nTrue", "False\nFalse"],
      e: "Receber `hoje` por argumento torna o teste repetível. No próprio dia ainda não expirou."
    },
    {
      codigo: String.raw`def dividir(a, b):
    if b == 0:
        raise ValueError("divisor zero")
    return a / b


try:
    dividir(1, 0)
    print("não levantou")
except ZeroDivisionError:
    print("ZeroDivisionError")
except ValueError as erro:
    print(erro)`,
      r: "divisor zero",
      x: ["ZeroDivisionError", "não levantou"],
      e: "A função recusa o zero antes de dividir, com `ValueError`. É isso que `pytest.raises` deve esperar."
    }
  ],
  20: [
    {
      codigo: String.raw`from typing import Protocol


class Falante(Protocol):
    def falar(self) -> str: ...


class Robo:
    def falar(self) -> str:
        return "bip"


def apresentar(x: Falante) -> str:
    return x.falar()


print(apresentar(Robo()))
print(Falante in Robo.__mro__)`,
      r: "bip\nFalse",
      x: ["bip\nTrue", "Dá TypeError"],
      e: "O `Robo` serve por ter o método, sem herdar de `Falante`."
    },
    {
      codigo: String.raw`from typing import TypedDict


class Produto(TypedDict):
    nome: str
    preco: float


p: Produto = {"nome": "pão", "preco": "barato"}
print(type(p).__name__, p["preco"])`,
      r: "dict barato",
      x: ["Produto barato", "Dá TypeError"],
      e: "Um `TypedDict` é um dicionário normal. O tipo errado do preço só é apanhado pelo mypy."
    },
    {
      codigo: String.raw`def procurar(nome: str) -> str | None:
    return {"ana": "Porto"}.get(nome)


for nome in ["ana", "rui"]:
    cidade = procurar(nome)
    print(cidade.upper() if cidade is not None else "?")`,
      r: "PORTO\n?",
      x: ["PORTO\nNone", "Porto\n?"],
      e: "O tipo avisa que pode vir `None`. Sem a verificação, o `rui` rebentava em `.upper()`."
    },
    {
      codigo: String.raw`passos = [("ruff", 0), ("mypy", 1), ("pytest", 0)]
for nome, codigo in passos:
    print(nome)
    if codigo != 0:
        print("parou")
        break`,
      r: "ruff\nmypy\nparou",
      x: ["ruff\nmypy\nparou\npytest", "ruff\nparou"],
      e: "Um código de saída diferente de zero quer dizer falha, e a CI não corre os passos seguintes."
    }
  ],
  22: [
    {
      codigo: String.raw`def juntar(item, lista=[]):
    lista.append(item)
    return lista


juntar(1)
print(juntar(2))
print(juntar(3, []))`,
      r: "[1, 2]\n[3]",
      x: ["[2]\n[3]", "[1, 2]\n[1, 2, 3]"],
      e: "O valor por omissão é criado uma só vez, e as chamadas partilham a mesma lista."
    },
    {
      codigo: String.raw`numeros = [1, 2, 2, 3]
for n in numeros:
    if n == 2:
        numeros.remove(n)
print(numeros)`,
      r: "[1, 2, 3]",
      x: ["[1, 3]", "[1, 2, 2, 3]"],
      e: "Remover durante o ciclo encurta a lista e faz saltar um elemento. Fica lá um 2."
    },
    {
      codigo: String.raw`import logging
import sys

logging.basicConfig(level=logging.WARNING, format="%(levelname)s %(message)s", stream=sys.stdout)
logging.info("a começar")
logging.warning("disco quase cheio")
logging.error("falhou")`,
      r: "WARNING disco quase cheio\nERROR falhou",
      x: ["INFO a começar\nWARNING disco quase cheio\nERROR falhou", "ERROR falhou"],
      e: "Com o nível em `WARNING`, tudo o que está abaixo dele não aparece."
    },
    {
      codigo: String.raw`a = [[1], [2]]
b = a.copy()
b[0].append(9)
b.append([3])
print(a)`,
      r: "[[1, 9], [2]]",
      x: ["[[1], [2]]", "[[1, 9], [2], [3]]"],
      e: "`copy()` só copia a lista de fora. As listas de dentro são partilhadas, e por isso o 9 aparece em `a`."
    }
  ],
  23: [
    {
      codigo: String.raw`def tratar(codigo):
    if 200 <= codigo < 300:
        return "ok"
    if codigo == 429 or codigo >= 500:
        return "repetir"
    return "desistir"


print([tratar(c) for c in (201, 404, 429, 503)])`,
      r: "['ok', 'desistir', 'repetir', 'repetir']",
      x: ["['ok', 'repetir', 'repetir', 'repetir']", "['ok', 'desistir', 'desistir', 'repetir']"],
      e: "Repete-se o que pode passar com o tempo: excesso de pedidos e falhas do servidor. Um 404 não muda por insistires."
    },
    {
      codigo: String.raw`paginas = {
    1: {"itens": ["a", "b"], "seguinte": 2},
    2: {"itens": ["c"], "seguinte": None},
}
todos, pagina, pedidos = [], 1, 0
while pagina is not None:
    resposta = paginas[pagina]
    pedidos += 1
    todos += resposta["itens"]
    pagina = resposta["seguinte"]
print(todos, pedidos)`,
      r: "['a', 'b', 'c'] 2",
      x: ["['a', 'b'] 1", "['a', 'b', 'c'] 3"],
      e: "O ciclo segue a indicação da própria API até não haver página seguinte."
    },
    {
      codigo: String.raw`from unittest.mock import Mock

cliente = Mock()
cliente.obter.return_value = {"nome": "Ana"}
print(cliente.obter("/utilizadores/1")["nome"])
print(cliente.obter.call_count)
print(cliente.obter.call_args.args)`,
      r: "Ana\n1\n('/utilizadores/1',)",
      x: ["Ana\n0\n()", "Ana\n2\n('/utilizadores/1',)"],
      e: "O dublê devolve o que lhe mandaram e regista como foi chamado, sem tocar na rede."
    },
    {
      codigo: String.raw`from unittest.mock import Mock

pedir = Mock(side_effect=[TimeoutError(), TimeoutError(), "dados"])
for tentativa in range(1, 4):
    try:
        print(tentativa, pedir())
        break
    except TimeoutError:
        print(tentativa, "sem resposta")`,
      r: "1 sem resposta\n2 sem resposta\n3 dados",
      x: ["1 sem resposta\n2 sem resposta\n3 sem resposta", "1 dados"],
      e: "`side_effect` com uma lista dá um resultado por chamada, e as exceções são levantadas."
    }
  ],
  24: [
    {
      codigo: String.raw`import sqlite3

bd = sqlite3.connect(":memory:")
bd.execute("CREATE TABLE vendas (loja TEXT, valor INTEGER)")
bd.executemany("INSERT INTO vendas VALUES (?, ?)", [("Porto", 10), ("Faro", 5), ("Porto", 7)])
for linha in bd.execute("SELECT loja, SUM(valor) FROM vendas GROUP BY loja ORDER BY loja"):
    print(linha)`,
      r: "('Faro', 5)\n('Porto', 17)",
      x: ["('Porto', 10)\n('Faro', 5)\n('Porto', 7)", "('Faro', 1)\n('Porto', 2)"],
      e: "`GROUP BY` dá uma linha por loja. Cada linha chega como um tuplo."
    },
    {
      codigo: String.raw`import sqlite3

bd = sqlite3.connect(":memory:")
bd.execute("CREATE TABLE clientes (id INTEGER, nome TEXT)")
bd.execute("CREATE TABLE pedidos (cliente_id INTEGER)")
bd.executemany("INSERT INTO clientes VALUES (?, ?)", [(1, "Ana"), (2, "Rui")])
bd.execute("INSERT INTO pedidos VALUES (1)")
sql = """SELECT nome, COUNT(cliente_id) FROM clientes
LEFT JOIN pedidos ON cliente_id = id GROUP BY id ORDER BY id"""
print(bd.execute(sql).fetchall())`,
      r: "[('Ana', 1), ('Rui', 0)]",
      x: ["[('Ana', 1)]", "[('Ana', 1), ('Rui', 1)]"],
      e: "O `LEFT JOIN` mantém os clientes sem pedidos. O `COUNT` de uma coluna ignora os `NULL`, por isso o Rui tem 0."
    },
    {
      codigo: String.raw`import sqlite3

bd = sqlite3.connect(":memory:")
bd.execute("CREATE TABLE u (nome TEXT)")
bd.execute("INSERT INTO u VALUES ('ana')")
entrada = "x' OR '1'='1"
print(len(bd.execute(f"SELECT * FROM u WHERE nome = '{entrada}'").fetchall()))
print(len(bd.execute("SELECT * FROM u WHERE nome = ?", (entrada,)).fetchall()))`,
      r: "1\n0",
      x: ["0\n0", "1\n1"],
      e: "Na f-string, a entrada passa a fazer parte do SQL e devolve tudo. Com `?`, é só um texto que não existe na tabela."
    },
    {
      codigo: String.raw`import sqlite3

bd = sqlite3.connect(":memory:")
bd.execute("CREATE TABLE p (nome TEXT UNIQUE)")
bd.execute("INSERT INTO p VALUES ('pão')")
bd.commit()
try:
    with bd:
        bd.execute("INSERT INTO p VALUES ('leite')")
        bd.execute("INSERT INTO p VALUES ('pão')")
except sqlite3.IntegrityError:
    print("repetido")
print(bd.execute("SELECT COUNT(*) FROM p").fetchone()[0])`,
      r: "repetido\n1",
      x: ["repetido\n2", "repetido\n3"],
      e: "Com `with bd:`, um erro desfaz a transação inteira. O `leite` também não fica."
    }
  ],
  25: [
    {
      codigo: String.raw`def validar(dados):
    erros = []
    if not dados.get("nome"):
        erros.append("nome")
    if not isinstance(dados.get("preco"), (int, float)):
        erros.append("preco")
    return (422, erros) if erros else (201, dados)


print(validar({"nome": "", "preco": "3"}))
print(validar({"nome": "pão", "preco": 3})[0])`,
      r: "(422, ['nome', 'preco'])\n201",
      x: ["(422, ['nome'])\n201", "(422, ['preco'])\n201"],
      e: "O texto vazio conta como falta e `\"3\"` é texto, não um número. Os dois erros vão na mesma resposta."
    },
    {
      codigo: String.raw`produtos = {1: "pão"}


def obter(id_):
    if id_ not in produtos:
        return 404, {"detail": "não existe"}
    return 200, {"nome": produtos[id_]}


def apagar(id_):
    if produtos.pop(id_, None) is None:
        return 404
    return 204


print(apagar(1), apagar(1), obter(1)[0])`,
      r: "204 404 404",
      x: ["204 204 404", "204 404 200"],
      e: "O primeiro apagar corre bem e não devolve corpo (204). A partir daí o recurso não existe."
    },
    {
      codigo: String.raw`rotas = {}


def get(caminho):
    def registar(f):
        rotas[caminho] = f
        return f

    return registar


@get("/saude")
def saude():
    return {"ok": True}


print(list(rotas))
print(rotas["/saude"]())`,
      r: "['/saude']\n{'ok': True}",
      x: ["[]\n{'ok': True}", "['saude']\n{'ok': True}"],
      e: "É assim que uma framework liga um endereço a uma função: o decorador guarda-a e devolve-a sem a alterar."
    },
    {
      codigo: String.raw`def substituir(produto, dados):
    return {"nome": dados.get("nome"), "preco": dados.get("preco")}


def alterar(produto, dados):
    return {**produto, **dados}


p = {"nome": "pão", "preco": 1}
print(substituir(p, {"preco": 2}))
print(alterar(p, {"preco": 2}))`,
      r: "{'nome': None, 'preco': 2}\n{'nome': 'pão', 'preco': 2}",
      x: ["{'nome': 'pão', 'preco': 2}\n{'nome': 'pão', 'preco': 2}", "{'preco': 2}\n{'nome': None, 'preco': 2}"],
      e: "`PUT` substitui o recurso inteiro e o que falta perde-se. `PATCH` muda só os campos enviados."
    }
  ],
  26: [
    {
      codigo: String.raw`from concurrent.futures import ThreadPoolExecutor


def quadrado(n):
    return n * n


with ThreadPoolExecutor(max_workers=2) as pool:
    print(list(pool.map(quadrado, [3, 1, 2])))`,
      r: "[9, 1, 4]",
      x: ["[1, 4, 9]", "[3, 1, 2]"],
      e: "`map` devolve os resultados pela ordem dos pedidos, seja qual for a tarefa que acabe primeiro."
    },
    {
      codigo: String.raw`import asyncio


async def tarefa(nome, espera):
    await asyncio.sleep(espera)
    print(nome)
    return nome


async def main():
    print(await asyncio.gather(tarefa("lenta", 0.2), tarefa("rápida", 0.01)))


asyncio.run(main())`,
      r: "rápida\nlenta\n['lenta', 'rápida']",
      x: ["lenta\nrápida\n['lenta', 'rápida']", "rápida\nlenta\n['rápida', 'lenta']"],
      e: "A rápida acaba primeiro, mas `gather` devolve os resultados pela ordem em que as tarefas foram dadas."
    },
    {
      codigo: String.raw`import asyncio


async def saudar():
    print("olá")
    return 5


async def main():
    c = saudar()
    print("antes")
    print(await c)


asyncio.run(main())`,
      r: "antes\nolá\n5",
      x: ["olá\nantes\n5", "antes\n5\nolá"],
      e: "Chamar uma função `async` só cria a corotina. O corpo corre no `await`."
    },
    {
      codigo: String.raw`from concurrent.futures import ThreadPoolExecutor


def inverso(n):
    return 1 / n


with ThreadPoolExecutor() as pool:
    futuros = [pool.submit(inverso, n) for n in (2, 0)]
for f in futuros:
    try:
        print(f.result())
    except ZeroDivisionError:
        print("erro")`,
      r: "0.5\nerro",
      x: ["erro", "0.5\n0"],
      e: "O erro de uma tarefa fica guardado e só aparece quando se pede o `result()` dela."
    }
  ],
  27: [
    {
      codigo: String.raw`ambiente = {"PORTA": "8000", "DEBUG": "False"}
porta = ambiente.get("PORTA", "80")
print(porta + "1")
print(bool(ambiente["DEBUG"]))`,
      r: "80001\nTrue",
      x: ["8001\nFalse", "80001\nFalse"],
      e: "As variáveis de ambiente são sempre texto. `\"False\"` é texto não vazio, e por isso conta como verdadeiro."
    },
    {
      codigo: String.raw`def ler(ambiente, obrigatorias):
    faltam = [n for n in obrigatorias if not ambiente.get(n)]
    if faltam:
        raise RuntimeError("faltam: " + ", ".join(faltam))
    return "ok"


try:
    print(ler({"BD_URL": "x", "CHAVE": ""}, ["BD_URL", "CHAVE", "PORTA"]))
except RuntimeError as erro:
    print(erro)`,
      r: "faltam: CHAVE, PORTA",
      x: ["faltam: PORTA", "faltam: CHAVE"],
      e: "Uma variável vazia conta como falta. O programa falha logo no arranque e diz tudo o que falta de uma vez."
    },
    {
      codigo: String.raw`def saude(verificacoes):
    estado = {nome: f() for nome, f in verificacoes.items()}
    return (200 if all(estado.values()) else 503), estado


print(saude({"bd": lambda: True, "fila": lambda: False}))`,
      r: "(503, {'bd': True, 'fila': False})",
      x: ["(200, {'bd': True, 'fila': False})", "(503, {'fila': False})"],
      e: "Basta uma dependência em baixo para o serviço responder 503, e o corpo diz qual foi."
    },
    {
      codigo: String.raw`camadas = ["base", "dependências", "código"]
alterada = "código"
i = camadas.index(alterada)
print("cache:", camadas[:i])
print("refazer:", camadas[i:])`,
      r: "cache: ['base', 'dependências']\nrefazer: ['código']",
      x: ["cache: ['base']\nrefazer: ['dependências', 'código']", "cache: []\nrefazer: ['base', 'dependências', 'código']"],
      e: "O Docker refaz a camada alterada e as seguintes. Por isso o código, que muda mais, é copiado no fim."
    }
  ],
  28: [
    {
      codigo: String.raw`import argparse

p = argparse.ArgumentParser()
p.add_argument("ficheiro")
p.add_argument("--limite", type=int, default=10)
p.add_argument("--verboso", action="store_true")
a = p.parse_args(["vendas.csv", "--limite", "3"])
print(a.ficheiro, a.limite + 1, a.verboso)`,
      r: "vendas.csv 4 False",
      x: ["vendas.csv 31 False", "vendas.csv 4 True"],
      e: "`type=int` já converte o texto. Uma opção `store_true` que não foi escrita vale `False`."
    },
    {
      codigo: String.raw`linhas = ["10", "abc", "", "5,5"]
total, rejeitadas = 0, []
for n, texto in enumerate(linhas, start=1):
    try:
        total += float(texto.replace(",", "."))
    except ValueError:
        rejeitadas.append(n)
print(total, rejeitadas)`,
      r: "15.5 [2, 3]",
      x: ["10.0 [2, 3, 4]", "15.5 [2]"],
      e: "O texto vazio também não se converte. As linhas más ficam registadas em vez de desaparecerem."
    },
    {
      codigo: String.raw`def importar(base, registos):
    novos = 0
    for r in registos:
        if r["id"] not in base:
            novos += 1
        base[r["id"]] = r["nome"]
    return novos


base = {}
dados = [{"id": 1, "nome": "Ana"}, {"id": 2, "nome": "Rui"}]
print(importar(base, dados), importar(base, dados), len(base))`,
      r: "2 0 2",
      x: ["2 2 4", "2 0 4"],
      e: "Com uma chave que identifica o registo, correr outra vez não duplica nada."
    },
    {
      codigo: String.raw`banco = {"A1": 10, "A2": 20, "A3": 5}
loja = {"A1": 10, "A2": 25, "A4": 7}
print(sorted(banco.keys() - loja.keys()))
print(sorted(loja.keys() - banco.keys()))
print([k for k in sorted(banco.keys() & loja.keys()) if banco[k] != loja[k]])`,
      r: "['A3']\n['A4']\n['A2']",
      x: ["['A4']\n['A3']\n['A2']", "['A3']\n['A4']\n['A1', 'A2']"],
      e: "Três tipos de diferença: só num lado, só no outro, e nos dois com valores diferentes."
    }
  ],
  30: [
    {
      codigo: String.raw`def inverter(palavras):
    return " ".join(p[::-1] for p in palavras.split())


print(inverter("bom dia"))
print(inverter("") == "")`,
      r: "mob aid\nTrue",
      x: ["aid mob\nTrue", "dia bom\nTrue"],
      e: "Cada palavra é invertida, mas a ordem das palavras mantém-se. O caso vazio também funciona."
    },
    {
      codigo: String.raw`def f(valores):
    vistos = set()
    for v in valores:
        if v in vistos:
            return v
        vistos.add(v)
    return None


print(f([3, 5, 2, 5, 3]))`,
      r: "5",
      x: ["3", "2"],
      e: "Devolve o primeiro valor que se repete: ao chegar ao segundo 5, o segundo 3 ainda não foi visto."
    },
    {
      codigo: String.raw`for n in (3, 5, 15, 7):
    if n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    elif n % 15 == 0:
        print("FizzBuzz")
    else:
        print(n)`,
      r: "Fizz\nBuzz\nFizz\n7",
      x: ["Fizz\nBuzz\nFizzBuzz\n7", "Fizz\nBuzz\nFizz\nBuzz\n7"],
      e: "O caso do 15 está no sítio errado: 15 é múltiplo de 3 e o primeiro ramo apanha-o. Devia ser testado primeiro."
    },
    {
      codigo: String.raw`def agrupar(palavras):
    grupos = {}
    for p in palavras:
        grupos.setdefault("".join(sorted(p)), []).append(p)
    return list(grupos.values())


print(agrupar(["amor", "gato", "roma", "toga"]))`,
      r: "[['amor', 'roma'], ['gato', 'toga']]",
      x: ["[['amor', 'gato', 'roma', 'toga']]", "[['amor'], ['gato'], ['roma'], ['toga']]"],
      e: "Duas palavras com as mesmas letras ficam iguais depois de ordenadas, e essa é a chave do grupo."
    }
  ]
};
