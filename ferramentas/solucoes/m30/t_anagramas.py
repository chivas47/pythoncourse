from collections import Counter


def sao_anagramas(a, b):
    def letras(texto):
        return Counter(texto.lower().replace(" ", ""))

    return letras(a) == letras(b)


def primeiro_unico(texto):
    contagem = Counter(texto)
    for c in texto:
        if contagem[c] == 1:
            return c
    return None
