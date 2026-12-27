def filtrar(itens, *condicoes):
    return [item for item in itens if all(condicao(item) for condicao in condicoes)]


def ordenar_por(registos, *campos, descendente=False):
    return sorted(
        registos, key=lambda r: [r[campo] for campo in campos], reverse=descendente
    )
