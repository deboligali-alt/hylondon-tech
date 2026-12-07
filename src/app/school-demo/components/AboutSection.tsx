
import styles from "../school-demo.module.css";

export default function AboutSection() {
    return (
        <section id="about" className={styles.aboutSection}>
            <div className={styles.aboutContainer}>
                <div className={styles.aboutImage}>
                    <div className={styles.aboutPhoto}></div>
                    <div className={styles.aboutImageBadge}>
                        <strong>Growing together</strong>
                        <span>Learning for a brighter future</span>
                    </div>
                </div>

                <div className={styles.aboutContent}>
                    <span className={styles.sectionLabel}>
                        DISCOVER CEDARFIELD
                    </span>

                    <h2>
                        An inspiring environment for
                        <span> exceptional learning.</span>
                    </h2>

                    <p>
                        Cedarfield Academy is a demonstration of a modern learning
                        community where children are encouraged to explore their
                        abilities, develop confidence and become responsible
                        members of society.
                    </p>

                    <p>
                        From early childhood education to secondary school, our
                        learning approach combines academic development, creativity,
                        discipline and practical experiences.
                    </p>

                    <div className={styles.aboutFeatures}>
                        <div>
                            <span>✓</span>
                            Qualified teaching professionals
                        </div>
                        <div>
                            <span>✓</span>
                            Supportive learning environment
                        </div>
                        <div>
                            <span>✓</span>
                            Academic and extracurricular development
                        </div>
                        <div>
                            <span>✓</span>
                            Focus on character and leadership
                        </div>
                    </div>

                    <a href="#academics" className={styles.aboutButton}>
                        Explore Our Academics →
                    </a>
                </div>
            </div>
        </section>
    );
}
