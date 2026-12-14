import type { ChangeEvent } from "react";
import type { Audit, AuditStatus } from "../types";
import { STATUSES, formatDate } from "./constants";

interface Props {
  audits: Audit[];
  onStatusChange: (id: number, statut: AuditStatus) => Promise<void>;
}

export default function AuditList({ audits, onStatusChange }: Props) {
  return (
    <section className="card">
      <h2>Audits ({audits.length})</h2>
      {audits.length === 0 && <p className="muted">Aucun audit.</p>}
      <ul>
        {audits.map((a) => (
          <li key={a.id}>
            <div className="row">
              <strong>{a.titre}</strong>
              <span className={`badge ${a.statut}`}>{a.statut}</span>
            </div>
            {a.description && <p>{a.description}</p>}
            <div className="row">
              <small className="muted">{formatDate(a.createdAt)}</small>
              <select
                value={a.statut}
                onChange={(e: ChangeEvent<HTMLSelectElement>) => onStatusChange(a.id, e.target.value as AuditStatus)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
