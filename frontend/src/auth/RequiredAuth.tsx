import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Splash from "../components/Splash";
import { useAuth } from "./AuthContext";

/** Protège les pages : sans utilisateur connecté, redirige vers la page de connexion Keycloak. */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading, loggingOut, login } = useAuth();
  const location = useLocation();
  const redirecting = useRef(false);

  useEffect(() => {
    // Pendant une déconnexion, surtout ne pas relancer login() : la navigation
    // vers Keycloak est en cours et doit aboutir.
    if (!loading && !loggingOut && !user && !redirecting.current) {
      redirecting.current = true;
      void login(location.pathname);
    }
  }, [loading, loggingOut, user, login, location.pathname]);

  if (loggingOut) return <Splash message="Déconnexion en cours…" />;
  if (loading || !user) return <Splash message="Connexion en cours…" />;
  return <>{children}</>;
}
