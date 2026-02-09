import Section from "@/components/ui/Section";

const testimonials = [
  {
    quote:
      "The platform modernization improved departmental workflows and citizen response times.",
    name: "Program Director",
    role: "State Initiative"
  },
  {
    quote:
      "VNC delivered high-quality execution with strong governance and reporting discipline.",
    name: "Operations Lead",
    role: "Public Sector Partner"
  },
  {
    quote:
      "A reliable consulting team with practical technical depth and clear accountability.",
    name: "CIO",
    role: "Enterprise Client"
  }
];

export default function Testimonials() {
  return (
    <Section>
      <div>
        <h2 className="text-center font-heading text-3xl md:text-h2">Testimonials</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <p className="text-body text-slate-600 dark:text-slate-300">"{item.quote}"</p>
              <p className="mt-6 font-heading text-base font-semibold">{item.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
