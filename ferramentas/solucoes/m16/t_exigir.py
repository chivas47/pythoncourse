import functools


def exigir_positivos(mensagem="valor inválido"):
    def decorar(f):
        @functools.wraps(f)
        def dentro(*args, **kwargs):
            if any(a <= 0 for a in args):
                raise ValueError(mensagem)
            return f(*args, **kwargs)

        return dentro

    return decorar
