def tem_conflitos(texto):
    return any(linha.startswith("<<<<<<<") for linha in texto.split("\n"))


def resolver(texto, lado):
    resultado, dentro = [], None
    for linha in texto.split("\n"):
        if linha.startswith("<<<<<<<"):
            dentro = "nosso"
        elif dentro and linha == "=======":
            dentro = "deles"
        elif dentro and linha.startswith(">>>>>>>"):
            dentro = None
        elif dentro in (None, lado):
            resultado.append(linha)
    return "\n".join(resultado)
