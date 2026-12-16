import { useAuth } from "../auth/AuthContext";

/** Page publique affichée après la déconnexion. */
export default function LoggedOutPage() {
  const { login } = useAuth();

  return (
    <div className="logged-out">
      <div className="card">
        <span className="empty-icon">👋</span>
        <h1>Vous êtes déconnecté</h1>
        <p className="muted">Votre session a bien été fermée.</p>
        <button className="btn btn-primary" onClick={() => void login()}>
          Se reconnecter
        </button>
      </div>
    </div>
  );
}