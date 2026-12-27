"use client";

import Link from "next/link";
import { startTransition, useEffect, useState } from "react";
import styles from "../destination.module.css";
import searchStyles from "./search.module.css";
import listePays from "../listePays.json";

type Pays = (typeof listePays)[number];

function normaliserTexte(texte: string) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function choisirPaysAleatoire(saufId?: number): Pays {
  const paysDisponibles =
    saufId === undefined ? listePays : listePays.filter((pays) => pays.id !== saufId);
  return paysDisponibles[Math.floor(Math.random() * paysDisponibles.length)];
}

export default function QuizPage() {
  const [pays, setPays] = useState<Pays | null>(null);
  const [recherche, setRecherche] = useState("");
  const [resultat, setResultat] = useState<"correct" | "incorrect" | null>(null);
  const [afficherReponse, setAfficherReponse] = useState(false);

  useEffect(() => {
    startTransition(() => setPays(choisirPaysAleatoire()));
  }, []);

  if (pays === null) {
    return (
      <main className={styles.page}>
        <p className={styles.description}>Préparation du prochain drapeau...</p>
      </main>
    );
  }

  const termeRecherche = normaliserTexte(recherche.trim());
  const paysCorrespondants =
    termeRecherche && resultat !== "correct"
      ? listePays
          .filter((pays) => normaliserTexte(pays.nom_pays).includes(termeRecherche))
          .slice(0, 8)
      : [];

  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Flags Game / Infini</p>
      <h1>Quiz des drapeaux</h1>
      <img
        className={styles.flag}
        src={pays.url_drapeau}
        alt={`Drapeau de ${pays.nom_pays}`}
      />
      <p className={styles.description}>
        Quel est le pays dont le drapeau est représenté ci-dessus ?
      </p>
      <div className={searchStyles.wrapper}>
        <label className={searchStyles.label} htmlFor="country-search">
          Ta réponse
        </label>
        <input
          id="country-search"
          className={searchStyles.input}
          type="text"
          autoComplete="off"
          placeholder="Écris le nom d’un pays..."
          value={recherche}
          onChange={(event) => {
            setRecherche(event.target.value);
            setResultat(null);
          }}
        />
        {paysCorrespondants.length > 0 && (
          <div className={searchStyles.options}>
            {paysCorrespondants.map((option) => (
              <button
                className={searchStyles.option}
                key={option.id}
                type="button"
                onClick={() => {
                  if (option.id === pays.id) {
                    setRecherche(option.nom_pays);
                    setResultat("correct");
                    setAfficherReponse(true);
                  } else {
                    setRecherche("");
                    setResultat("incorrect");
                  }
                }}
              >
                {option.nom_pays}
              </button>
            ))}
          </div>
        )}
        {recherche.trim() && paysCorrespondants.length === 0 && resultat === null && (
          <p className={searchStyles.noMatches}>Aucun pays correspondant</p>
        )}
      </div>
      {afficherReponse && (
        <section className={styles.countryInfo} aria-live="polite">
          <div className={styles.answerHeader}>
            <div>
              <span className={styles.answerEyebrow}>RÉPONSE</span>
              <h2 style={{ fontStyle: "italic", color: resultat === "correct" ? "#2e7d32" : "#ee6c63" }}>
                {resultat === "correct" ? "Bien joué !" : "La bonne réponse"}
              </h2>
              <h3>{pays.nom_pays}</h3>
            </div>
            <span className={styles.answerBadge} style={{ fontStyle: "italic", color: resultat === "correct" ? "#2e7d32" : "#ee6c63", background: resultat === "correct" ? "#e8f7ee" : "#fbe9e7" }}>
              {resultat === "correct" ? "Bonne réponse" : "À retenir"}
            </span>
          </div>

          <div className={styles.flagExplanation}>
            <div className={styles.explanationHeading}>
              <span className={styles.explanationIcon}>🚩</span>
              <div>
                <span className={styles.detailLabel}>HISTOIRE ET SYMBOLIQUE</span>
                <h3>Que signifie ce drapeau ?</h3>
              </div>
            </div>

            <p className={styles.explanationText}>
              {pays.explication_drapeau}
            </p>

            <div className={styles.certainty}>
              <span>Fiabilité de l'explication</span>
              <strong>{pays.certitude_symbolique}</strong>
            </div>
          </div>

          <div className={styles.countryDetails}>
            <div className={styles.detailCard}>
              <span className={styles.detailLabel}>Capitale</span>
              <strong>{pays.capitale}</strong>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.detailLabel}>Création</span>
              <strong>{pays.date_creation.annee}</strong>
              <small>{pays.date_creation.repere}</small>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.detailLabel}>Monnaie</span>
              <strong>{pays.monnaie}</strong>
            </div>
          </div>

          <div className={styles.source}>
            <span className={styles.detailLabel}>POUR ALLER PLUS LOIN</span>
            <a
              href={pays.source_drapeau}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consulter la source documentaire
              <span aria-hidden="true"> ↗</span>
            </a>
          </div>
        </section>
      )}
      {resultat === "incorrect" && (
        <>
        {afficherReponse === false && (
            <p className={searchStyles.incorrect} role="status">
              Ce n’est pas le bon pays. Essaie encore.
            </p>
        )}
          <button
            className={styles.next}
            type="button"
            onClick={() => {
              setPays(choisirPaysAleatoire(pays.id));
              setRecherche("");
              setResultat(null);
              setAfficherReponse(false);
            }}
          >
            Suivant <span aria-hidden="true">→</span>
          </button>
        </>
      )}
      {afficherReponse === false && (
        <button
          className={styles.next}
          type="button"
          onClick={() => {
            setAfficherReponse(true);
          }}
        >
          Voir la bonne réponse <span aria-hidden="true">→</span>
        </button>
      )}
      {resultat === "correct" && (
        <>
          <button
            className={styles.next}
            type="button"
            onClick={() => {
              setPays(choisirPaysAleatoire(pays.id));
              setRecherche("");
              setResultat(null);
              setAfficherReponse(false);
            }}
          >
            Suivant <span aria-hidden="true">→</span>
          </button>
        </>
      )}
      {!resultat  && (
        <>
          <button
            className={styles.next}
            type="button"
            onClick={() => {
              setPays(choisirPaysAleatoire(pays.id));
              setRecherche("");
              setResultat(null);
              setAfficherReponse(false);
            }}
          >
            Passer <span aria-hidden="true">→</span>
          </button>
        </>
      )}
      <Link className={styles.back} href="/">
        <span aria-hidden="true">←</span> Retour à l’accueil
      </Link>
    </main>
  );
}