
import Link from "next/link";
import styles from "../school-demo.module.css";

const navigation = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Academics", href: "#academics" },
    { label: "Facilities", href: "#facilities" },
    { label: "Sports", href: "#sports" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
];

export default function SchoolHeader() {
    return (
        <>
            <div className={styles.topBar}>
                <div className={styles.topBarInner}>
                    <span>📍 Cedarfield Avenue, Nigeria</span>
                    <span>☎ +234 800 000 0000</span>
                    <span>✉ info@cedarfieldacademy.edu.ng</span>
                </div>
            </div>

            <header className={styles.schoolHeader}>
                <div className={styles.schoolNav}>
                    <Link href="/school-demo" className={styles.schoolBrand}>
                        <span className={styles.schoolLogo}>C</span>

                        <span>
                            <strong>Cedarfield Academy</strong>
                            <small>Learning · Character · Leadership</small>
                        </span>
                    </Link>

                    <nav className={styles.schoolNavigation}>
                        {navigation.map((item) => (
                            <a key={item.label} href={item.href}>
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <a href="#admissions" className={styles.applyButton}>
                        Apply Now <span>→</span>
                    </a>
                </div>
            </header>
        </>
    );
}
