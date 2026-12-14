import { SiJavascript } from "react-icons/si";
import TypedText from "./TypedText";

const roles = ["Frontend", "Full Stack", "React", "Vue.js"];

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <div className="hero-status">
          <span className="status-dot"></span>
          DISPONIBLE PARA NUEVAS OPORTUNIDADES
        </div>

        <h1 aria-label="Hola, soy Ezequiel. Desarrollador Full Stack">
          <span className="hero-greeting">
            Hola, soy <b>Ezequiel</b>
          </span>
          <span className="hero-title">
            Desarrollador
            <TypedText words={roles} />
          </span>
        </h1>

        <p className="hero-description">
          Creo interfaces cuidadas y las conecto con un backend
          sólido. Me gusta que lo que construyo se vea bien y
          funcione mejor.
        </p>

        <div className="hero-actions">
          <a href="#proyectos" className="button-primary">
            Ver proyectos ↗
          </a>

          <a href="#contacto" className="button-secondary">
            Contactarme
          </a>
          <a
            href="/cv-ezequielf.pdf"
            download="Ezequiel-Fernandez-CV.pdf"
            className="button-secondary"
          >
            Descargar CV ↓
          </a>
        </div>
      </div>

      <div className="hero-decoration">
        <div className="terminal-window" aria-hidden="true">
          <div className="terminal-header">
            <span className="terminal-tab">
              <SiJavascript className="terminal-tab-icon" />
              developer.js
            </span>
          </div>

          <div className="terminal-body">
            <p>
              <span className="code-muted">01</span>{" "}
              <span className="code-purple">const</span> developer = {"{"}
            </p>
            <p>
              <span className="code-muted">02</span> &nbsp; name:{" "}
              <span className="code-green">"Ezequiel"</span>,
            </p>
            <p>
              <span className="code-muted">03</span> &nbsp; role:{" "}
              <span className="code-green">"Full Stack"</span>,
            </p>
            <p>
              <span className="code-muted">04</span> &nbsp; frontend: [
            </p>
            <p>
              <span className="code-muted">05</span> &nbsp;&nbsp;{" "}
              <span className="code-green">"React"</span>,{" "}
              <span className="code-green">"Vue.js"</span>
            </p>
            <p>
              <span className="code-muted">06</span> &nbsp; ],
            </p>
            <p>
              <span className="code-muted">07</span> &nbsp; backend: [
            </p>
            <p>
              <span className="code-muted">08</span> &nbsp;&nbsp;{" "}
              <span className="code-green">"PHP"</span>,{" "}
              <span className="code-green">"Node.js"</span>
            </p>
            <p>
              <span className="code-muted">09</span> &nbsp; ]
            </p>
            <p>
              <span className="code-muted">10</span> {"}"};
            </p>
            <p className="terminal-cursor">_</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;