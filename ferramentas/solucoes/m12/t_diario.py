import json
from pathlib import Path


def acrescentar(caminho, texto):
    with open(caminho, "a", encoding="utf-8") as f:
        f.write(texto + "\n")


def ler_linhas(caminho):
    if not Path(caminho).exists():
        return []
    return Path(caminho).read_text(encoding="utf-8").splitlines()


def exportar(caminho, destino):
    linhas = ler_linhas(caminho)
    with open(destino, "w", encoding="utf-8") as f:
        json.dump({"total": len(linhas), "linhas": linhas}, f, ensure_ascii=False)
