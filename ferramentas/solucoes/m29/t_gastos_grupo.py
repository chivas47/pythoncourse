def saldos(pessoas, despesas):
    resultado = dict.fromkeys(pessoas, 0)
    for quem, valor in despesas:
        if quem not in resultado:
            raise ValueError(f"{quem} não está no grupo")
        resultado[quem] += valor
    parte = sum(resultado.values()) // len(pessoas)
    return {pessoa: pago - parte for pessoa, pago in resultado.items()}


def acertos(saldos):
    devem = [[p, -s] for p, s in saldos.items() if s < 0]
    recebem = [[p, s] for p, s in saldos.items() if s > 0]
    lista = []
    while devem and recebem:
        valor = min(devem[0][1], recebem[0][1])
        lista.append((devem[0][0], recebem[0][0], valor))
        for fila in (devem, recebem):
            fila[0][1] -= valor
            if fila[0][1] == 0:
                fila.pop(0)
    return lista
