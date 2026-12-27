def pares_seguidos(valores):
    iterador = iter(valores)
    for anterior in iterador:
        for atual in iterador:
            yield anterior, atual
            anterior = atual


def blocos(valores, n):
    bloco = []
    for valor in valores:
        bloco.append(valor)
        if len(bloco) == n:
            yield bloco
            bloco = []
    if bloco:
        yield bloco


def subidas(valores):
    return sum(1 for a, b in pares_seguidos(valores) if b > a)
