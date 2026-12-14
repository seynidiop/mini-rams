import type { AppNotification } from "../types";
import { HttpClient } from "./HttpClient";


export interface NotificationApi {
  list(): Promise<AppNotification[]>;
}

export const createNotificationApi = (http: HttpClient = HttpClient.getInstance()): NotificationApi => ({
  list: () => http.get<AppNotification[]>("/api/notifications"),
});

export const notificationApi: NotificationApi = createNotificationApi();
