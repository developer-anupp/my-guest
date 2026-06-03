from db.guest_repository import find_by_phone, create_guest, update_guest


def save_guest(data):

    phone = data.get("phone")

    guest = find_by_phone(phone)

    if guest:

        guest = update_guest(guest.guest_id, data)

        return {"guestId": str(guest.guest_id), "isNewGuest": False}

    guest = create_guest(data)

    return {"guestId": str(guest.guest_id), "isNewGuest": True}
