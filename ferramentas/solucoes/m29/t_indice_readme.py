def indice(markdown):
    titulos, em_codigo = [], False
    for linha in markdown.splitlines():
        if linha.startswith("`" * 3):
            em_codigo = not em_codigo
        elif not em_codigo and linha.startswith(("## ", "### ")):
            marcas, titulo = linha.split(" ", 1)
            titulo = titulo.strip()
            titulos.append((len(marcas), titulo, titulo.lower().replace(" ", "-")))
    return titulos


def texto_indice(markdown):
    return "\n".join(
        f"{'  ' * (nivel - 2)}- [{titulo}](#{ancora})"
        for nivel, titulo, ancora in indice(markdown)
    )
