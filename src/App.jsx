import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Section from "./components/layout/Section";

function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Section id="about" title="About" subtitle="Coming in Lesson 4">
          <p>Placeholder — your story goes here.</p>
        </Section>

        <Section id="experience" title="Experience" subtitle="Coming in Lesson 4">
          <p>Placeholder — your timeline goes here.</p>
        </Section>

        <Section id="skills" title="Skills" subtitle="Coming in Lesson 5">
          <p>Placeholder — grouped skills go here.</p>
        </Section>

        <Section id="projects" title="Projects" subtitle="Coming in Lesson 6">
          <p>Placeholder — project cards go here.</p>
        </Section>

        <Section id="contact" title="Contact" subtitle="Coming in Lesson 7">
          <p>Placeholder — contact form goes here.</p>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

export default App;