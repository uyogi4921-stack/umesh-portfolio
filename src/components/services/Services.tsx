import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';

// TODO: move services content into src/data/portfolio.json once the
// schema grows a `services` collection.
const SERVICES = [
  {
    title: 'Full-Stack Product Development',
    description:
      'End-to-end web applications with Next.js, React, Supabase and PostgreSQL — from first wireframe to deployed product.',
  },
  {
    title: 'AI Product Building',
    description:
      'AI assistants, voice agents and AI-powered learning tools built with Claude, Gemini and careful prompt engineering.',
  },
  {
    title: 'Social Media & Digital Marketing',
    description:
      'Organic and paid growth, content strategy and brand management that turn reach into real customer inquiries.',
  },
  {
    title: 'Finance & Markets',
    description:
      'Market analysis, valuation fundamentals and SEBI-aligned investor education for the next generation of investors.',
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading id="services-heading" kicker="Services" title="What I do." />

      <ol className="mt-16">
        {SERVICES.map((service, index) => (
          <motion.li
            key={service.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group grid gap-4 border-t border-line py-10 last:border-b sm:grid-cols-[5rem_1fr] sm:gap-8 sm:py-12"
          >
            <span aria-hidden="true" className="chrome-text text-3xl font-semibold sm:text-4xl">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-12">
              <h3 className="text-xl font-medium text-white transition-colors duration-300 group-hover:text-neutral-100 sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-neutral-400 sm:mt-0 sm:text-right">
                {service.description}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
