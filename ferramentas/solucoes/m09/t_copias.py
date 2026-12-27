def com_etiqueta(produto, etiqueta):
    copia = produto.copy()
    copia["etiquetas"] = [*produto.get("etiquetas", []), etiqueta]
    return copia


def primeiro_definido(*valores):
    for valor in valores:
        if valor is not None:
            return valor
    return None
