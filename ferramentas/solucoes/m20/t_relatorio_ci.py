def resumo(passos):
    falhas = [nome for nome, codigo, _ in passos if codigo != 0]
    return {
        "ok": not falhas,
        "falhas": falhas,
        "segundos": sum(s for _, _, s in passos),
    }


def correr(passos):
    corridos = []
    for nome, funcao in passos:
        corridos.append(nome)
        if funcao() != 0:
            break
    return corridos
