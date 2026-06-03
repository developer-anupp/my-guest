import { createContext, useContext, useState } from "react";

const GuestContext = createContext();

const initialState = {
  sourceType: "",

  bookingId: "",

  phoneNumber: "",

  extractedData: {},

  guest: {
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    nationality: "",
    address: "",
    email: "",
    phone: "",
  },

  capturedDocument: "",

  signature: "",

  verification: {
    otpSent: false,
    otpVerified: false,
  },

  checkIn: {
    status: "",
    timestamp: "",
  },
};

export function GuestProvider({ children }) {
  const [guestSession, setGuestSession] = useState(initialState);

  const updateGuestSession = (updates) => {
    setGuestSession((prev) => ({
      ...prev,

      ...updates,
    }));
  };

  const updateGuest = (updates) => {
    setGuestSession((prev) => ({
      ...prev,

      guest: {
        ...prev.guest,

        ...updates,
      },
    }));
  };

  const resetGuestSession = () => {
    setGuestSession(initialState);
  };

  return (
    <GuestContext.Provider
      value={{
        guestSession,

        updateGuestSession,

        updateGuest,

        resetGuestSession,
      }}
    >
      {children}
    </GuestContext.Provider>
  );
}

export function useGuest() {
  return useContext(GuestContext);
}
