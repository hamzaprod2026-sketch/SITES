import { useState } from "react";

const options = [
  ["Demander un devis", "#contact", "Remplissez le formulaire de contact en décrivant votre pièce et vos quantités."],
  ["Parler d'un projet", "#contact", "Décrivez votre projet d'outillage ou d'usinage, nous revenons vers vous."],
  ["Découvrir l'expertise", "#expertise", "Outillage d'emboutissage et usinage mécanique de série."],
  ["Nous contacter", "#contact", "SITES est implantée à Tanger Free Zone, Maroc."],
] as const;

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-72 border border-border bg-card p-4 shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          <p className="label-mono">Assistant SITES</p>
          <p className="mt-2 text-sm">Bonjour, comment pouvons-nous vous orienter ?</p>
          {reply && <p className="mt-3 border-l-2 border-primary pl-3 text-sm text-muted-foreground">{reply}</p>}
          <div className="mt-4 grid gap-2">
            {options.map(([l, h, r]) => (
              <a key={l} href={h} onClick={() => setReply(r)} className="border border-border px-3 py-2 text-sm hover:border-primary hover:text-primary">
                {l}
              </a>
            ))}
          </div>
        </div>
      )}
      <button
        aria-label={open ? "Fermer l'assistant" : "Ouvrir l'assistant"}
        onClick={() => setOpen(!open)}
        className="ml-auto flex h-14 w-14 items-center justify-center bg-primary text-xl font-bold text-primary-foreground shadow-lg"
      >
        {open ? "×" : "?"}
      </button>
    </div>
  );
}
