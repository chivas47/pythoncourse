def atualizar(produtos, id_, dados):
    if id_ not in produtos:
        return 404, {"detail": "não existe"}
    errados = [campo for campo in dados if campo not in ("nome", "preco")]
    if "preco" in dados:
        preco = dados["preco"]
        if not isinstance(preco, (int, float)) or preco <= 0:
            errados.append("preco")
    if errados:
        return 422, {"campos": sorted(errados)}
    produtos[id_].update(dados)
    return 200, produtos[id_]
