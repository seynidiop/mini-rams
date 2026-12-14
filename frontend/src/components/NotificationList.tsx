import type { AppNotification } from "../types";
import { formatDate } from "./constants";

interface Props {
  notifications: AppNotification[];
}

export default function NotificationList({ notifications }: Props) {
  return (
    <section className="card">
      <h2>Notifications ({notifications.length})</h2>
      {notifications.length === 0 && <p className="muted">Aucune notification.</p>}
      <ul>
        {notifications.map((n) => (
          <li key={n.id}>
            <p>{n.message}</p>
            <small className="muted">{formatDate(n.createdAt)}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
