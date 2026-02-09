import Section from "@/components/ui/Section";

const clients = [
  "Govt Dept A",
  "Municipal Board",
  "Public Utility",
  "Infra Group",
  "Tech Partner",
  "Enterprise Client"
];

export default function ClientsCarousel() {
  const strip = [...clients, ...clients];

  return (
    <Section className="py-16">
      <div>
        <h2 className="text-center font-heading text-3xl md:text-h2">Trusted by Clients</h2>
        <div className="mt-10 h-[120px] overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-brand-darkCard">
          <div className="flex h-full min-w-max items-center gap-6 px-6 animate-marquee">
            {strip.map((name, index) => (
              <div
                key={`${name}-${index}`}
                className="flex h-16 w-44 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
