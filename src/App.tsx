import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Extracurriculars from './components/Extracurriculars';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScrollAnimationElements } from './lib/useScrollAnimation';

export default function App() {
  useScrollAnimationElements();

  return (
    <div className="app">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Extracurriculars />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
