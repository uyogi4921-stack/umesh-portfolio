import { motion } from 'framer-motion';
import { usePortfolio } from '../../hooks/usePortfolio';
import { SectionHeading } from '../ui/SectionHeading';

const MAX_HIGHLIGHTS = 3;

export function Experience() {
  const { experience } = usePortfolio();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading id="experience-heading" kicker="Experience" title="Where I've worked." />

      <ol className="mt-16">
        {experience.map((item, index) => (
          <motion.li
            key={`${item.company}-${item.role}`}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-6 border-t border-line py-10 last:border-b sm:grid-cols-[5rem_1fr_auto] sm:gap-8 sm:py-12"
          >
            <span aria-hidden="true" className="chrome-text text-3xl font-semibold sm:text-4xl">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div>
              <h3 className="text-xl font-medium text-white sm:text-2xl">
                {item.company} <span className="text-muted">— {item.role}</span>
              </h3>
              <p className="mt-1 text-sm text-muted">{item.location}</p>
              <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-neutral-300">
                {item.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {item.highlights.slice(0, MAX_HIGHLIGHTS).map((highlight) => (
                  <li
                    key={highlight}
                    className="flex max-w-2xl gap-3 text-sm font-light leading-relaxed text-neutral-400"
                  >
                    <span aria-hidden="true" className="mt-[0.55em] h-px w-4 shrink-0 bg-neutral-600" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <span className="self-start justify-self-start rounded-full border border-line bg-card px-4 py-1.5 font-mono text-xs tracking-tight text-neutral-300 sm:justify-self-end">
              {item.period}
            </span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
