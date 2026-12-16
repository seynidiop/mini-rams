import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Splash from "./components/Splash";
import AuditsPage from "./pages/AuditsPage";
import LoginPage from "./pages/LoginPage";
import LoggedOutPage from "./pages/LoggedOutPage";
import NewAuditPage from "./pages/NewAuditPage";

export default function App() {
  return (
    <Routes>
      <Route path="/callback" element={<Splash message="Connexion en cours…" />} />
      {/* Route publique atteinte après le logout : relance la mire de connexion Keycloak. */}
      <Route path="/login" element={<LoginPage />} />
      {/* Page de secours si la redirection vers Keycloak échoue. */}
      <Route path="/logged-out" element={<LoggedOutPage />} />
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/audits" replace />} />
        <Route path="/audits" element={<AuditsPage />} />
        <Route path="/audits/new" element={<NewAuditPage />} />
        <Route path="*" element={<Navigate to="/audits" replace />} />
      </Route>
    </Routes>
  );
}
