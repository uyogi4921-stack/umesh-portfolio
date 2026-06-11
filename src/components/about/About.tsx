import { motion } from 'framer-motion';
import { usePortfolio } from '../../hooks/usePortfolio';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  const { profile, education } = usePortfolio();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <SectionHeading id="about-heading" kicker="About" title="Code, business & AI." />

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 space-y-5 border-l border-line pl-5"
          >
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-muted">Based in</dt>
              <dd className="mt-1 text-sm text-neutral-200">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-muted">Experience</dt>
              <dd className="mt-1 text-sm text-neutral-200">
                {profile.yearsOfExperience} years shipping products
              </dd>
            </div>
            {education.map((item) => (
              <div key={item.school}>
                <dt className="text-xs uppercase tracking-[0.25em] text-muted">Education</dt>
                <dd className="mt-1 text-sm text-neutral-200">
                  {item.degree}
                  <span className="block text-muted">
                    {item.school} · {item.period}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="self-center"
        >
          <p className="text-lg font-light leading-relaxed text-neutral-300 sm:text-xl [overflow-wrap:normal] [word-break:normal]">
            {profile.bio}
          </p>
          <p className="mt-6 text-sm uppercase tracking-[0.25em] text-muted">
            {profile.specialization}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
