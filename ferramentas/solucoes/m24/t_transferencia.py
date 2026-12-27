def saldo(bd, nome):
    linha = bd.execute("SELECT saldo FROM contas WHERE nome = ?", (nome,)).fetchone()
    return linha[0] if linha else None


def transferir(bd, origem, destino, valor):
    disponivel = saldo(bd, origem)
    if disponivel is None or saldo(bd, destino) is None:
        raise ValueError("conta desconhecida")
    if disponivel < valor:
        raise ValueError("saldo insuficiente")
    with bd:
        bd.execute(
            "UPDATE contas SET saldo = saldo - ? WHERE nome = ?", (valor, origem)
        )
        bd.execute(
            "UPDATE contas SET saldo = saldo + ? WHERE nome = ?", (valor, destino)
        )
