import { useState, type FormEvent } from "react";
import type { CreateAuditRequest } from "../types";

interface Props {
  onCreate: (audit: CreateAuditRequest) => Promise<void>;
}

export default function AuditForm({ onCreate }: Props) {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!titre.trim()) return;
    await onCreate({ titre: titre.trim(), description });
    setTitre("");
    setDescription("");
  };

  return (
    <section className="card">
      <h2>Nouvel audit</h2>
      <form onSubmit={submit}>
        <input placeholder="Titre" value={titre} onChange={(e) => setTitre(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button type="submit">Créer l'audit</button>
      </form>
    </section>
  );
}
