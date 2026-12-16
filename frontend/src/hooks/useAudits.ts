import { useCallback, useState } from "react";
import { auditApi, type AuditApi } from "../api/auditApi";
import { describeError } from "../api/HttpError";
import type { Audit, AuditStatus } from "../types";
import { usePolling } from "./usePolling";

interface UseAudits {
  audits: Audit[];
  error: string;
  changeStatus: (id: number, statut: AuditStatus) => Promise<void>;
  remove: (id: number) => Promise<void>;
}

/** Liste des audits (rafraîchie automatiquement) + actions sur un audit. */
export function useAudits(api: AuditApi = auditApi, intervalMs = 5000): UseAudits {
  const [audits, setAudits] = useState<Audit[]>([]);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      setAudits(await api.list());
      setError("");
    } catch (e) {
      setError(describeError(e));
    }
  }, [api]);

  usePolling(refresh, intervalMs);

  const run = async (action: () => Promise<unknown>): Promise<void> => {
    try {
      await action();
      await refresh();
    } catch (e) {
      setError(describeError(e));
    }
  };

  return {
    audits,
    error,
    changeStatus: (id, statut) => run(() => api.updateStatus(id, statut)),
    remove: (id) => run(() => api.remove(id)),
  };
}