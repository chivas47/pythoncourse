def ler_env(texto):
    config = {}
    for numero, linha in enumerate(texto.splitlines(), start=1):
        linha = linha.strip()
        if not linha or linha.startswith("#"):
            continue
        nome, separador, valor = linha.partition("=")
        if not separador:
            raise ValueError(f"linha {numero} sem sinal de igual")
        valor = valor.strip()
        if len(valor) >= 2 and valor[0] == valor[-1] == '"':
            valor = valor[1:-1]
        config[nome.strip()] = valor
    return config


def mascarar(config):
    return {
        nome: "***" if "CHAVE" in nome or "SENHA" in nome else valor
        for nome, valor in config.items()
    }
