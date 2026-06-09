from utils.date import parse_date
from db.guest_repository import find_by_mobile, create_guest, update_guest


def save_guest(data):

    mobile = data.get("mobile")

    guest = find_by_mobile(mobile)

    print("Data received in service:", data)

    if guest:

        guest = update_guest(guest.id, data)

        return {"guestId": str(guest.id), "isNewGuest": False}

    guest = create_guest(data)

    return {"guestId": str(guest.id), "isNewGuest": True}
