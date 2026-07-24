import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useGuest } from "@src/context/GuestContext";

import { getCheckIn } from "@src/api/checkInApi";

import { ROUTES } from "@src/constants/routes";

import {
  REG_FORM_FILLED,
  DECLARATION_COMPLETED,
} from "@src/constants/checkInStatus";

export default function CheckInLoaderPage() {
  const { checkInId } = useParams();

  const navigate = useNavigate();

  const { updateGuestSession } = useGuest();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCheckIn();
  }, []);

  async function loadCheckIn() {
    try {
      const data = await getCheckIn(checkInId);

      updateGuestSession(data);

      switch (data.workflowStatus) {
        case REG_FORM_FILLED:
          navigate(ROUTES.DECLARATION);

          break;

        case DECLARATION_COMPLETED:
          navigate(ROUTES.ADDITIONAL_GUESTS);

          break;

        default:
          navigate(ROUTES.GUEST_REGISTRATION);
      }
    } finally {
      setLoading(false);
    }
  }

  return <>Loading guest...</>;
}
