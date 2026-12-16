export type AuditStatus = "OPEN" | "IN_PROGRESS" | "CLOSED";

export interface Audit {
  id: number;
  titre: string;
  description: string | null;
  statut: AuditStatus;
  createdAt: string;
}

export interface CreateAuditRequest {
  titre: string;
  description: string;
}

export interface AppNotification {
  id: number;
  message: string;
  auditId: number | null;
  createdAt: string;
}

export type Role = "ADMIN" | "USER";
