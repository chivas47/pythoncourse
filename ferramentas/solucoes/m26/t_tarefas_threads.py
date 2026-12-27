from concurrent.futures import ThreadPoolExecutor


def correr_todas(funcao, itens, trabalhadores=4):
    resultados, erros = {}, {}
    with ThreadPoolExecutor(max_workers=trabalhadores) as pool:
        futuros = {item: pool.submit(funcao, item) for item in itens}
    for item, futuro in futuros.items():
        try:
            resultados[item] = futuro.result()
        except Exception as erro:
            erros[item] = str(erro)
    return resultados, erros
