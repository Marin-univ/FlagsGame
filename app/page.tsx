import styles from "./css/page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p className={styles.eyebrow}>Le monde en couleurs</p>
        <h1>Flags Game</h1>
        <p className={styles.description}>
          Découvre les drapeaux du monde, un pays à la fois.
        </p>
        <nav className={styles.actions} aria-label="Choisir un mode">
          <Link className={styles.primary} href="/endless">
            Mode infini <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.primary} href="/quiz">
            Mode quizz <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.secondary} href="/explorer">
            Mode exploration <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </main>
    </div>
  );
}
