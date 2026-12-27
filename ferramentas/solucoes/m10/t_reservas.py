class SemLugares(Exception):
    pass


def reservar(livres, pedidos):
    if pedidos <= 0:
        raise ValueError("o pedido tem de ser positivo")
    if pedidos > livres:
        raise SemLugares(f"faltam {pedidos - livres} lugares")
    return livres - pedidos


def tentar_reservar(livres, pedidos):
    try:
        return reservar(livres, pedidos)
    except SemLugares as erro:
        return str(erro)
