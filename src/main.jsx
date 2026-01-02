import React from "react";
import ReactDOOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);