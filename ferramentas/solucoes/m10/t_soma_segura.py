def somar_validos(textos):
    soma, invalidos = 0, []
    for texto in textos:
        try:
            soma += int(texto)
        except ValueError:
            invalidos.append(texto)
    return soma, invalidos


def dividir(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
