import { useState } from 'react'
import Section from '../layout/Section.jsx'
import styles from './Contact.module.css'

function Contact({ profile }) {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [sent, setSent] = useState(false)

    function handleChange(event) {
        const { name, value } = event.target
        setForm((previous) => ({ ...previous, [name]: value }))
    }

    function handleSubmit(event) {
        event.preventDefault()
        const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
        const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
        setSent(true)
    }

    return (
        <Section id="contact" title="Contact" subtitle="Let's build something practical">
            <div className={styles.grid}>
                <div>
                    <p className={styles.lead}>
                        Open to full-stack developer roles and small-business web projects.
                        English or Spanish — either works.
                    </p>
                    <ul className={styles.links}>
                        <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                        <li><a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a></li>
                        <li><a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
                    </ul>
                </div>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <label className={styles.label}>
                        Name
                        <input
                            className={styles.input}
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </label>
                    <label className={styles.label}>
                        Email
                        <input
                            className={styles.input}
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </label>
                    <label className={styles.label}>
                        Message
                        <textarea
                            className={styles.input}
                            name="message"
                            rows="5"
                            value={form.message}
                            onChange={handleChange}
                            required
                        />
                    </label>
                    <button className={styles.button} type="submit">Send Message</button>
                    {sent && <p className={styles.sent}>Your email app should open with the message ready to send.</p>}
                </form>
            </div>
        </Section>
    )
}

export default Contact