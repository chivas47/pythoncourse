def quem_importa(projeto, nome):
    return sorted(
        modulo for modulo, importados in projeto.items() if nome in importados
    )


def circulares(projeto):
    pares = []
    for a, importados in projeto.items():
        for b in importados:
            if a < b and a in projeto.get(b, []):
                pares.append((a, b))
    return sorted(pares)
