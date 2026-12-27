def criar(bd):
    bd.execute(
        "CREATE TABLE IF NOT EXISTS etiquetas (produto TEXT, etiqueta TEXT, UNIQUE (produto, etiqueta))"
    )


def etiquetar(bd, produto, etiqueta):
    with bd:
        cursor = bd.execute(
            "INSERT OR IGNORE INTO etiquetas VALUES (?, ?)", (produto, etiqueta)
        )
    return cursor.rowcount == 1


def produtos_com(bd, etiqueta):
    sql = "SELECT produto FROM etiquetas WHERE etiqueta = ? ORDER BY produto"
    return [produto for (produto,) in bd.execute(sql, (etiqueta,))]
