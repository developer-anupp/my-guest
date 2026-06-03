def normalize_guest_data(data):

    return {

        "documentType":
            data.get(
                "documentType",""
            ),

        "name":
            data.get(
                "name",""
            ),

        "surname":
            data.get(
                "surname",""
            ),

        "gender":
            data.get(
                "gender",""
            ),

        "dateOfBirth":
            data.get(
                "dateOfBirth",""
            ),

        "nationality":
            data.get(
                "nationality",""
            ),

        "passportNumber":
            data.get(
                "passportNumber",""
            ),

        "address":
            data.get(
                "address",""
            ),

        "phone":
            data.get(
                "phone",""
            )

    }