
import styles from "./school-demo.module.css";

import SchoolHeader from "./components/SchoolHeader";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SchoolStats from "./components/SchoolStats";
import AcademicsSection from "./components/AcademicsSection";

export default function SchoolDemoPage() {
    return (
        <div className={styles.schoolDemoPage}>
            <SchoolHeader />

            <main>
                <HeroSection />
                <AboutSection />
                <SchoolStats />
                <AcademicsSection />
            </main>
        </div>
    );
}
