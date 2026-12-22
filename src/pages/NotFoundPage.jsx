import { Link } from 'react-router-dom'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import Section from '../components/layout/Section.jsx'

function NotFoundPage() {
    return (
        <>
            <Header />
            <main>
                <Section title="404" subtitle="That page does not exist">
                    <p>
                        <Link to="/">← Back to home</Link>
                    </p>
                </Section>
            </main>
            <Footer />
        </>
    )
}

export default NotFoundPage