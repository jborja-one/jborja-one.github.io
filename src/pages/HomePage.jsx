import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import Section from "../components/layout/Section"
import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Experience from "../components/sections/Experience"
import { experience } from "../data/experience"
import { profile } from "../data/profile"

function HomePage() {
    return (
        <>
            <Header />
            <main>
                <Hero profile={profile} />
                <About />
                <Experience experience={experience} />
                <Section id="skills" title="Skills" subtitle="Coming in Lesson 4" />
                <Section id="projects" title="Projects" subtitle="Coming in Lesson 4" />
                <Section id="contact" title="Contact" subtitle="Coming in Lesson 4" />
            </main>
            <Footer />
        </>
    )
}

export default HomePage