import { useCallback, useState } from "react";
import { notificationApi, type NotificationApi } from "../api/notificationApi";
import type { AppNotification } from "../types";
import { usePolling } from "./usePolling";

export function useNotifications(
  api: NotificationApi = notificationApi,
  intervalMs = 5000,
): { notifications: AppNotification[] } {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const refresh = useCallback(async () => {
    try {
      setNotifications(await api.list());
    } catch {
      /* l'erreur de connexion est déjà affichée par useAudits */
    }
  }, [api]);

  usePolling(refresh, intervalMs);
  return { notifications };
}
