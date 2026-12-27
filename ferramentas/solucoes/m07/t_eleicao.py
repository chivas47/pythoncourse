def contar_votos(votos):
    contagem = {}
    for nome in votos:
        if nome:
            contagem[nome] = contagem.get(nome, 0) + 1
    return contagem


def vencedores(votos):
    contagem = contar_votos(votos)
    if not contagem:
        return []
    maximo = max(contagem.values())
    return sorted([nome for nome, n in contagem.items() if n == maximo])
