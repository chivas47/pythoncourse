def disponibilidade(verificacoes):
    if not verificacoes:
        return 100.0
    return round(sum(verificacoes) / len(verificacoes) * 100, 2)


def quando_alertar(verificacoes, seguidas=3):
    alertas, falhas = [], 0
    for i, de_pe in enumerate(verificacoes):
        falhas = 0 if de_pe else falhas + 1
        if falhas == seguidas:
            alertas.append(i)
    return alertas
