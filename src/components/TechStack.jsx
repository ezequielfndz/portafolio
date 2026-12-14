import {
  SiReact,
  SiVuedotjs,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiFlutter,
  SiLaravel,
  SiPhp,
  SiCodeigniter,
  SiNodedotjs,
  SiExpress,
  SiOpenjdk,
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiSupabase,
  SiGit,
  SiGithub,
  SiDocker,
  SiJira,
  SiTrello,
  SiVercel,
  SiClaude,
} from "react-icons/si";
import { FaDatabase } from "react-icons/fa";

const technologies = [
  {
    category: "FRONTEND",
    main: [{ name: "React", icon: SiReact, color: "#61DAFB" }],
    description: "Interfaces y experiencias de usuario.",
    secondary: [
      { name: "Vue.js", icon: SiVuedotjs, color: "#4FC08D" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#A06BE0" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Flutter", icon: SiFlutter, color: "#54C5F8" },
    ],
  },
  {
    category: "BACKEND",
    main: [
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
    ],
    description: "Lógica de negocio, APIs y aplicaciones.",
    secondary: [
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
      { name: "CodeIgniter", icon: SiCodeigniter, color: "#EF4223" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "Java", icon: SiOpenjdk, color: "#ED8B00" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
    ],
  },
  {
    category: "DATABASE",
    main: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4F7DE8" },
      { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
    ],
    description: "Gestión y almacenamiento de datos.",
    secondary: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Oracle", icon: FaDatabase, color: "#F80000" },
      { name: "SQL", icon: FaDatabase, color: "#C5C8D0" },
    ],
  },
  {
    category: "TOOLS & WORKFLOW",
    main: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    ],
    description: "Control de versiones y trabajo colaborativo.",
    secondary: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Jira", icon: SiJira, color: "#2684FF" },
      { name: "Trello", icon: SiTrello, color: "#4C9AFF" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Claude AI", icon: SiClaude, color: "#D97757" },
    ],
  },
];

function TechStack() {
  return (
    <section className="section" id="tecnologias">
      <div className="section-heading">
        <p className="section-label">02 / TECNOLOGÍAS</p>
        <h2>Mi stack tecnológico.</h2>
        <p className="section-description">
          Herramientas y tecnologías que utilizo para diseñar, desarrollar y
          construir aplicaciones web.
        </p>
      </div>

      <div className="tech-grid">
        {technologies.map((group) => (
          <div className="tech-card" key={group.category}>
            <p>{group.category}</p>

            <div className="tech-main">
              {group.main.map(({ name, icon: Icon, color }) => (
                <div
                  className="tech-main-item"
                  key={name}
                  style={{ "--brand": color }}
                >
                  <Icon className="tech-icon" aria-hidden="true" />
                  <span>{name}</span>
                </div>
              ))}
            </div>

            <p className="tech-description">{group.description}</p>

            <div className="tech-divider"></div>

            <div className="tech-list">
              {group.secondary.map(({ name, icon: Icon, color }) => (
                <span key={name} style={{ "--brand": color }}>
                  <Icon className="tech-pill-icon" aria-hidden="true" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="tech-note">
        Un stack en constante evolución, impulsado por el aprendizaje y la
        práctica.
      </p>
    </section>
  );
}

export default TechStack;
