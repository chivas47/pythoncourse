from urllib.parse import urlencode


def construir_url(base, caminho, **parametros):
    url = base.rstrip("/") + "/" + caminho.lstrip("/")
    usados = {k: v for k, v in sorted(parametros.items()) if v is not None}
    return f"{url}?{urlencode(usados)}" if usados else url


def cabecalhos(token=None):
    resultado = {"Accept": "application/json"}
    if token:
        resultado["Authorization"] = f"Bearer {token}"
    return resultado
