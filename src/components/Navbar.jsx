import { useEffect, useState } from "react";

function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      setScrolled(y > 8);

      if (y < 120) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(delta) > 6) {
        setHidden(delta > 0);
        lastY = y;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const className = [
    "navbar",
    hidden ? "navbar-hidden" : "",
    scrolled ? "navbar-scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={className} onFocusCapture={() => setHidden(false)}>
      <div className="navbar-inner">
        <a href="#inicio" className="navbar-logo">
          <span className="logo-dot"></span>
          ezequiel<span className="logo-muted">.dev</span>
        </a>

        <nav className="navbar-links" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#tecnologias">Tecnologías</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a
          href="https://github.com/ezequielfndz"
          target="_blank"
          rel="noreferrer"
          className="navbar-github"
        >
          GitHub ↗
        </a>
      </div>
    </header>
  );
}

export default Navbar;