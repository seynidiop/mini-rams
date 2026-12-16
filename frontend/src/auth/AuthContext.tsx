import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "oidc-client-ts";
import type { Role } from "../types";
import { AuthService, CALLBACK_PATH } from "./AuthService";

export interface CurrentUser {
  username: string;
  name: string;
  email: string;
  roles: Role[];
}

interface AuthContextValue {
  user: CurrentUser | null;
  loading: boolean;
  isAdmin: boolean;
  login: (returnTo?: string) => Promise<void>;
  logout: () => Promise<void>;
  /** Vrai entre le clic sur « Déconnexion » et la redirection effective vers Keycloak. */
  loggingOut: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/** Lit les infos affichées dans l'interface depuis l'ID token. La sécurité réelle est appliquée par le backend. */
function toCurrentUser(user: User | null): CurrentUser | null {
  if (!user) return null;
  const profile = user.profile as Record<string, unknown>;
  const realmAccess = profile.realm_access as { roles?: unknown[] } | undefined;
  const roles = (realmAccess?.roles ?? []).filter((r): r is Role => r === "ADMIN" || r === "USER");
  const username = String(profile.preferred_username ?? profile.sub);
  return {
    username,
    name: String(profile.name ?? username),
    email: String(profile.email ?? ""),
    roles,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = AuthService.getInstance();
  const navigate = useNavigate();
  const navigateRef = useRef(navigate); // navigate change à chaque navigation : on évite de relancer l'effet
  navigateRef.current = navigate;

  const [oidcUser, setOidcUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;

    const init = async () => {
      try {
        if (window.location.pathname === CALLBACK_PATH) {
          // Retour de Keycloak : échange du code (+ code_verifier PKCE) contre les jetons
          const { user, returnTo } = await auth.completeLogin();
          if (!active) return;
          setOidcUser(user);
          navigateRef.current(returnTo, { replace: true });
        } else {
          const stored = await auth.getUser();
          if (active) setOidcUser(stored && !stored.expired ? stored : null);
        }
      } catch {
        if (active) {
          setOidcUser(null);
          if (window.location.pathname === CALLBACK_PATH) navigateRef.current("/", { replace: true });
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void init();
    const unsubscribe = auth.onUserChange(setOidcUser);
    return () => {
      active = false;
      unsubscribe();
    };
  }, [auth]);

  const user = useMemo(() => toCurrentUser(oidcUser), [oidcUser]);
  const login = useCallback((returnTo?: string) => auth.login(returnTo), [auth]);
  const logout = useCallback(async () => {
    // signoutRedirect() efface l'utilisateur local avant de naviguer vers
    // Keycloak. Sans ce drapeau, RequireAuth verrait user === null et lancerait
    // login() en parallèle, ce qui annulerait la requête de déconnexion.
    setLoggingOut(true);
    await auth.logout();
  }, [auth]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      isAdmin: user?.roles.includes("ADMIN") ?? false,
      login,
      logout,
      loggingOut,
    }),
    [user, loading, login, logout, loggingOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth doit être utilisé dans <AuthProvider>");
  return ctx;
}
