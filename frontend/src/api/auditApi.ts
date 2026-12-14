import type { Audit, AuditStatus, CreateAuditRequest } from "../types";
import { HttpClient } from "./HttpClient";

export interface AuditApi {
  list(): Promise<Audit[]>;
  create(audit: CreateAuditRequest): Promise<Audit>;
  updateStatus(id: number, statut: AuditStatus): Promise<Audit>;
}

export const createAuditApi = (http: HttpClient = HttpClient.getInstance()): AuditApi => ({
  list: () => http.get<Audit[]>("/api/audits"),
  create: (audit) => http.post<Audit>("/api/audits", audit),
  updateStatus: (id, statut) => http.patch<Audit>(`/api/audits/${id}/status`, { statut }),
});

export const auditApi: AuditApi = createAuditApi();
