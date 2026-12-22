import Section from '../layout/Section.jsx'
import styles from './Experience.module.css'

function Experience({ experience }) {
    return (
        <Section id="experience" title="Experience" subtitle="Where the builder mindset comes from">
            <ol className={styles.timeline}>
                {experience.map((job) => (
                    <li key={job.id} className={styles.item}>
                        <div className={styles.header}>
                            <h3 className={styles.role}>{job.role}</h3>
                            <span className={styles.period}>{job.period}</span>
                        </div>
                        <p className={styles.company}>{job.company}</p>
                        <p className={styles.summary}>{job.summary}</p>
                        <ul className={styles.highlights}>
                            {job.highlights.map((highlight) => (
                                <li key={highlight}>{highlight}</li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>
        </Section>
    )
}

export default Experience