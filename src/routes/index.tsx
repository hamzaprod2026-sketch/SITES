import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import hero from "@/assets/hero.jpg";
import { Chatbot } from "@/components/Chatbot";

const TITLE = "SITES — Outillage d'emboutissage & usinage mécanique | Tanger Free Zone";
const DESC =
  "SITES conçoit des outils d'emboutissage et usine des pièces mécaniques de série depuis 2010, à Tanger Free Zone. Demandez un devis.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Expertise", "#expertise"],
  ["Solutions", "#solutions"],
  ["À propos", "#apropos"],
  ["Contact", "#contact"],
];

const CONTACT_EMAIL = "contact@sites.ma"; // À confirmer

function Btn({ href, children, ghost }: { href: string; children: React.ReactNode; ghost?: boolean }) {
  return (
    <a
      href={href}
      className={
        ghost
          ? "inline-flex items-center gap-2 border border-foreground/30 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
          : "inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
      }
    >
      {children}
    </a>
  );
}

function Section({ id, label, title, children, className = "" }: { id?: string; label: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`border-t border-border px-5 py-24 md:px-10 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <p className="label-mono">{label}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

const steps = [
  ["01", "Analyse du besoin", "Étude du plan, du cahier des charges et des contraintes de la pièce."],
  ["02", "Conception", "Définition de la solution d'outillage ou de la gamme d'usinage."],
  ["03", "Réalisation", "Fabrication de l'outil ou usinage des pièces en atelier."],
  ["04", "Mise au point", "Essais, ajustements et validation avec le client."],
  ["05", "Livraison & suivi", "Mise à disposition et accompagnement de la production."],
];

function Index() {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim().slice(0, 100);
    const company = String(f.get("company") || "").trim().slice(0, 100);
    const email = String(f.get("email") || "").trim().slice(0, 255);
    const phone = String(f.get("phone") || "").trim().slice(0, 30);
    const msg = String(f.get("message") || "").trim().slice(0, 2000);
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
      setErr("Merci de renseigner nom, e-mail valide et description du projet.");
      return;
    }
    setErr("");
    const body = `Nom : ${name}\nSociété : ${company}\nE-mail : ${email}\nTéléphone : ${phone}\n\n${msg}\n\n(Plan / cahier des charges : à joindre à cet e-mail)`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Demande de devis — " + company)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const input = "w-full border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary";

  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-10">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="text-xl font-black tracking-tight">SITES</span>
            <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">TANGER FREE ZONE</span>
          </a>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="hover:text-foreground">{l}</a>
            ))}
          </nav>
          <a href="#contact" className="bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground sm:text-sm">Demander un devis</a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative flex min-h-[92vh] items-end overflow-hidden pt-16">
          <img src={hero} alt="Outil d'emboutissage sur presse en atelier" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
          <div className="tech-grid absolute inset-0 opacity-30" />
          <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 md:px-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="label-mono">Stamping & Injecting Tools Engineering & Services</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight md:text-7xl">
              Outillage industriel & usinage mécanique de précision
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              SITES réalise des outils d'emboutissage et usine des pièces mécaniques de série, depuis Tanger, au cœur de l'écosystème industriel marocain.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="#contact">Demander un devis →</Btn>
              <Btn href="#contact" ghost>Parler de votre projet</Btn>
            </div>
          </div>
        </section>

        {/* Réassurance */}
        <section className="border-t border-border bg-card">
          <div className="mx-auto grid max-w-6xl md:grid-cols-3">
            {[
              ["Depuis", "2010", "Création de l'entreprise"],
              ["Implantation", "Tanger Free Zone", "Maroc"],
              ["Métier", "Expertise industrielle", "Emboutissage & usinage"],
            ].map(([k, v, s]) => (
              <div key={k} className="border-b border-border p-8 md:border-b-0 md:border-r last:border-0">
                <p className="label-mono">{k}</p>
                <p className="mt-2 text-2xl font-bold">{v}</p>
                <p className="text-sm text-muted-foreground">{s}</p>
              </div>
            ))}
          </div>
        </section>

        <Section id="expertise" label="// Expertise" title="Deux métiers complémentaires au service de votre production">
          <div className="grid gap-px bg-border md:grid-cols-2">
            {[
              ["A", "Outillage d'emboutissage", "Réalisation d'outils d'emboutissage destinés à la mise en forme de pièces métalliques en série."],
              ["B", "Usinage mécanique", "Usinage de pièces mécaniques de série selon vos plans et spécifications."],
            ].map(([n, t, d]) => (
              <div key={t} className="group bg-background p-10 transition hover:bg-card">
                <span className="font-mono text-sm text-primary">PILIER_{n}</span>
                <h3 className="mt-6 text-2xl font-bold">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
                <a href="#contact" className="mt-8 inline-block text-sm font-semibold text-primary">Parler de votre projet →</a>
              </div>
            ))}
          </div>
        </Section>

        <Section id="solutions" label="// Notre savoir-faire" title="Un parcours projet structuré" className="tech-grid">
          <ol className="grid gap-4 md:grid-cols-5">
            {steps.map(([n, t, d]) => (
              <li key={n} className="border border-border bg-background p-6">
                <span className="font-mono text-3xl font-bold text-steel">{n}</span>
                <h3 className="mt-4 font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-mono text-xs text-muted-foreground">* Processus indicatif — à confirmer par SITES.</p>
        </Section>

        <Section label="// Applications" title="Secteurs servis">
          <div className="border border-dashed border-border p-10 text-muted-foreground">
            <p>SITES intervient pour des industriels, donneurs d'ordre et bureaux d'études ayant des besoins en outillage d'emboutissage et en pièces usinées de série.</p>
            <p className="mt-3 font-mono text-xs text-primary">Liste des secteurs : à confirmer.</p>
          </div>
        </Section>

        <Section label="// Atelier" title="Galerie industrielle">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {["Atelier", "Machines", "Outillages", "Pièces"].map((t) => (
              <div key={t} className="tech-grid flex aspect-square flex-col justify-end border border-border bg-card p-4">
                <p className="font-semibold">{t}</p>
                <p className="font-mono text-[10px] text-muted-foreground">PHOTO RÉELLE À FOURNIR</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="apropos" label="// À propos" title="Un partenaire industriel implanté à Tanger">
          <div className="grid gap-10 md:grid-cols-2">
            <p className="text-lg text-muted-foreground">
              Créée en 2010, SITES — Stamping & Injecting Tools Engineering & Services — est implantée à Tanger Free Zone. L'entreprise est orientée vers la réalisation d'outils d'emboutissage et l'usinage de pièces mécaniques de série pour l'industrie.
            </p>
            <div className="border-l-2 border-primary pl-6">
              <p className="label-mono">Direction</p>
              <p className="mt-2 text-xl font-bold">Rachid Machou</p>
              <p className="text-muted-foreground">Dirigeant de SITES, président de l'AMICA depuis 2024.</p>
            </div>
          </div>
        </Section>

        <section className="border-t border-border bg-primary px-5 py-20 text-primary-foreground md:px-10">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <h2 className="max-w-2xl text-3xl font-black tracking-tight md:text-4xl">Vous avez un projet d'outillage ou d'usinage ?</h2>
            <a href="#contact" className="bg-background px-6 py-3 text-sm font-semibold text-foreground">Demander un devis →</a>
          </div>
        </section>

        <Section id="contact" label="// Contact" title="Parlons de votre projet">
          <div className="grid gap-12 md:grid-cols-[1fr_1.5fr]">
            <dl className="space-y-6">
              <div><dt className="label-mono">Localisation</dt><dd className="mt-1">Tanger Free Zone, Tanger, Maroc</dd></div>
              <div><dt className="label-mono">Téléphone</dt><dd className="mt-1 text-muted-foreground">À confirmer</dd></div>
              <div><dt className="label-mono">E-mail</dt><dd className="mt-1 text-muted-foreground">À confirmer</dd></div>
            </dl>
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
              <input name="name" placeholder="Nom *" maxLength={100} className={input} />
              <input name="company" placeholder="Société" maxLength={100} className={input} />
              <input name="email" type="email" placeholder="E-mail *" maxLength={255} className={input} />
              <input name="phone" placeholder="Téléphone" maxLength={30} className={input} />
              <textarea name="message" placeholder="Décrivez votre projet (pièce, matière, quantités…) *" rows={5} maxLength={2000} className={`${input} sm:col-span-2`} />
              <p className="text-xs text-muted-foreground sm:col-span-2">Plan ou cahier des charges : vous pourrez le joindre à l'e-mail qui s'ouvrira.</p>
              {err && <p className="text-sm text-primary sm:col-span-2">{err}</p>}
              {sent && <p className="text-sm text-steel sm:col-span-2">Votre messagerie s'est ouverte avec la demande pré-remplie.</p>}
              <button className="bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground sm:col-span-2 sm:justify-self-start">Envoyer la demande de devis</button>
            </form>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border px-5 py-8 font-mono text-xs text-muted-foreground md:px-10">
        <div className="mx-auto flex max-w-6xl justify-between">
          <span>© {new Date().getFullYear()} SITES</span>
          <span>Tanger Free Zone — Maroc</span>
        </div>
      </footer>
      <Chatbot />
    </div>
  );
}
