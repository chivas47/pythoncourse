class Regressiva:
    def __init__(self, inicio):
        self.inicio = max(inicio, 0)

    def __iter__(self):
        yield from range(self.inicio, 0, -1)

    def __len__(self):
        return self.inicio
