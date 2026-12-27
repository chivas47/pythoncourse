from collections import Counter
from datetime import date, datetime, timedelta


def dias_ate(data, hoje):
    formato = "%d/%m/%Y"
    return (datetime.strptime(data, formato) - datetime.strptime(hoje, formato)).days


def proxima_segunda(hoje: date) -> date:
    return hoje + timedelta(days=7 - hoje.weekday())


def por_mes(datas):
    return dict(Counter(d.strftime("%Y-%m") for d in datas))
