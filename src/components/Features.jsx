import { FaBolt, FaMobileAlt, FaShieldAlt } from "react-icons/fa";
import styles from "../styles/section.module.css";

const features = [
  { icon: <FaBolt />, title: "Fast Performance", text: "Optimized for speed." },
  { icon: <FaMobileAlt />, title: "Responsive Design", text: "Works on all devices." },
  { icon: <FaShieldAlt />, title: "Secure", text: "Built with best practices." },
];

export default function Features() {
  return (
    <section id="features" className="section-light">
      <h2>Features</h2>
      <div className={styles.grid}>
        {features.map((f) => (
          <div className={styles.card} key={f.title}>
            {f.icon}
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
