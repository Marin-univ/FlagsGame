"use client";

import { useState } from "react";
import Globe from "../components/globe";
import DetailsPays from "../components/detailsPays";
import listePays from "../listePays.json";
import styles from "../css/destination.module.css";
import Link from "next/dist/client/link";

export default function ExplorerPage() {
  const [id, setId] = useState(250);
  const pays = listePays.find((p) => p.id === id);

  return (
    <main className={styles.page}>
        <Link className={styles.back} href="/">
            <span aria-hidden="true">←</span> Retour à l’accueil
        </Link>
      <Globe id={id} onChoisir={setId} />
      {pays ? (
        <>
          <img className={styles.flag} src={pays.url_drapeau} alt={`Drapeau : ${pays.nom_pays}`} />
          <DetailsPays pays={pays} resultat="" />
        </>
      ) : (
        <p>Pas de fiche pour ce territoire.</p>
      )}
    </main>
  );
}