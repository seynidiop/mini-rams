import { UserManager, WebStorageStateStore, type User } from "oidc-client-ts";
import { config } from "../config";

export const CALLBACK_PATH = "/callback";
export const LOGIN_PATH = "/login";
export const LOGGED_OUT_PATH = "/logged-out";
const DEFAULT_RETURN_TO = "/audits";

interface LoginState {
  returnTo?: string;
}


export class AuthService {
  private static instance: AuthService | null = null;

  private readonly manager: UserManager;
  private callbackPromise: Promise<{ user: User; returnTo: string }> | null = null;

  private constructor() {
    this.manager = new UserManager({
      authority: `${config.keycloakUrl}/realms/${config.realm}`,
      client_id: config.clientId,
      redirect_uri: `${window.location.origin}${CALLBACK_PATH}`,
      // Après le logout Keycloak, on revient sur /login qui relance la connexion
      // et affiche donc la mire de connexion Keycloak.
      post_logout_redirect_uri: `${window.location.origin}${LOGIN_PATH}`,
      response_type: "code",
      scope: "openid profile email",
      automaticSilentRenew: true, 
      userStore: new WebStorageStateStore({ store: window.sessionStorage }),
    });
    // Si le renouvellement échoue, on oublie l'utilisateur : l'application redemandera la connexion.
    this.manager.events.addSilentRenewError(() => {
      void this.manager.removeUser();
    });
  }

  static getInstance(): AuthService {
    if (AuthService.instance === null) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  /** Redirige vers la page de connexion Keycloak. */
  login(returnTo: string = DEFAULT_RETURN_TO): Promise<void> {
    const state: LoginState = { returnTo };
    return this.manager.signinRedirect({ state });
  }

  /**
   * Traite le retour de Keycloak (?code=...&state=...) et échange le code contre les jetons.
   * Mémorisé : un code ne peut être utilisé qu'une fois (React StrictMode exécute les effets deux fois en dev).
   */
  completeLogin(): Promise<{ user: User; returnTo: string }> {
    this.callbackPromise ??= this.manager.signinRedirectCallback().then((user) => ({
      user,
      returnTo: (user.state as LoginState | undefined)?.returnTo ?? DEFAULT_RETURN_TO,
    }));
    return this.callbackPromise;
  }

  getUser(): Promise<User | null> {
    return this.manager.getUser();
  }

  async getAccessToken(): Promise<string | null> {
    const user = await this.manager.getUser();
    return user && !user.expired ? user.access_token : null;
  }

  /** Ferme la session Keycloak puis revient sur /login (mire de connexion Keycloak). */
  async logout(): Promise<void> {
    try {
      // oidc-client-ts efface la session locale (sessionStorage) puis redirige
      // vers le endpoint end-session de Keycloak avec l'id_token_hint.
      await this.manager.signoutRedirect();
    } catch (error) {
      // La session locale a déjà été effacée. En cas d'échec (Keycloak
      // injoignable, découverte OIDC en erreur...), on affiche la page de
      // déconnexion pour ne pas relancer immédiatement une connexion.
      console.error("Échec de la déconnexion Keycloak", error);
      window.location.replace(LOGGED_OUT_PATH);
    }
  }

  /** Notifie les changements d'utilisateur (connexion, renouvellement, déconnexion). Retourne la fonction de désabonnement. */
  onUserChange(callback: (user: User | null) => void): () => void {
    const loaded = (user: User) => callback(user);
    const unloaded = () => callback(null);
    this.manager.events.addUserLoaded(loaded);
    this.manager.events.addUserUnloaded(unloaded);
    return () => {
      this.manager.events.removeUserLoaded(loaded);
      this.manager.events.removeUserUnloaded(unloaded);
    };
  }
}
