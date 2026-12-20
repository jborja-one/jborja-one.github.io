import styles from "./Header.module.css";

const links = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <a href="#top" className={styles.logo}>
                    Jonathan Borja
                </a>
                <nav className={styles.nav}>
                    {links.map((link) => (
                        <a key={link.href} href={link.href} className={styles.link}>
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
}

