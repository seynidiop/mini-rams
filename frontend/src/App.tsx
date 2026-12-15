import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import AuditsPage from "./pages/AuditsPage";
import NewAuditPage from "./pages/NewAuditPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/audits" replace />} />
        <Route path="/audits" element={<AuditsPage />} />
        <Route path="/audits/new" element={<NewAuditPage />} />
        <Route path="*" element={<Navigate to="/audits" replace />} />
      </Route>
    </Routes>
  );
}