
import styles from "../school-demo.module.css";

const statistics = [
    { number: "03", label: "Academic Levels" },
    { number: "01", label: "Learning Community" },
    { number: "∞", label: "Opportunities to Grow" },
    { number: "100%", label: "Commitment to Learning" },
];

export default function SchoolStats() {
    return (
        <section className={styles.schoolStats}>
            <div className={styles.statsInner}>
                {statistics.map((item) => (
                    <div key={item.label} className={styles.statItem}>
                        <strong>{item.number}</strong>
                        <span>{item.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
