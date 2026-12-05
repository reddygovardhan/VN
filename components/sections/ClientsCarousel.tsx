import Section from "@/components/ui/Section";
import type { Client } from "@/types/contentful";

export default function ClientsCarousel({ clients }: { clients: Client[] }) {
  const strip = [...clients, ...clients];

  return (
    <Section className="py-16">
      <div>
        <h2 className="text-center font-heading text-3xl md:text-h2">Trusted by Clients</h2>
        <div className="mt-10 h-[120px] overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-brand-darkCard">
          <div className="flex h-full min-w-max items-center gap-6 px-6 animate-marquee">
            {strip.map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className="flex h-16 min-w-[190px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-slate-100 px-5 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {client.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
