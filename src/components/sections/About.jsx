import Section from '../layout/Section.jsx'
import styles from './About.module.css'

function About() {
    return (
        <Section id="about" title="About" subtitle="Operations leader turned builder">
            <div className={styles.grid}>
                <p className={styles.lead}>
                    For 20+ years I have led teams and multi-unit operations — opening
                    branches, training people, and building the systems that make
                    businesses run. Since 2019 I have also built websites and run
                    digital marketing for small businesses.
                </p>
                <p>
                    Now I am bringing both sides together as a full-stack developer:
                    React, Redux, Express, and MongoDB, with a focus on practical tools
                    for real businesses — bilingual English/Spanish, customer-first, and
                    measured by results, not luck.
                </p>
            </div>
        </Section>
    )
}

export default About