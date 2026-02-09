import Section from "@/components/ui/Section";

const services = [
  {
    title: "Govt Solutions",
    description:
      "Digitization, workflow automation, and citizen-centric service platforms."
  },
  {
    title: "IT & Software",
    description:
      "Scalable web systems, integrations, dashboards, and secure architecture."
  },
  {
    title: "Media",
    description:
      "Strategic communication, creative production, and public messaging systems."
  },
  {
    title: "Consultancy",
    description:
      "Advisory support for policy execution, procurement, and modernization programs."
  }
];

export default function Services() {
  return (
    <Section className="bg-white/60 dark:bg-slate-950/30">
      <div id="services">
        <h2 className="text-center font-heading text-3xl md:text-h2">Our Services</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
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
