import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import Section from "../components/layout/Section"
import Hero from "../components/sections/Hero"
import { profile } from "../data/profile"

function HomePage() {
    return (
        <>
            <Header />
            <main>
                <Hero profile={profile} />
                <Section id="about" title="About" subtitle="Coming in Lesson 4" />
                <Section id="experience" title="Experience" subtitle="Coming in Lesson 4" />
                <Section id="skills" title="Skills" subtitle="Coming in Lesson 4" />
                <Section id="projects" title="Projects" subtitle="Coming in Lesson 4" />
                <Section id="contact" title="Contact" subtitle="Coming in Lesson 4" />
            </main>
            <Footer />
        </>
    )
}

export default HomePage