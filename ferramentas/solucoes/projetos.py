"""Os cálculos e as decisões de cada tema de projeto (curso/projetos.js), para o validar.py confirmar os exemplos."""


def escalao(valor, minimo, maximo, nomes):
    if valor < minimo:
        return nomes[0]
    return nomes[1] if valor <= maximo else nomes[2]


def parte_de_cada(euros):
    return round(euros / 3, 2)


def tamanho_despesa(euros):
    return escalao(euros, 20, 100, ("pequena", "normal", "grande"))


def percentagem_do_objetivo(minutos):
    return round(minutos / 150 * 100)


def esforco(minutos):
    return escalao(minutos, 30, 60, ("leve", "moderado", "longo"))


def custo_energia(kwh):
    return round(kwh * 0.20, 2)


def nivel_consumo(kwh):
    return escalao(kwh, 15, 50, ("baixo", "médio", "alto"))


def sem_iva(euros):
    return round(euros / 1.06, 2)


def procura(euros):
    return escalao(euros, 30, 60, ("fraca", "boa", "excelente"))


def a_faturar(horas):
    return horas * 25


def tipo_trabalho(horas):
    return escalao(horas, 3, 5, ("rápido", "meio dia", "dia inteiro"))


def pausas(minutos):
    return minutos // 25


def avaliar_sessao(minutos):
    return escalao(minutos, 25, 60, ("curta", "boa", "demasiado longa"))


def custo_reparacao(dias):
    return 20 + dias * 15


def estado_prazo(dias):
    return escalao(dias, 3, 5, ("rápida", "no prazo", "atrasada"))


def reembolso(km):
    return round(km * 0.40, 2)


def tipo_viagem(km):
    return escalao(km, 20, 100, ("local", "regional", "longa"))


def refeicoes_perdidas(gramas):
    return gramas // 400


def gravidade(gramas):
    return escalao(gramas, 1000, 3000, ("ligeira", "a vigiar", "grave"))


def cabazes(quilos):
    return quilos // 8


def transporte(quilos):
    return escalao(quilos, 10, 50, ("a pé", "carro", "carrinha"))


def regadores(litros):
    return (litros + 9) // 10


def avaliar_rega(litros):
    return escalao(litros, 20, 45, ("pouca", "certa", "a mais"))


def dias_de_leitura(paginas):
    return (paginas + 29) // 30


def tamanho_livro(paginas):
    return escalao(paginas, 120, 350, ("curto", "médio", "longo"))
