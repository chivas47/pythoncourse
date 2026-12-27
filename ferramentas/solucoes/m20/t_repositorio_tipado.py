from typing import TypedDict, TypeVar

T = TypeVar("T")


class Produto(TypedDict):
    nome: str
    preco: float


def mais_barato(produtos: list[Produto]) -> Produto | None:
    return min(produtos, key=lambda p: p["preco"], default=None)


def primeiro(itens: list[T], por_omissao: T) -> T:
    return itens[0] if itens else por_omissao


def precos_por_nome(produtos: list[Produto]) -> dict[str, float]:
    return {p["nome"]: p["preco"] for p in produtos}
