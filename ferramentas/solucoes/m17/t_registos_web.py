import re
from collections import Counter

FORMATO = re.compile(
    r"(?P<data>\d{4}-\d{2}-\d{2}) (?P<metodo>[A-Z]+) (?P<caminho>/\S*) (?P<codigo>\d{3})"
)


def ler_linha(linha):
    m = FORMATO.fullmatch(linha.strip())
    if m is None:
        return None
    return {**m.groupdict(), "codigo": int(m["codigo"])}


def mais_pedidos(linhas, n):
    registos = [ler_linha(linha) for linha in linhas]
    return Counter(r["caminho"] for r in registos if r).most_common(n)
