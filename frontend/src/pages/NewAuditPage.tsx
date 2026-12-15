import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auditApi } from "../api/auditApi";
import AuditForm from "../components/AuditForm";
import type { CreateAuditRequest } from "../types";

export default function NewAuditPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleCreate = async (audit: CreateAuditRequest) => {
    try {
      await auditApi.create(audit);
      navigate("/audits", { state: { created: audit.titre } }); 
    } catch {
      setError("Impossible de créer l'audit.");
    }
  };

  return (
    <>
      <h1>Nouvel audit</h1>
      {error && <p className="error">{error}</p>}
      <AuditForm onCreate={handleCreate} />
    </>
  );
}