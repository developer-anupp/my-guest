import { createContext, useContext, useState } from "react";

const GuestContext = createContext();

// const initialState = {
//   sourceType: "",

//   bookingId: "",

//   phoneNumber: "",

//   extractedData: {},
//   registrationEditMode: false,

//   guest: {
//     name: "",
//     gender: "",
//     dateOfBirth: "",
//     nationality: "",
//     address: "",
//     email: "",
//     mobile: "",
//     documentType: "",
//     documentNumber: "",
//     isForeignNational: "",
//   },

//   signature: "",

//   verification: {
//     otpSent: false,
//     otpVerified: false,
//   },

//   checkIn: {
//     status: "",
//     timestamp: "",
//   },

//   primaryIDDocuments: [],
//   additionalIDDocuments: [],
//   workflowStatus: null,
// };

const initialState = {
  guest: {},

  registrationForm: {},

  documents: [],

  extractedData: {},

  capturedDocument: null,

  workflowStatus: null,

  editMode: false,

  primaryIDDocuments: [],
  additionalIDDocuments: [],
};

export function GuestProvider({ children }) {
  const [guestSession, setGuestSession] = useState(initialState);
  const [workflow, setWorkflow] = useState({
    registrationCompleted: false,
    declarationCompleted: false,
  });

  const addDocument = (collection, document) => {
    setGuestSession((prev) => ({
      ...prev,
      [collection]: [...prev[collection], document],
    }));
  };

  const removeDocument = (collection, documentId) => {
    setGuestSession((prev) => ({
      ...prev,
      [collection]: prev[collection].filter((doc) => doc.id !== documentId),
    }));
  };

  const addPrimaryIDDocument = (document) => {
    addDocument("primaryIDDocuments", document);
  };

  const removePrimaryIDDocument = (documentId) => {
    removeDocument("primaryIDDocuments", documentId);
  };

  const addAdditionalIDDocument = (document) => {
    addDocument("additionalIDDocuments", document);
  };

  const removeAdditionalIDDocument = (documentId) => {
    removeDocument("additionalIDDocuments", documentId);
  };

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
        workflow,
        updateGuestSession,

        updateGuest,

        resetGuestSession,
        setWorkflow,
        addPrimaryIDDocument,
        removePrimaryIDDocument,
        addAdditionalIDDocument,
        removeAdditionalIDDocument,
      }}
    >
      {children}
    </GuestContext.Provider>
  );
}

export function useGuest() {
  return useContext(GuestContext);
}
