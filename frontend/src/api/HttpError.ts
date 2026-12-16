export class HttpError extends Error {
  constructor(public readonly status: number) {
    super(`Erreur HTTP ${status}`);
    this.name = "HttpError";
  }
}

/** Message lisible pour l'utilisateur. */
export function describeError(e: unknown): string {
  if (e instanceof HttpError) {
    if (e.status === 400) return "Données invalides.";
    if (e.status === 401) return "Session expirée : reconnectez-vous.";
    if (e.status === 403) return "Action réservée aux administrateurs.";
    if (e.status === 404) return "Élément introuvable.";
    return `Erreur du serveur (${e.status}).`;
  }
  return "Impossible de joindre l'API Gateway.";
}