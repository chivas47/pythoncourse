import asyncio


async def com_limite(corotina, segundos, por_omissao=None):
    try:
        return await asyncio.wait_for(corotina, segundos)
    except asyncio.TimeoutError:
        return por_omissao


async def recolher(fontes, segundos):
    resultados = await asyncio.gather(
        *(com_limite(f(), segundos) for f in fontes.values())
    )
    return dict(zip(fontes, resultados))
