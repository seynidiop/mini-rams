const env = import.meta.env;

/** Configuration publique : aucune clé secrète n'est (ni ne doit être) présente dans le frontend. */
export const config = {
  apiUrl: env.VITE_API_URL ?? "http://localhost:8080",
  keycloakUrl: env.VITE_KEYCLOAK_URL ?? "http://localhost:8180",
  realm: env.VITE_KEYCLOAK_REALM ?? "mini-rams",
  clientId: env.VITE_KEYCLOAK_CLIENT_ID ?? "mini-rams-frontend",
} as const;