import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { SectionHeading } from '@/features/portfolio/components/ui/SectionHeading';
import { testimonials } from '@/features/portfolio/data/content';
import { EASE_OUT } from '@/features/portfolio/lib/motion';
import { cn, pad } from '@/features/portfolio/lib/utils';

/**
 * Editorial testimonial carousel. Renders nothing while `testimonials`
 * is empty — never placeholder reviews.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const t = testimonials[index];

  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + testimonials.length) % testimonials.length);
  };

  if (!t) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="section-pad relative overflow-hidden"
    >
      <div className="container-page">
        <SectionHeading
          id="testimonials-title"
          index="09"
          eyebrow="Kind words"
          title={"Words From People\nI've *Worked With*"}
        />

        <div
          className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-16"
          aria-roledescription="carousel"
        >
          <Quote className="hidden size-20 text-violet/60 lg:block" strokeWidth={1} aria-hidden />
          <div>
            <div className="relative min-h-[16rem] sm:min-h-[14rem]" aria-live="polite">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.6, ease: EASE_OUT }}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${testimonials.length}`}
                >
                  <blockquote className="font-serif text-[clamp(1.6rem,3.4vw,2.9rem)] leading-[1.18] text-balance text-fg/95">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-10 flex items-center gap-4">
                    {t.avatar ? (
                      <img
                        src={t.avatar}
                        alt=""
                        width={52}
                        height={52}
                        loading="lazy"
                        className="size-13 rounded-full object-cover"
                      />
                    ) : (
                      <span className="grid size-13 place-items-center rounded-full border border-line-strong bg-ink-800 font-medium">
                        {t.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .slice(0, 2)}
                      </span>
                    )}
                    <div>
                      <p className="font-medium">{t.name}</p>
                      <p className="text-sm text-muted">
                        {t.designation}, {t.organization}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {testimonials.length > 1 && (
              <div className="mt-12 flex items-center gap-6 border-t border-line pt-6">
                <span className="font-mono text-sm text-muted">
                  {pad(index + 1)} <span className="text-subtle">/ {pad(testimonials.length)}</span>
                </span>
                <div className="flex flex-1 gap-1.5">
                  {testimonials.map((_, i) => (
                    <span
                      key={i}
                      className={cn(
                        'h-px flex-1 transition-colors duration-500',
                        i === index ? 'bg-fg' : 'bg-line-strong',
                      )}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      go(-1);
                    }}
                    aria-label="Previous testimonial"
                    className="grid size-12 place-items-center rounded-full border border-line transition-colors hover:bg-white/5"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      go(1);
                    }}
                    aria-label="Next testimonial"
                    className="grid size-12 place-items-center rounded-full border border-line transition-colors hover:bg-white/5"
                  >
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
