import AuditForm from "./components/AuditForm";
import AuditList from "./components/AuditList";
import NotificationList from "./components/NotificationList";
import { useAudits } from "./hooks/useAudits";
import { useNotifications } from "./hooks/useNotifications";

// App ne fait que composer : données (hooks) + affichage (composants).
export default function App() {
  const { audits, error, create, changeStatus } = useAudits();
  const { notifications } = useNotifications();

  return (
    <main className="container">
      <h1>Mini-RAMS</h1>
      {error && <p className="error">{error}</p>}
      <AuditForm onCreate={create} />
      <div className="grid">
        <AuditList audits={audits} onStatusChange={changeStatus} />
        <NotificationList notifications={notifications} />
      </div>
    </main>
  );
}
