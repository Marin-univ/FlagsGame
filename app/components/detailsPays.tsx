import styles from "../css/destination.module.css";
import Globe from "../components/globe";

export default function detailsPays({ pays, resultat }: { pays: any; resultat: string }) {
  return (
    <>
    <section className={styles.countryInfo} aria-live="polite">
          <div className={styles.answerHeader}>
            <div>
              {resultat !== "" && (
                <>
                  <span className={styles.answerEyebrow}>RÉPONSE</span>
                  <h2 style={{ fontStyle: "italic", color: resultat === "correct" ? "#2e7d32" : "#ee6c63" }}>
                    {resultat === "correct" ? "Bien joué !" : "La bonne réponse"}
                  </h2>
                </>
              )}
              <h3>{pays.nom_pays}</h3>
            </div>
            {resultat !== "" && (
              <>
                <span className={styles.answerBadge} style={{ fontStyle: "italic", color: resultat === "correct" ? "#2e7d32" : "#ee6c63", background: resultat === "correct" ? "#e8f7ee" : "#fbe9e7" }}>
                  {resultat === "correct" ? "Bonne réponse" : "À retenir"}
                </span>
              </>
            )}
            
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
        
        {resultat !== "" && (
          <>
            <section className={styles.flagImage}>
                <Globe key={pays.id} id={pays.id} />
            </section>
          </>
        )}
    </>
    );
}
