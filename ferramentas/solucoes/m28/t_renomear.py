from pathlib import Path


def plano(nomes, prefixo):
    return [
        (nome, f"{prefixo}-{i:03d}{Path(nome).suffix.lower()}")
        for i, nome in enumerate(sorted(nomes), start=1)
    ]


def conflitos(plano, existentes):
    libertados = {antigo for antigo, _ in plano}
    return sorted(
        novo for _, novo in plano if novo in existentes and novo not in libertados
    )
