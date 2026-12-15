import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) => (isActive ? "active" : "");

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/audits" className="brand">Mini-RAMS</NavLink>
        <nav className="nav-links">
          <NavLink to="/audits" end className={linkClass}>Audits</NavLink>
          <NavLink to="/audits/new" className={linkClass}>Nouvel audit</NavLink>
        </nav>
      </div>
    </header>
  );
}