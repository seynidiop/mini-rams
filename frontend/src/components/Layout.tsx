import { Outlet } from "react-router-dom";
import RequireAuth from "../auth/RequiredAuth";
import Navbar from "./NavBar";

/** Cadre commun des pages protégées : navbar + contenu. */
export default function Layout() {
  return (
    <RequireAuth>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
    </RequireAuth>
  );
}