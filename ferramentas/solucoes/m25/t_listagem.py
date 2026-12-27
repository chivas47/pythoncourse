def listar(produtos, pagina=1, tamanho=10, procurar=""):
    if pagina < 1 or not 1 <= tamanho <= 100:
        return 422, {"detail": "paginação inválida"}
    encontrados = [p for p in produtos if procurar.lower() in p["nome"].lower()]
    inicio = (pagina - 1) * tamanho
    return 200, {
        "total": len(encontrados),
        "pagina": pagina,
        "itens": encontrados[inicio : inicio + tamanho],
    }
