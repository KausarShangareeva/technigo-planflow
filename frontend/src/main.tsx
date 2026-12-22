import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AvatarProvider } from "./context/AvatarContext";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AvatarProvider>
      <App />
    </AvatarProvider>
  </StrictMode>,
);
