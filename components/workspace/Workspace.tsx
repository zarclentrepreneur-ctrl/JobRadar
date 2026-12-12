"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import "./workspace.css";

type Job = {
  id: number;
  title: string;
  company: string;
  city: string;
  contract: string;
  mode: string;
  mission: string;
  min: number | null;
  max: number | null;
  skills: string[];
  letter: string;
};
type View = "all" | "saved";

const number = new Intl.NumberFormat("fr-FR");
const salary = (job: Job) =>
  job.min === null || job.max === null
    ? "Salaire non communiqué"
    : `${number.format(job.min)} – ${number.format(job.max)} FCFA / mois`;
const normalized = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

function Badge({ children }: { children: ReactNode }) {
  return <span className="jr-badge">{children}</span>;
}

function OfferCard({
  job,
  current,
  saved,
  select,
  toggle,
}: {
  job: Job;
  current: boolean;
  saved: boolean;
  select: () => void;
  toggle: () => void;
}) {
  return (
    <article className="jr-card" data-selected={current}>
      <button
        type="button"
        className="jr-card-select"
        onClick={select}
        aria-pressed={current}
      >
        <span className="jr-avatar" aria-hidden="true">
          {job.letter}
        </span>
        <span>
          <strong>{job.title}</strong>
          <small>
            {job.company} · {job.city}
          </small>
          <small>{salary(job)}</small>
        </span>
      </button>
      <button
        type="button"
        className="jr-bookmark"
        aria-label={`Favori : ${job.title}`}
        aria-pressed={saved}
        onClick={toggle}
      >
        {saved ? "♥" : "♡"}
      </button>
    </article>
  );
}

export default function Workspace({ jobs }: { jobs: Job[] }) {
  const [view, setView] = useState<View>("all");
  const [query, setQuery] = useState("");
  const [contract, setContract] = useState("");
  const [selected, setSelected] = useState<number>();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const visible = jobs.filter(
    (job) =>
      (view === "all" || saved.includes(job.id)) &&
      (!contract || job.contract === contract) &&
      normalized(`${job.title} ${job.company} ${job.city}`).includes(
        normalized(query.trim()),
      ),
  );
  const active = visible.find((job) => job.id === selected) ?? visible[0];

  function changeView(next: View) {
    setView(next);
    setMobileOpen(false);
  }

  return (
    <div className="jr-shell">
      <a className="jr-skip" href="#jr-content">
        Aller aux offres
      </a>
      <aside className="jr-sidebar">
        <a className="jr-brand" href="/atelier">
          <span aria-hidden="true">◉</span> Job<span>Radar</span>
        </a>
        <nav className="jr-nav" aria-label="Navigation principale">
          <button
            onClick={() => changeView("all")}
            aria-current={view === "all" ? "page" : undefined}
          >
            Offres
          </button>
          <button
            onClick={() => changeView("saved")}
            aria-current={view === "saved" ? "page" : undefined}
          >
            Favoris <Badge>{saved.length}</Badge>
          </button>
          <a href="/demo/index.html#espace">Tableau de bord</a>
          <a href="/demo/index.html#candidatures">Candidatures</a>
          <a href="/demo/index.html#cv">Mon CV</a>
        </nav>
      </aside>
      <main
        className="jr-main"
        id="jr-content"
        data-mobile-detail={mobileOpen && Boolean(active)}
      >
        <header className="jr-heading">
          <div>
            <p>Côte d’Ivoire</p>
            <h1>{view === "all" ? "Offres d’emploi" : "Mes favoris"}</h1>
          </div>
          <Badge>Données de démonstration</Badge>
        </header>
        <div className="jr-columns">
          <section className="jr-list" aria-label="Résultats">
            <div className="jr-search">
              <label>
                Rechercher
                <input
                  placeholder="Poste, entreprise ou ville"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <label>
                Contrat
                <select
                  value={contract}
                  onChange={(event) => setContract(event.target.value)}
                >
                  <option value="">Tous les contrats</option>
                  {Array.from(new Set(jobs.map((job) => job.contract))).map(
                    (item) => (
                      <option key={item}>{item}</option>
                    ),
                  )}
                </select>
              </label>
            </div>
            <p className="jr-count" role="status">
              {visible.length} {visible.length === 1 ? "offre" : "offres"}
            </p>
            {visible.map((job) => (
              <OfferCard
                key={job.id}
                job={job}
                current={job.id === active?.id}
                saved={saved.includes(job.id)}
                select={() => {
                  setSelected(job.id);
                  setMobileOpen(true);
                }}
                toggle={() =>
                  setSaved((previous) =>
                    previous.includes(job.id)
                      ? previous.filter((id) => id !== job.id)
                      : [...previous, job.id],
                  )
                }
              />
            ))}
            {!visible.length && (
              <p className="jr-empty">Aucune offre correspondante.</p>
            )}
          </section>
          {active && (
            <section
              className="jr-detail"
              aria-label="Fiche d’offre"
              key={active.id}
            >
              <button
                type="button"
                className="jr-return"
                onClick={() => setMobileOpen(false)}
              >
                ← Retour aux résultats
              </button>
              <span className="jr-avatar" aria-hidden="true">
                {active.letter}
              </span>
              <h2>{active.title}</h2>
              <p>
                {active.company} · {active.city}
              </p>
              <div className="jr-tags">
                <Badge>{active.contract}</Badge>
                <Badge>{active.mode}</Badge>
                <Badge>{salary(active)}</Badge>
              </div>
              <a
                className="jr-primary"
                href={`/demo/index.html#candidature/${active.id}`}
              >
                Préparer ma candidature →
              </a>
              <div className="jr-mission">
                <h3>Missions</h3>
                <p>{active.mission}</p>
                <h3>Compétences recherchées</h3>
                <div className="jr-tags">
                  {active.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
