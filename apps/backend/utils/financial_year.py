from datetime import date


def get_financial_year():

    today = date.today()

    if today.month >= 4:

        return f"{today.year}-" f"{str(today.year + 1)[-2:]}"

    return f"{today.year-1}-" f"{str(today.year)[-2:]}"
