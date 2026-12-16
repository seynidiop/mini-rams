import type { AuditStatus } from "../types";
import { STATUS_LABELS } from "./constants";

export default function StatusBadge({ statut }: { statut: AuditStatus }) {
  return <span className={`badge badge-${statut}`}>{STATUS_LABELS[statut]}</span>;
}