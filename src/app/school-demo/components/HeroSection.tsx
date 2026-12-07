
import styles from "../school-demo.module.css";

export default function HeroSection() {
    return (
        <section id="home" className={styles.schoolHero}>
            <div className={styles.heroOverlay}></div>

            <div className={styles.heroContent}>
                <span className={styles.heroEyebrow}>
                    WELCOME TO CEDARFIELD ACADEMY
                </span>

                <h1>
                    Inspiring young minds.
                    <span> Building brighter futures.</span>
                </h1>

                <p>
                    A nurturing learning community where academic excellence,
                    strong character and creativity come together to prepare
                    every child for a successful future.
                </p>

                <div className={styles.heroButtons}>
                    <a href="#admissions" className={styles.heroPrimaryButton}>
                        Apply for Admission <span>→</span>
                    </a>

                    <a href="#facilities" className={styles.heroSecondaryButton}>
                        Explore Our School
                    </a>
                </div>

                <div className={styles.heroHighlights}>
                    <div>
                        <strong>✓</strong>
                        <span>Qualified Teachers</span>
                    </div>

                    <div>
                        <strong>✓</strong>
                        <span>Modern Facilities</span>
                    </div>

                    <div>
                        <strong>✓</strong>
                        <span>Safe Environment</span>
                    </div>
                </div>
            </div>

            <div className={styles.heroBottom}>
                NURSERY · PRIMARY · SECONDARY
            </div>
        </section>
    );
}
