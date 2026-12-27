def pedir_com_tentativas(pedir, tentativas=3, esperar=lambda s: None):
    for i in range(tentativas):
        codigo, corpo = pedir()
        if 200 <= codigo < 300:
            return corpo
        if codigo != 429 and codigo < 500:
            raise RuntimeError(f"pedido recusado: {codigo}")
        if i < tentativas - 1:
            esperar(2**i)
    raise RuntimeError(f"sem resposta ao fim de {tentativas} tentativas")
