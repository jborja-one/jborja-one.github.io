import { Link, useParams } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Section from "../components/layout/Section";

function ProjectPage() {
    const { slug } = useParams();
    return (
        <>
            <Header />
            <main>
                <Section
                    title="Project Case Study"
                    subtitle={`Placeholder for: ${slug}`}
                >
                    <p>This page will become the full case study for this project:
                        the problem, what was built, the stack, and links to the live
                        demo and code.</p>
                    <p>
                        <Link to="/">← Back to Home</Link>
                    </p>
                </Section>
            </main>
            <Footer />
        </>
    )
}

export default ProjectPage