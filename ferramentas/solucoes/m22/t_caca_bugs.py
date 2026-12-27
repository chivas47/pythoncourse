def juntar(item, lista=None):
    if lista is None:
        lista = []
    lista.append(item)
    return lista


def sem_negativos(numeros):
    return [n for n in numeros if n >= 0]


def media(valores):
    if not valores:
        return 0
    return sum(valores) / len(valores)
