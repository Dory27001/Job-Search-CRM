import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import ApplicationProvider from "./context/ApplicationProvider.jsx";
import ContactProvider from "./context/ContactProvider.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ApplicationProvider>
      <ContactProvider>
        <App />
      </ContactProvider>
    </ApplicationProvider>
  </React.StrictMode>
);