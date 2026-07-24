from models.foreign_national_detail import (
    ForeignNationalDetail,
)


def get_foreign_national_detail(
    db,
    guest_id,
):

    return (
        db.query(
            ForeignNationalDetail
        )
        .filter(
            ForeignNationalDetail.guest_id == guest_id
        )
        .first()
    )


def create_foreign_national_detail(
    db,
    data,
):

    detail = ForeignNationalDetail(
        **data
    )

    db.add(detail)

    db.flush()

    db.refresh(detail)

    return detail


def update_foreign_national_detail(
    detail,
    data,
):

    for key, value in data.items():

        setattr(
            detail,
            key,
            value,
        )

    return detail