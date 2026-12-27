def instrucoes(texto):
    resultado = []
    for linha in texto.splitlines():
        linha = linha.strip()
        if linha and not linha.startswith("#"):
            nome, _, resto = linha.partition(" ")
            resultado.append((nome.upper(), resto.strip()))
    return resultado


def problemas(texto):
    lista = instrucoes(texto)
    encontrados = []
    if not lista or lista[0][0] != "FROM":
        encontrados.append("sem FROM")
    imagens = [resto.split()[0] for nome, resto in lista if nome == "FROM"]
    if imagens and (":" not in imagens[0] or imagens[0].endswith(":latest")):
        encontrados.append("versão solta")
    if not any(nome == "USER" for nome, _ in lista):
        encontrados.append("corre como root")
    return encontrados
