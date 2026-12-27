def comparar(a, b):
    x = [int(n) for n in a.split(".")]
    y = [int(n) for n in b.split(".")]
    tamanho = max(len(x), len(y))
    x += [0] * (tamanho - len(x))
    y += [0] * (tamanho - len(y))
    return (x > y) - (x < y)


def cumpre(versao, regra):
    if regra.startswith("=="):
        return comparar(versao, regra[2:]) == 0
    if regra.startswith(">="):
        return comparar(versao, regra[2:]) >= 0
    if regra.startswith("<") and not regra.startswith("<="):
        return comparar(versao, regra[1:]) < 0
    raise ValueError(f"regra desconhecida: {regra}")
