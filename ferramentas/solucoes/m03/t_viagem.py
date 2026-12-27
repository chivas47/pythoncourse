def custo_viagem(km, consumo=6, preco=1.8):
    return km / 100 * consumo * preco


def custo_por_pessoa(total, pessoas=1):
    return round(total / pessoas, 2)
