import { BrowserRouter, Routes, Route } from "react-router-dom";

import CheckInDashboard from "@src/components/CheckInDashboard/CheckInDashboard";

import GuestRegistration from "@src/components/GuestRegistration/GuestRegistration";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CheckInDashboard />} />
        <Route path="/guest-registration" element={<GuestRegistration />} />
      </Routes>
    </BrowserRouter>
  );
}
