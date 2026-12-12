"use client";

import { useState } from "react";
import Link from "next/link";
import "./services.css";

const services = [
  {
    id: "cv",
    index: "01",
    label: "Ton CV, valorisé",
    eyebrow: "UN PROFIL QUI SE DÉMARQUE",
    title: "Fais parler ton parcours.",
    description:
      "Présente clairement tes expériences, tes compétences et tes projets. JobRadar t'aide à préparer un CV professionnel qui raconte ce que tu sais faire, sans inventer ton histoire.",
    points: [
      "Mise en valeur de tes compétences",
      "Présentation claire et structurée",
      "Un document adapté à tes candidatures",
    ],
    marker: "CV",
    icon: "✳",
    accent: "cv",
  },
  {
    id: "offres",
    index: "02",
    label: "Des offres pertinentes",
    eyebrow: "L'ESSENTIEL AU BON ENDROIT",
    title: "Repère les bonnes opportunités.",
    description:
      "Explore les postes, affine ta recherche par ville et contrat, puis garde les annonces intéressantes à portée de main. Un parcours pensé pour chercher plus simplement.",
    points: [
      "Recherche par poste ou entreprise",
      "Filtres pratiques",
      "Favoris pour retrouver tes offres",
    ],
    marker: "JOB",
    icon: "◎",
    accent: "offres",
  },
  {
    id: "candidature",
    index: "03",
    label: "Des candidatures préparées",
    eyebrow: "POSTULE AVEC PLUS DE CLARTÉ",
    title: "Prépare chaque candidature.",
    description:
      "Organise tes démarches et prends le temps de présenter ta motivation. Retrouve au même endroit les opportunités que tu veux suivre et les étapes à venir.",
    points: [
      "Préparation de la candidature",
      "Suivi de tes démarches",
      "Une recherche mieux organisée",
    ],
    marker: "GO",
    icon: "↗",
    accent: "candidature",
  },
] as const;

export default function ServicesPage() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <div className="svc">
      <a className="svc-skip" href="#services-contenu">
        Aller au contenu
      </a>
      <header className="svc-header">
        <div className="svc-container svc-header-inner">
          <Link
            className="svc-logo"
            href="/"
            aria-label="JobRadar, retour à l'accueil"
          >
            <span className="svc-logo-icon" aria-hidden="true">
              <i />
              <i />
              <b />
            </span>
            <span>
              Job<strong>Radar</strong>
            </span>
          </Link>
          <nav aria-label="Navigation principale">
            <Link href="/">Accueil</Link>
            <a className="svc-nav-current" href="/services" aria-current="page">
              Services
            </a>
            <a href="/atelier">Offres</a>
          </nav>
          <a className="svc-header-button" href="/atelier">
            Explorer les offres <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="services-contenu">
        <section className="svc-hero svc-container" aria-labelledby="svc-title">
          <div className="svc-kicker">
            <span className="svc-kicker-dot" /> L&apos;ACCOMPAGNEMENT JOBRADAR
          </div>
          <div className="svc-hero-grid">
            <div>
              <h1 id="svc-title">
                Ta carrière mérite <em>plus qu&apos;une recherche.</em>
              </h1>
              <p>
                Du premier CV à la prochaine opportunité, avance avec des outils
                simples, pensés pour les candidats en Côte d&apos;Ivoire.
              </p>
              <a className="svc-main-button" href="#explorer-services">
                Découvrir les services <span aria-hidden="true">↘</span>
              </a>
            </div>
            <div
              className="svc-hero-art"
              aria-label="Illustration abstraite représentant une carrière en progression"
              role="img"
            >
              <div className="svc-orbit svc-orbit-one" />
              <div className="svc-orbit svc-orbit-two" />
              <div className="svc-hero-card">
                <div className="svc-hero-card-top">
                  <span className="svc-mini-radar">◉</span>
                  <span>TON PROCHAIN CHAPITRE</span>
                  <span>↗</span>
                </div>
                <div className="svc-hero-card-score">
                  Prêt pour <strong>la suite.</strong>
                </div>
                <div className="svc-progress">
                  <span />
                </div>
                <div className="svc-hero-card-bottom">
                  <span>CV</span>
                  <span>OPPORTUNITÉS</span>
                  <span>CANDIDATURES</span>
                </div>
              </div>
              <span className="svc-spark svc-spark-a">✳</span>
              <span className="svc-spark svc-spark-b">✦</span>
            </div>
          </div>
          <div className="svc-hero-bottom">
            <span>01 / 03 — UNE EXPÉRIENCE À TON RYTHME</span>
            <span>
              FAIT POUR AVANCER, PAS COMPLIQUER{" "}
              <span aria-hidden="true">↓</span>
            </span>
          </div>
        </section>

        <section
          className="svc-showcase"
          id="explorer-services"
          aria-labelledby="svc-section-title"
        >
          <div className="svc-container">
            <div className="svc-section-heading">
              <div>
                <span className="svc-section-eyebrow">
                  CE QU&apos;ON T&apos;APPORTE
                </span>
                <h2 id="svc-section-title">
                  Trois façons <em>d&apos;avancer.</em>
                </h2>
              </div>
              <p>
                Un espace plus fluide pour mettre ton profil en valeur, repérer
                des opportunités et préparer tes prochaines étapes.
              </p>
            </div>
            <div className="svc-board">
              <div
                className="svc-board-tabs"
                role="tablist"
                aria-label="Explorer les services"
              >
                {services.map((service, index) => (
                  <button
                    key={service.id}
                    type="button"
                    className={
                      "svc-service-tab" + (index === active ? " is-active" : "")
                    }
                    role="tab"
                    id={"svc-tab-" + service.id}
                    aria-controls="svc-active-panel"
                    aria-selected={index === active}
                    onClick={() => setActive(index)}
                  >
                    <span className="svc-tab-number">{service.index}</span>
                    <span className="svc-tab-name">{service.label}</span>
                    <span className="svc-tab-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                ))}
                <div className="svc-tab-caption">
                  <span className="svc-kicker-dot" /> Choisis un service pour le
                  découvrir
                </div>
              </div>

              <div
                className={"svc-active-panel svc-tone-" + current.accent}
                role="tabpanel"
                id="svc-active-panel"
                aria-labelledby={"svc-tab-" + current.id}
                tabIndex={0}
                key={current.id}
              >
                <div className="svc-panel-content">
                  <div className="svc-panel-eyebrow">
                    <span className="svc-panel-icon" aria-hidden="true">
                      {current.icon}
                    </span>
                    {current.eyebrow}
                  </div>
                  <h3>{current.title}</h3>
                  <p>{current.description}</p>
                  <ul>
                    {current.points.map((point) => (
                      <li key={point}>
                        <span aria-hidden="true">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="svc-panel-cta"
                    href={
                      current.id === "offres" ? "/atelier" : "/demo/index.html"
                    }
                  >
                    {current.id === "offres"
                      ? "Explorer les offres"
                      : "Découvrir l'espace candidat"}{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <div className="svc-panel-visual" aria-hidden="true">
                  <div className="svc-visual-ring ring-1" />
                  <div className="svc-visual-ring ring-2" />
                  <div className="svc-visual-sheet">
                    <div className="svc-sheet-top">
                      <span>JOBRADAR / {current.index}</span>
                      <span>✳</span>
                    </div>
                    <div className="svc-sheet-mark">{current.marker}</div>
                    <div className="svc-sheet-line first" />
                    <div className="svc-sheet-line second" />
                    <div className="svc-sheet-line third" />
                    <span className="svc-sheet-check">✓</span>
                  </div>
                  <span className="svc-visual-float">↗ TON AVENIR</span>
                </div>
              </div>
            </div>
            <p className="svc-disclaimer">
              Certaines fonctionnalités sont encore en cours de développement.
              Les offres actuellement affichées sont des démonstrations.
            </p>
          </div>
        </section>

        <section
          className="svc-finale svc-container"
          aria-labelledby="svc-finale-title"
        >
          <div>
            <span className="svc-section-eyebrow">LE PROCHAIN PAS</span>
            <h2 id="svc-finale-title">
              Une opportunité peut <em>tout changer.</em>
            </h2>
            <p>
              Commence par explorer les offres. Ton prochain chapitre
              s&apos;écrit une étape après l&apos;autre.
            </p>
          </div>
          <a className="svc-finale-cta" href="/atelier">
            Voir les offres d&apos;emploi <span aria-hidden="true">↗</span>
          </a>
          <div className="svc-finale-deco" aria-hidden="true">
            ◎
          </div>
        </section>
      </main>
      <footer className="svc-footer">
        <div className="svc-container">
          <Link className="svc-logo" href="/">
            Job<strong>Radar</strong>
          </Link>
          <span>Détectez votre avenir.</span>
          <span>© 2026 JobRadar</span>
        </div>
      </footer>
    </div>
  );
}
