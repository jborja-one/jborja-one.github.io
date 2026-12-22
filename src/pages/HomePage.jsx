import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import Section from "../components/layout/Section"
import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Experience from "../components/sections/Experience"
import Skills from "../components/sections/Skills"
import Projects from "../components/sections/Projects"
import Contact from "../components/sections/Contact"
import { projects } from "../data/projects"
import { skillGroups } from "../data/skills"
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
                <Skills skillGroups={skillGroups} />
                <Projects projects={projects} />
                <Contact profile={profile} />
            </main>
            <Footer />
        </>
    )
}

export default HomePage