import Section from "@/components/ui/Section";
import type { Service } from "@/types/contentful";

export default function Services({ services }: { services: Service[] }) {
  return (
    <Section className="bg-white/60 dark:bg-slate-950/30">
      <div id="services">
        <h2 className="text-center font-heading text-3xl md:text-h2">Our Services</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-xl dark:bg-gray-900"
            >
              <h3 className="font-heading text-h3">{service.title}</h3>
              <p className="mt-4 text-body text-slate-600 dark:text-slate-300">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
