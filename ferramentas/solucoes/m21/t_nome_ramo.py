import re
import unicodedata


def nome_ramo(tipo, numero, titulo):
    if tipo not in ("correcao", "funcionalidade"):
        raise ValueError(f"tipo desconhecido: {tipo}")
    separado = unicodedata.normalize("NFD", titulo.lower())
    sem_acentos = "".join(c for c in separado if not unicodedata.combining(c))
    palavras = re.findall(r"[a-z0-9]+", sem_acentos)
    return f"{tipo}/{numero}-{'-'.join(palavras)}"
