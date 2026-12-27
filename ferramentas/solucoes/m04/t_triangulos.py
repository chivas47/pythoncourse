def tipo_triangulo(a, b, c):
    if a <= 0 or b <= 0 or c <= 0:
        raise ValueError("os lados têm de ser positivos")
    if a + b <= c or a + c <= b or b + c <= a:
        raise ValueError("estes lados não fecham um triângulo")
    if a == b and b == c:
        return "equilátero"
    if a == b or b == c or a == c:
        return "isósceles"
    return "escaleno"
