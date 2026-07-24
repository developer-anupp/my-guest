from services.registration.guest_service import (
    get_guest_by_mobile,
    create_new_guest,
    update_existing_guest,
)
from services.registration.foreign_national_service import ForeignNationalService

from services.checkin.checkin_service import (
    CheckInService,
)


class RegistrationService:

    def __init__(self, db):

        self.db = db

    def register_guest(
        self,
        payload,
    ):

        registration_form = payload.get(
            "registrationForm",
            {}
        )

        mobile = registration_form.get(
            "mobile"
        )

        guest = get_guest_by_mobile(
            mobile
        )

        try:

            if guest:

                guest = update_existing_guest(
                    guest.id,
                    registration_form,
                )

            else:

                guest = create_new_guest(
                    registration_form,
                )

            payload["guestId"] = guest.id
            if guest.is_foreign_national:

                ForeignNationalService(
                    self.db
                ).save_details(
                    guest.id,
                    registration_form,
                )

            checkin = CheckInService(
                self.db
            ).save_checkin(
                payload
            )

            self.db.commit()

            return checkin

        except Exception:

            self.db.rollback()

            raise