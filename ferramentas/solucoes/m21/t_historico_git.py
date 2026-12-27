def ler_log(texto):
    return [tuple(linha.split(" ", 1)) for linha in texto.splitlines() if linha.strip()]


def desde(texto, codigo):
    mensagens = []
    for atual, mensagem in ler_log(texto):
        if atual == codigo:
            return mensagens
        mensagens.append(mensagem)
    raise ValueError(f"commit desconhecido: {codigo}")


def notas_de_versao(texto):
    grupos = {}
    for _, mensagem in ler_log(texto):
        grupos.setdefault(mensagem.split()[0], []).append(mensagem)
    return grupos
