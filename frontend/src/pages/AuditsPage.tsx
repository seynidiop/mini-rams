import { Link, useLocation } from "react-router-dom";
import AuditList from "../components/AuditList";
import NotificationList from "../components/NotificationList";
import { useAudits } from "../hooks/useAudits";
import { useNotifications } from "../hooks/useNotifications";

export default function AuditsPage() {
  const { audits, error, changeStatus } = useAudits();
  const { notifications } = useNotifications();
  const created = (useLocation().state as { created?: string } | null)?.created;

  return (
    <>
      <div className="row">
        <h1>Audits</h1>
        <Link to="/audits/new">+ Nouvel audit</Link>
      </div>

      {created && <p className="success">Audit « {created} » créé avec succès.</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        <AuditList audits={audits} onStatusChange={changeStatus} />
        <NotificationList notifications={notifications} />
      </div>
    </>
  );
}