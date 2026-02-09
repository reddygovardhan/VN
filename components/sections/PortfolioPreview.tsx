import Section from "@/components/ui/Section";

const items = [
  { title: "Smart Citizen Desk", category: "Government Platform" },
  { title: "Integrated ERP Suite", category: "Enterprise Software" },
  { title: "Campaign Operations Hub", category: "Media & Analytics" }
];

export default function PortfolioPreview() {
  return (
    <Section className="bg-white/60 dark:bg-slate-950/30">
      <div id="portfolio">
        <h2 className="font-heading text-3xl md:text-h2">Portfolio Preview</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <div className="h-48 bg-[linear-gradient(125deg,#0B3CFF66,#6C5CE766,#00D4FF66)]" />
              <div className="p-6">
                <h3 className="font-heading text-h3">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.category}</p>
                <a href="#" className="mt-4 inline-block text-sm font-semibold text-brand-primary dark:text-brand-cyan">
                  View Case
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
