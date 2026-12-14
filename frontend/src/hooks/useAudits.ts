import { useCallback, useState } from "react";
import { auditApi, type AuditApi } from "../api/auditApi";
import type { Audit, AuditStatus, CreateAuditRequest } from "../types";
import { usePolling } from "./usePolling";

interface UseAudits {
  audits: Audit[];
  error: string;
  create: (audit: CreateAuditRequest) => Promise<void>;
  changeStatus: (id: number, statut: AuditStatus) => Promise<void>;
}

export function useAudits(api: AuditApi = auditApi, intervalMs = 5000): UseAudits {
  const [audits, setAudits] = useState<Audit[]>([]);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      setAudits(await api.list());
      setError("");
    } catch {
      setError("Impossible de joindre l'API Gateway.");
    }
  }, [api]);

  usePolling(refresh, intervalMs);

  const run = async (action: () => Promise<unknown>): Promise<void> => {
    try {
      await action();
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
    }
  };

  return {
    audits,
    error,
    create: (audit) => run(() => api.create(audit)),
    changeStatus: (id, statut) => run(() => api.updateStatus(id, statut)),
  };
}
