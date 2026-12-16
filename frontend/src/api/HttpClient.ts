import { config } from "../config";
import { HttpError } from "./HttpError";

export type TokenProvider = () => Promise<string | null>;


export class HttpClient {
  private static instance: HttpClient | null = null;
  private tokenProvider: TokenProvider = async () => null;

  private constructor(private readonly baseUrl: string) {}

  static getInstance(): HttpClient {
    if (HttpClient.instance === null) {
      HttpClient.instance = new HttpClient(config.apiUrl);
    }
    return HttpClient.instance;
  }

  /** Injection du fournisseur de jeton : le client HTTP ne connaît pas Keycloak. */
  setTokenProvider(provider: TokenProvider): void {
    this.tokenProvider = provider;
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const token = await this.tokenProvider();
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`${this.baseUrl}${path}`, { ...init, headers });
    if (!res.ok) throw new HttpError(res.status);
    if (res.status === 204) return undefined as T; // DELETE : pas de corps
    return (await res.json()) as T;
  }

  get<T>(path: string): Promise<T> {
    return this.request<T>(path);
  }

  post<T>(path: string, body: unknown): Promise<T> {
    return this.request<T>(path, { method: "POST", body: JSON.stringify(body) });
  }

  patch<T>(path: string, body: unknown): Promise<T> {
    return this.request<T>(path, { method: "PATCH", body: JSON.stringify(body) });
  }

  delete<T>(path: string): Promise<T> {
    return this.request<T>(path, { method: "DELETE" });
  }
}