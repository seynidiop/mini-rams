import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import Splash from "../components/Splash";

/**
 * Page publique vers laquelle Keycloak redirige après le logout.
 * Sans utilisateur, elle relance la connexion : le navigateur arrive donc
 * sur la mire de connexion Keycloak. Si l'utilisateur est déjà connecté,
 * elle le renvoie simplement vers les audits.
 */
export default function LoginPage() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const redirecting = useRef(false);

  useEffect(() => {
    if (loading) return;
    if (user) {
      navigate("/audits", { replace: true });
      return;
    }
    if (redirecting.current) return;
    redirecting.current = true;
    void login();
  }, [user, loading, login, navigate]);

  return <Splash message="Redirection vers la page de connexion…" />;
}
