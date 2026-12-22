import styles from './Hero.module.css';

export default function Hero({ profile }) {
    return (
        <section className={styles.hero}>
            <div className={styles.inner}>
                <div>
                    <p className={styles.eyebrow}>
                        <span>{profile.location} ·</span>
                        <span className={styles.eyebrowSecond}> Bilingual English/Spanish</span>
                    </p>
                    <h1 className={styles.name}>{profile.name}</h1>
                    <p className={styles.headline}>{profile.headline}</p>
                    <p className={styles.subheadline}>{profile.subheadline}</p>

                    <div className={styles.actions}>
                        <a className={styles.primaryButton} href="#projects">View Projects</a>
                        <a className={styles.secondaryButton} href="#contact">Contact Me</a>
                    </div>

                    <ul className={styles.stats}>
                        {profile.stats.map((stat) => (
                            <li key={stat.label} className={styles.stat}>
                                <span className={styles.statValue}>{stat.value}</span>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <img
                    className={styles.photo}
                    src="/jonathan-borja.jpg"
                    alt="Jonathan Borja"
                    width="280"
                    height="280"
                />
            </div>
        </section>
    )
}