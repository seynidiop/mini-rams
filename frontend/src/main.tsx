import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { HttpClient } from "./api/HttpClient";
import { AuthProvider } from "./auth/AuthContext";
import { AuthService } from "./auth/AuthService";
import "./styles.css";

// Les deux singletons sont reliés ici : le client HTTP obtient le jeton auprès du service d'authentification.
HttpClient.getInstance().setTokenProvider(() => AuthService.getInstance().getAccessToken());

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);