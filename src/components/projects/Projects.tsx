import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../hooks/usePortfolio';
import { SectionHeading } from '../ui/SectionHeading';
import type { Project } from '../../types/portfolio';

function ProjectVisual({ project }: { project: Project }) {
  if (project.image !== '') {
    return (
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="h-full min-h-56 w-full rounded-2xl object-cover"
      />
    );
  }

  // Dark placeholder with the project title as an oversized overlay.
  return (
    <div className="relative flex h-full min-h-56 items-center justify-center overflow-hidden rounded-2xl border border-line bg-[radial-gradient(ellipse_at_top_right,#1d1d22_0%,#101012_60%)]">
      <span
        aria-hidden="true"
        className="chrome-text select-none px-6 text-center text-4xl font-semibold leading-tight sm:text-5xl"
      >
        {project.title}
      </span>
    </div>
  );
}

export function Projects() {
  const { projects } = usePortfolio();

  // Highlighted projects first, original order preserved within each group.
  const sortedProjects = [...projects].sort(
    (a, b) => Number(b.highlight) - Number(a.highlight),
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading id="projects-heading" kicker="Projects" title="Things I've shipped." />

      <ol className="mt-16 space-y-10">
        {sortedProjects.map((project, index) => (
          <li key={project.id} className="sticky top-24">
            <motion.article
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-8 rounded-3xl border border-line bg-[#141414] p-7 shadow-[0_-12px_40px_rgba(0,0,0,0.45)] sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12"
            >
              <div className="flex flex-col">
                <div className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="chrome-text text-2xl font-semibold sm:text-3xl">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {project.role} · {project.year}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-medium text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{project.subtitle}</p>

                <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-neutral-300">
                  {project.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line px-3 py-1 text-xs text-neutral-400"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {project.link !== '' && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gradient-btn mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white"
                  >
                    Live Project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>

              <ProjectVisual project={project} />
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
}
