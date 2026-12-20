import styles from "./Footer.module.css";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <p>© {year} Jonathan Borja</p>
                <p className={styles.note}>Built with React + Vite</p>
            </div>
        </footer>
    );
}
