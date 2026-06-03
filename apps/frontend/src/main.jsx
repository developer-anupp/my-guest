import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { GuestProvider } from "./context/GuestContext";

import "./styles/theme.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GuestProvider>
      <App />
    </GuestProvider>
  </React.StrictMode>,
);
