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
      {afficherReponse === true && (
        <section className={styles.countryInfo} aria-live="polite">
          <h2>{resultat === "correct" ? "Bien joué ! " : "Dommage ! "}</h2>
          <h2>{pays.nom_pays} : </h2>
          <dl>
            <div>
              <dt>Capitale</dt>
              <dd>{pays.capitale}</dd>
            </div>
            <div>
              <dt>Création</dt>
              <dd>
                {pays.date_creation.annee} ({pays.date_creation.repere})
              </dd>
            </div>
            <div>
              <dt>Monnaie</dt>
              <dd>{pays.monnaie}</dd>
            </div>
          </dl>
        </section>
      )}
      {resultat === "incorrect" && (
        <>
          <p className={searchStyles.incorrect} role="status">
            Ce n’est pas le bon pays. Essaie encore.
          </p>
          <button
            className={styles.next}
            type="button"
            onClick={() => {
              setAfficherReponse(true);
            }}
          >
            Voir la bonne réponse <span aria-hidden="true">→</span>
          </button>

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
      <Link className={styles.back} href="/">
        <span aria-hidden="true">←</span> Retour à l’accueil
      </Link>
    </main>
  );
}