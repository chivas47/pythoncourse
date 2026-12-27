def para_centimos(texto):
    inteiros, _, decimais = texto.strip().replace(",", ".").partition(".")
    return int(inteiros) * 100 + int(decimais.ljust(2, "0"))


def troco(centimos):
    moedas = []
    for moeda in (200, 100, 50, 20, 10, 5, 2, 1):
        moedas += [moeda] * (centimos // moeda)
        centimos %= moeda
    return moedas
