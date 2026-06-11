import { usePortfolio } from '../../hooks/usePortfolio';
import { SectionHeading } from '../ui/SectionHeading';

export function Testimonials() {
  const { testimonials } = usePortfolio();

  // The whole section disappears until real testimonials exist in the JSON.
  if (testimonials.length === 0) {
    return null;
  }

  // The track is rendered twice so the -50% translation loops seamlessly.
  const loop = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="testimonials-heading" kicker="Testimonials" title="Kind words." />
      </div>

      <div className="marquee mt-16" aria-label="Testimonials carousel">
        <div className="marquee-track flex w-max gap-6">
          {loop.map((testimonial, index) => (
            <figure
              key={`${testimonial.name}-${index}`}
              aria-hidden={index >= testimonials.length}
              className="w-[20rem] shrink-0 rounded-3xl border border-line bg-card p-7 sm:w-[24rem]"
            >
              <blockquote className="text-sm font-light leading-relaxed text-neutral-300">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-5">
                <p className="text-sm font-medium text-white">{testimonial.name}</p>
                <p className="text-xs text-muted">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
