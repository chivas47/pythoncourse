def juntar_intervalos(intervalos):
    juntos = []
    for inicio, fim in sorted(intervalos):
        if juntos and inicio <= juntos[-1][1]:
            juntos[-1] = (juntos[-1][0], max(juntos[-1][1], fim))
        else:
            juntos.append((inicio, fim))
    return juntos


def tempo_ocupado(intervalos):
    return sum(fim - inicio for inicio, fim in juntar_intervalos(intervalos))
