import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Splash from "../components/Splash";
import { useAuth } from "./AuthContext";

/** Protège les pages : sans utilisateur connecté, redirige vers la page de connexion Keycloak. */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading, login } = useAuth();
  const location = useLocation();
  const redirecting = useRef(false);

  useEffect(() => {
    if (!loading && !user && !redirecting.current) {
      redirecting.current = true;
      void login(location.pathname);
    }
  }, [loading, user, login, location.pathname]);

  if (loading || !user) return <Splash message="Connexion en cours…" />;
  return <>{children}</>;
}