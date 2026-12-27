"use client";

import Link from "next/link";
import { startTransition, useEffect, useState } from "react";
import styles from "../css/destination.module.css";
import searchStyles from "./search.module.css";
import listePays from "../listePays.json";
import DetailsPays from "../components/detailsPays";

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

export default function EndlessPage() {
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
        <DetailsPays pays={pays} resultat={resultat ? resultat : ""} />
      )}
      {resultat === "incorrect" && (
        <>
        {afficherReponse === false && (
            <p className={searchStyles.incorrect} role="status">
              Ce n’est pas le bon pays. Essaie encore.
            </p>
        )}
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
      {afficherReponse === true && (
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
      {!resultat  && afficherReponse === false && (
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