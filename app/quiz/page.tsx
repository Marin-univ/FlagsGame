"use client";

import Link from "next/link";
import { startTransition, useEffect, useState } from "react";
import styles from "../css/destination.module.css";
import quizStyles from "../css/quiz.module.css";
import listePays from "../listePays.json";
import DetailsPays from "../components/detailsPays";

type Pays = (typeof listePays)[number];
type Question = { pays: Pays; choix: Pays[] };

const NOMBRE_QUESTIONS = 10;

// Mélange de Fisher-Yates
function melanger<T>(liste: T[]) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function creerQuiz(): Question[] {
  return melanger(listePays)
    .slice(0, NOMBRE_QUESTIONS)
    .map((pays) => {
      const proches = listePays.filter((autre) => pays.drapeaux_similaires.includes(autre.id));
      return { pays, choix: melanger([pays, ...melanger(proches).slice(0, 3)]) };
    });
}

export default function QuizPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [numero, setNumero] = useState(0);
  const [reponse, setReponse] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [termine, setTermine] = useState(false);

  useEffect(() => {
    startTransition(() => setQuestions(creerQuiz()));
  }, []);

  if (questions.length === 0) {
    return (
      <main className={styles.page}>
        <p className={styles.description}>Préparation du quiz...</p>
      </main>
    );
  }

  const { pays, choix } = questions[numero];
  const aRepondu = reponse !== null;

  function repondre(id: number) {
    if (aRepondu) return;
    setReponse(id);
    if (id === pays.id) setScore((s) => s + 1);
  }

  function suivant() {
    if (numero === NOMBRE_QUESTIONS - 1) {
      setTermine(true);
      return;
    }
    setNumero(numero + 1);
    setReponse(null);
  }

  function rejouer() {
    setQuestions(creerQuiz());
    setNumero(0);
    setReponse(null);
    setScore(0);
    setTermine(false);
  }

  function classe(id: number) {
    if (!aRepondu) return quizStyles.choix;
    if (id === pays.id) return `${quizStyles.choix} ${quizStyles.correct}`;
    if (id === reponse) return `${quizStyles.choix} ${quizStyles.faux}`;
    return quizStyles.choix;
  }

  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Flags Game / Quiz</p>
      <h1>Quiz des drapeaux</h1>

      {termine ? (
        <>
          <p className={styles.description}>
            Ton score : {score} / {NOMBRE_QUESTIONS}
          </p>
          <button className={styles.next} type="button" onClick={rejouer}>
            Rejouer
          </button>
        </>
      ) : (
        <>
          <p className={styles.description}>
            Question {numero + 1} / {NOMBRE_QUESTIONS} - Score : {score}
          </p>
          <img
            className={styles.flag}
            src={pays.url_drapeau}
            alt="Drapeau du pays à deviner"
          />
          <p className={styles.description}>À quel pays appartient ce drapeau ?</p>

          <div className={quizStyles.grille}>
            {choix.map((option) => (
              <button
                className={classe(option.id)}
                key={option.id}
                type="button"
                disabled={aRepondu}
                onClick={() => repondre(option.id)}
              >
                {option.nom_pays}
              </button>
            ))}
          </div>

          {aRepondu && (
            <>
              <DetailsPays pays={pays} resultat={reponse === pays.id ? "correct" : "incorrect"} />
              <button className={styles.next} type="button" onClick={suivant}>
                {numero === NOMBRE_QUESTIONS - 1 ? "Voir mon score" : "Suivant"}{" "}
                <span aria-hidden="true">→</span>
              </button>
            </>
          )}
        </>
      )}

      <Link className={styles.back} href="/">
        <span aria-hidden="true">←</span> Retour à l’accueil
      </Link>
    </main>
  );
}