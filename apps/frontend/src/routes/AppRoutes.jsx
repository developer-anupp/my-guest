import { BrowserRouter, Routes, Route } from "react-router-dom";
import GuestRegistration from "@src/components/GuestRegistration/GuestRegistration";
import DeclarationForm from "@src/components/DeclarationForm/DeclarationForm";
import ScrollToTop from "@src/components/ScrollToTop/ScrollToTop";
import HouseRules from "@src/components/HouseRules/HouseRules";
import CheckInPrimaryGuest from "@src/components/CheckInPrimaryGuest/CheckInPrimaryGuest";
import { ROUTES } from "@src/constants/routes";
import CheckInAdditionalGuest from "@src/components/CheckInAdditionalGuest/CheckInAdditionalGuest";

export default function AppRoutes() {
  const {
    HOME,
    GUEST_REGISTRATION,
    DECLARATION,
    HOUSE_RULES,
    ADDITIONAL_GUESTS_DOCUMENTS,
  } = ROUTES;

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path={HOME} element={<CheckInPrimaryGuest />} />
        <Route path={GUEST_REGISTRATION} element={<GuestRegistration />} />
        <Route path={DECLARATION} element={<DeclarationForm />} />
        <Route path={HOUSE_RULES} element={<HouseRules />} />
        <Route
          path={ADDITIONAL_GUESTS_DOCUMENTS}
          element={<CheckInAdditionalGuest />}
        />
      </Routes>
    </BrowserRouter>
  );
}
