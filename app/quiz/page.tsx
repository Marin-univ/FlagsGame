import Link from "next/link";
import styles from "../destination.module.css";

export default function QuizPage() {
  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Flags Game / Quiz</p>
      <h1>Quiz des drapeaux</h1>
      <p className={styles.description}>Le quiz arrive bientôt.</p>
      <Link className={styles.back} href="/">
        <span aria-hidden="true">←</span> Retour à l’accueil
      </Link>
    </main>
  );
}