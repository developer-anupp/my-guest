from db.guest_repository import (
    create_guest,
    update_guest,
    find_by_mobile,
)


def get_guest_by_mobile(
    mobile,
):

    return find_by_mobile(
        mobile
    )


def create_new_guest(
    data,
):

    return create_guest(
        data
    )


def update_existing_guest(
    guest_id,
    data,
):

    return update_guest(
        guest_id,
        data,
    )