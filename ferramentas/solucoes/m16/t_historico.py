def criar_historico(maximo):
    valores = []

    def guardar(valor):
        valores.append(valor)
        if len(valores) > maximo:
            valores.pop(0)

    def ver():
        return valores.copy()

    return guardar, ver
