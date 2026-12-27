def planear(funcionalidades, horas):
    escolhidas = []
    while True:
        possiveis = [
            f
            for f in funcionalidades
            if f["nome"] not in escolhidas
            and f["horas"] <= horas
            and all(d in escolhidas for d in f.get("depende", []))
        ]
        if not possiveis:
            return escolhidas
        melhor = min(possiveis, key=lambda f: (-f["valor"], f["horas"], f["nome"]))
        escolhidas.append(melhor["nome"])
        horas -= melhor["horas"]
