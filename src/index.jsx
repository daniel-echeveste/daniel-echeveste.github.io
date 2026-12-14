import "./styles/style.css";
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

ReactDOM.createRoot(document.querySelector("#root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
