import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Logo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z" fill="rgba(255,255,255,.2)" stroke="#fff" strokeWidth="1.6" />
      <path d="m8.5 12 2.5 2.5 4.5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  if (!user) return null;

  const linkClass = ({ isActive }: { isActive: boolean }) => (isActive ? "active" : "");

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/audits" className="brand">
          <Logo />
          <span>Mini-RAMS</span>
        </NavLink>

        <nav className="nav-links" aria-label="Navigation principale">
          <NavLink to="/audits" end className={linkClass}>
            Audits
          </NavLink>
          <NavLink to="/audits/new" className={linkClass}>
            Nouvel audit
          </NavLink>
        </nav>

        <div className="user-box">
          <div className="avatar" aria-hidden="true">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="user-meta">
            <strong>{user.name}</strong>
            <span className={`role ${isAdmin ? "role-admin" : "role-user"}`}>{isAdmin ? "ADMIN" : "USER"}</span>
          </div>
          <button className="btn btn-light btn-sm" onClick={() => void logout()}>
            Déconnexion
          </button>
        </div>
      </div>
    </header>
  );
}