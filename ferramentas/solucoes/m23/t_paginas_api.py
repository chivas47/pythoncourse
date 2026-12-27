def todas(obter):
    cursor = None
    while True:
        pagina = obter(cursor)
        yield from pagina["itens"]
        cursor = pagina["seguinte"]
        if cursor is None:
            return


def procurar(obter, nome):
    for item in todas(obter):
        if item["nome"] == nome:
            return item
    return None
