import type { AuditStatus } from "../types";

export const STATUSES: readonly AuditStatus[] = ["OPEN", "IN_PROGRESS", "CLOSED"];
export const formatDate = (iso: string): string => new Date(iso).toLocaleString("fr-FR");
