import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useReveal from "./hooks/useReveal";

import "./App.css";

function App() {
  useReveal();

  return (
    <>
      <div className="lava-bg" aria-hidden="true">
        <span className="lava-blob lava-blob-1"></span>
        <span className="lava-blob lava-blob-2"></span>
        <span className="lava-blob lava-blob-3"></span>
        <span className="lava-blob lava-blob-4"></span>
      </div>

      <a href="#contenido" className="skip-link"></a>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <Navbar />

      <main id="contenido">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
