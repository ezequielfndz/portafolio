import { projects } from '../data/projects';

function ProjectLink({ href, label, pending }) {
  if (!href) {
    return <span className="project-disabled">{pending}</span>;
  }

  return (
    <a href={href} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  );
}

function handleMouseMove(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  card.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

function Projects() {
  return (
    <section className="section" id="proyectos">
      <div className="section-heading">
        <p className="section-label">03 / PROYECTOS</p>
        <h2>Desarrollando soluciones.</h2>
        <p className="section-description">
          Proyectos reales donde aplico mis conocimientos
          para construir soluciones digitales.
        </p>
      </div>

      {projects.map((project, index) => (
        <article
          className="project-card"
          key={project.id}
          onMouseMove={handleMouseMove}
        >
          <div className="project-information">
            <div className="project-title-row">
              <div>
                <p className="project-category">
                  {index === 0 ? 'FEATURED PROJECT' : 'PROJECT'} /{' '}
                  {String(index + 1).padStart(3, '0')}
                </p>
                <h3>{project.title}</h3>
              </div>

              <span className="project-status">
                <span></span>
                {project.status}
              </span>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-features">
              {project.features.map((feature) => (
                <span key={feature}>{feature}</span>
              ))}
            </div>

            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-links">
              <ProjectLink
                href={project.demoUrl}
                label="Ver demo"
                pending="Demo próximamente"
              />
              <ProjectLink
                href={project.repoUrl}
                label="Ver repositorio"
                pending="Repositorio próximamente"
              />
            </div>
          </div>

          <div className="project-preview">
            <div className="project-preview-header">
              <span>{project.preview.label}</span>
              <span>{project.preview.date}</span>
            </div>

            <div className="project-image-wrapper">
              <img
                src={project.preview.image}
                srcSet={`${project.preview.image640} 640w, ${project.preview.image} 1200w`}
                sizes="(max-width: 700px) 100vw, 615px"
                alt={project.preview.alt}
                width={project.preview.width}
                height={project.preview.height}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export default Projects;