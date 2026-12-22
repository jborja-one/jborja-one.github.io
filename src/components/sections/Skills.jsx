import Section from '../layout/Section.jsx'
import styles from './Skills.module.css'

function Skills({ skillGroups }) {
    return (
        <Section id="skills" title="Skills" subtitle="Tech stack plus the business side">
            <div className={styles.grid}>
                {skillGroups.map((group) => (
                    <article key={group.id} className={styles.card}>
                        <h3 className={styles.cardTitle}>{group.title}</h3>
                        <ul className={styles.list}>
                            {group.skills.map((skill) => (
                                <li key={skill} className={styles.pill}>{skill}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </Section>
    )
}

export default Skills