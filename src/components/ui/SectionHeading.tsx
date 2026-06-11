import { motion } from 'framer-motion';

interface SectionHeadingProps {
  kicker: string;
  title: string;
  id?: string;
}

export function SectionHeading({ kicker, title, id }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted">{kicker}</p>
      <h2
        id={id}
        className="chrome-text mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
    </motion.div>
  );
}
