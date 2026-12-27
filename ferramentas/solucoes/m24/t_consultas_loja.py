def total_por_cliente(bd):
    sql = """
        SELECT c.nome, COALESCE(SUM(e.valor), 0)
        FROM clientes c LEFT JOIN encomendas e ON e.cliente_id = c.id
        GROUP BY c.id ORDER BY c.nome
    """
    return bd.execute(sql).fetchall()


def melhores(bd, minimo):
    sql = """
        SELECT c.nome
        FROM clientes c JOIN encomendas e ON e.cliente_id = c.id
        GROUP BY c.id HAVING SUM(e.valor) >= ? ORDER BY c.nome
    """
    return [nome for (nome,) in bd.execute(sql, (minimo,))]
