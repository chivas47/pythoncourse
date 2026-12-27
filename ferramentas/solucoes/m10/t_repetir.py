def ler_idade(texto):
    try:
        idade = int(texto)
    except ValueError:
        raise ValueError("não é um número") from None
    if not 0 <= idade <= 120:
        raise ValueError("fora do intervalo")
    return idade


def primeira_idade(textos):
    for texto in textos:
        try:
            return ler_idade(texto)
        except ValueError:
            continue
    return None


def com_fecho(acao, fechar):
    try:
        return acao()
    finally:
        fechar()
