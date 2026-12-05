import Section from "@/components/ui/Section";
import type { Testimonial } from "@/types/contentful";

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Section>
      <div>
        <h2 className="text-center font-heading text-3xl md:text-h2">Testimonials</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <p className="text-body text-slate-600 dark:text-slate-300">"{item.content}"</p>
              <p className="mt-6 font-heading text-base font-semibold">{item.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {item.designation ?? item.company}
              </p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
