import Link from "next/link";
import styles from "../css/destination.module.css";

export default function ExplorerPage() {
  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Flags Game / Explorer</p>
      <h1>Explorer les drapeaux</h1>
      <p className={styles.description}>La collection arrive bientôt.</p>
      <Link className={styles.back} href="/">
        <span aria-hidden="true">←</span> Retour à l’accueil
      </Link>
    </main>
  );
}