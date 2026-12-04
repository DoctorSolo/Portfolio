import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { reveal } from "../utils/Animations";
import { projects } from "../data/projects";

function ProjectLinks({ project }) {
  return (
    <div className="mt-auto flex flex-wrap gap-2 pt-5">
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-night transition hover:bg-white"
        >
          <FaExternalLinkAlt aria-hidden="true" size={12} /> Open project
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-ink transition hover:bg-white/10"
        >
          <FaGithub aria-hidden="true" /> Source code
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
    </div>
  );
}

function TechList({ tech }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <li
          key={t}
          className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-sky/80"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="px-4 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="projects" title="Projects" />

        {/* Destaques: cards grandes, com espaço para captura de tela */}
        <div className="grid gap-6 lg:grid-cols-3">
          {featured.map((project) => (
            <motion.article
              {...reveal}
              key={project.title}
              className="glass-panel flex flex-col overflow-hidden rounded-4xl"
            >
              <div className="aspect-video border-b border-white/10 bg-linear-to-br from-ocean/50 via-night/40 to-ring/25">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    className="size-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="grid size-full place-items-center font-display text-2xl font-semibold tracking-wide text-white/25">
                    {project.title}
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="mt-2 leading-relaxed text-sky/80">
                  {project.description}
                </p>
                <TechList tech={project.tech} />
                <ProjectLinks project={project} />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Demais projetos: lista compacta */}
        <h3 className="mt-16 mb-6 text-lg font-semibold text-sky">
          More projects
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {others.map((project) => (
            <motion.article
              {...reveal}
              key={project.title}
              className="glass flex flex-col rounded-3xl p-6"
            >
              <h4 className="text-lg font-semibold text-ink">
                {project.title}
              </h4>
              <p className="mt-2 leading-relaxed text-sky/80">
                {project.description}
              </p>
              <TechList tech={project.tech} />
              <ProjectLinks project={project} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
