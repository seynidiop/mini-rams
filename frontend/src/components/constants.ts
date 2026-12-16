import type { AuditStatus } from "../types";

export const STATUSES: readonly AuditStatus[] = ["OPEN", "IN_PROGRESS", "CLOSED"];

// Libellés affichés à l'écran pour chaque statut
export const STATUS_LABELS: Record<AuditStatus, string> = {
  OPEN: "Ouvert",
  IN_PROGRESS: "En cours",
  CLOSED: "Clôturé",
};

export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" });