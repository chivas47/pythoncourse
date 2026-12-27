def sem_comentarios(linhas):
    for linha in linhas:
        linha = linha.strip()
        if linha and not linha.startswith("#"):
            yield linha


def ate_soma(numeros, limite):
    soma = 0
    for n in numeros:
        soma += n
        if soma > limite:
            return
        yield n
