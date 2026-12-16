import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Splash from "./components/Splash";
import AuditsPage from "./pages/AuditsPage";
import NewAuditPage from "./pages/NewAuditPage";

export default function App() {
  return (
    <Routes>
      <Route path="/callback" element={<Splash message="Connexion en cours…" />} />
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/audits" replace />} />
        <Route path="/audits" element={<AuditsPage />} />
        <Route path="/audits/new" element={<NewAuditPage />} />
        <Route path="*" element={<Navigate to="/audits" replace />} />
      </Route>
    </Routes>
  );
}