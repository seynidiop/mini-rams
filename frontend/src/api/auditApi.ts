import type { Audit, AuditStatus, CreateAuditRequest } from "../types";
import { HttpClient } from "./HttpClient";

export interface AuditApi {
  list(): Promise<Audit[]>;
  create(audit: CreateAuditRequest): Promise<Audit>;
  updateStatus(id: number, statut: AuditStatus): Promise<Audit>;
  remove(id: number): Promise<void>;
}

export const createAuditApi = (http: HttpClient = HttpClient.getInstance()): AuditApi => ({
  list: () => http.get<Audit[]>("/api/audits"),
  create: (audit) => http.post<Audit>("/api/audits", audit),
  updateStatus: (id, statut) => http.patch<Audit>(`/api/audits/${id}/status`, { statut }),
  remove: (id) => http.delete<void>(`/api/audits/${id}`),
});

export const auditApi: AuditApi = createAuditApi();