def melhor_dia(precos):
    lucro, minimo = 0, None
    for preco in precos:
        if minimo is None or preco < minimo:
            minimo = preco
        lucro = max(lucro, preco - minimo)
    return lucro


def acumulados(valores):
    soma, resultado = 0, []
    for valor in valores:
        soma += valor
        resultado.append(soma)
    return resultado
