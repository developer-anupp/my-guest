from db.foreign_national_repository import (
    get_foreign_national_detail, create_foreign_national_detail , update_foreign_national_detail
)


class ForeignNationalService:

    def __init__(
        self,
        db,
    ):

        self.db = db

    def get_details(
        self,
        guest_id,
    ):

        return get_foreign_national_detail(
            self.db,
            guest_id,
        )
    def save_details(
    self,
    guest_id,
    registration_form,
    ):

        detail = get_foreign_national_detail(
            self.db,
            guest_id,
        )

        data = {

            "guest_id": guest_id,

            "passport_number":
                registration_form.get(
                    "passportNumber"
                ),

            "visa_number":
                registration_form.get(
                    "visaNumber"
                ),

            "india_address":
                registration_form.get(
                    "indiaAddress"
                ),

            "employed_in_india":
                registration_form.get(
                    "employedInIndia"
                ),
        }

        if detail:

            return update_foreign_national_detail(
                detail,
                data,
            )

        return create_foreign_national_detail(
            self.db,
            data,
        )