def ler(linhas):
    registos = []
    for linha in linhas:
        if linha.strip():
            nome, horas = linha.split(";")
            registos.append((nome.strip(), int(horas)))
    return registos


def totais(registos):
    soma = {}
    for nome, horas in registos:
        soma[nome] = soma.get(nome, 0) + horas
    return soma


def relatorio(linhas):
    return [f"{nome}: {horas} h" for nome, horas in sorted(totais(ler(linhas)).items())]
