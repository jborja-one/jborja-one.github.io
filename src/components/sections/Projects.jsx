import { Link } from 'react-router-dom'
import Section from '../layout/Section.jsx'
import styles from './Projects.module.css'

function Projects({ projects }) {
    return (
        <Section id="projects" title="Projects" subtitle="Real tools for real businesses">
            <div className={styles.grid}>
                {projects.map((project) => (
                    <article key={project.slug} className={styles.card}>
                        <div className={styles.cardHeader}>
                            <h3 className={styles.cardTitle}>{project.title}</h3>
                            <span className={styles.status}>{project.status}</span>
                        </div>
                        <p className={styles.tagline}>{project.tagline}</p>
                        <p className={styles.description}>{project.description}</p>
                        <ul className={styles.stack}>
                            {project.stack.map((tech) => (
                                <li key={tech} className={styles.pill}>{tech}</li>
                            ))}
                        </ul>
                        <Link className={styles.link} to={`/projects/${project.slug}`}>
                            View case study →
                        </Link>
                    </article>
                ))}
            </div>
        </Section>
    )
}

export default Projects