import styles from "../styles/hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <h1 className={styles.title}>
          Launch Your Product <span>Smarter</span>
        </h1>
        <p className={styles.subtitle}>
          Designed for startups that value speed, clarity, and growth.
        </p>
        <button className={styles.cta}>Start Free Trial</button>
      </div>
    </section>
  );
}
