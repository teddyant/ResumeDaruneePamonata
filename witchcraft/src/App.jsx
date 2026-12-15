import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Typewriter from './components/Typewriter.jsx';
import Work from './components/Work.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import CareerPath from './components/CareerPath.jsx';
import Contact from './components/Contact.jsx';
import { useReveal } from './hooks.js';

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#about">ข้ามไปที่ประวัติ</a>
      <Nav />
      <main>
        <Hero />
        <Typewriter />
        <About />
        <Skills />
        <Experience />
        <CareerPath />
        <Work />
        <Contact />
      </main>
    </>
  );
}
