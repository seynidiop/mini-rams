import type { ChangeEvent } from "react";
import type { Audit, AuditStatus } from "../types";
import StatusBadge from "./StatusBadge";
import { STATUSES, STATUS_LABELS, formatDate } from "./constants";

interface Props {
  audits: Audit[];
  isAdmin: boolean;
  onStatusChange: (id: number, statut: AuditStatus) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export default function AuditList({ audits, isAdmin, onStatusChange, onDelete }: Props) {
  if (audits.length === 0) {
    return (
      <div className="empty">
        <span className="empty-icon">📋</span>
        <p>Aucun audit pour le moment.</p>
      </div>
    );
  }

  return (
    <ul className="audit-list">
      {audits.map((a) => (
        <li key={a.id} className="audit-item">
          <div className="audit-main">
            <div className="audit-head">
              <h3>{a.titre}</h3>
              <StatusBadge statut={a.statut} />
            </div>
            {a.description && <p className="audit-desc">{a.description}</p>}
            <small className="muted">
              #{a.id} · créé le {formatDate(a.createdAt)}
            </small>
          </div>

          <div className="audit-actions">
            <select
              aria-label={`Statut de l'audit ${a.titre}`}
              value={a.statut}
              onChange={(e: ChangeEvent<HTMLSelectElement>) => void onStatusChange(a.id, e.target.value as AuditStatus)}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s} disabled={s === "CLOSED" && !isAdmin}>
                  {STATUS_LABELS[s]}
                  {s === "CLOSED" && !isAdmin ? " (admin)" : ""}
                </option>
              ))}
            </select>
            {isAdmin && (
              <button
                className="btn btn-danger btn-sm"
                onClick={() => {
                  if (window.confirm(`Supprimer l'audit « ${a.titre} » ?`)) void onDelete(a.id);
                }}
              >
                Supprimer
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}