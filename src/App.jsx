import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Currently } from './sections/Currently';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Introduction } from './sections/Introduction';
import { ItuWtsa } from './sections/ItuWtsa';
import { Journey } from './sections/Journey';
import { LearningArchive } from './sections/LearningArchive';
import { SelectedWork } from './sections/SelectedWork';
import { Stage } from './sections/Stage';
import { TechnicalIdentity } from './sections/TechnicalIdentity';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Introduction />
        <TechnicalIdentity />
        <SelectedWork />
        <Experience />
        <Journey />
        <Stage />
        <ItuWtsa />
        <LearningArchive />
        <Currently />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
