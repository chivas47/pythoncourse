import sys


def modulos_importados(codigo):
    nomes = set()
    for linha in codigo.splitlines():
        partes = linha.split()
        if linha.startswith(("import ", "from ")) and len(partes) > 1:
            nomes.add(partes[1].split(".")[0])
    return sorted(nomes)


def por_instalar(codigo, instalados):
    return [
        m
        for m in modulos_importados(codigo)
        if m not in instalados and m not in sys.stdlib_module_names
    ]
