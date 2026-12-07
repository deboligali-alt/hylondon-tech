
import styles from "../school-demo.module.css";

const programmes = [
    {
        number: "01",
        name: "Nursery School",
        age: "Early Years",
        description:
            "A welcoming environment where young children develop curiosity, confidence, communication and foundational learning skills.",
        image:
            "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85",
    },
    {
        number: "02",
        name: "Primary School",
        age: "Foundation Education",
        description:
            "A balanced learning experience that builds literacy, numeracy, creativity, problem-solving and strong learning habits.",
        image:
            "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    },
    {
        number: "03",
        name: "Junior Secondary",
        age: "Junior Years",
        description:
            "Students explore a broader curriculum while developing independence, critical thinking and practical knowledge.",
        image:
            "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85",
    },
    {
        number: "04",
        name: "Senior Secondary",
        age: "Senior Years",
        description:
            "Focused academic preparation, career awareness and leadership development help students prepare for their next chapter.",
        image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85",
    },
];

export default function AcademicsSection() {
    return (
        <section id="academics" className={styles.academicsSection}>
            <div className={styles.academicsContainer}>
                <div className={styles.academicsHeading}>
                    <div>
                        <span className={styles.sectionLabel}>
                            LEARNING JOURNEY
                        </span>
                        <h2>
                            Education for every
                            <span> stage of growth.</span>
                        </h2>
                    </div>

                    <p>
                        Every stage of education presents new opportunities.
                        Our academic structure supports learners as they grow,
                        discover their interests and develop their abilities.
                    </p>
                </div>

                <div className={styles.academicsGrid}>
                    {programmes.map((programme) => (
                        <article
                            className={styles.academicCard}
                            key={programme.number}
                        >
                            <div
                                className={styles.academicImage}
                                style={{
                                    backgroundImage: `url("${programme.image}")`,
                                }}
                            >
                                <span>{programme.number}</span>
                            </div>

                            <div className={styles.academicContent}>
                                <small>{programme.age}</small>
                                <h3>{programme.name}</h3>
                                <p>{programme.description}</p>

                                <a href="#admissions">
                                    Enquire about admission →
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
