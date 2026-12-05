import Section from "@/components/ui/Section";
import type { Project } from "@/types/contentful";

export default function PortfolioPreview({ projects }: { projects: Project[] }) {
  return (
    <Section className="bg-white/60 dark:bg-slate-950/30">
      <div id="portfolio">
        <h2 className="font-heading text-3xl md:text-h2">Portfolio Preview</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {projects.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <div
                className="h-48 bg-cover bg-center bg-[linear-gradient(125deg,#122D5166,#2B939B66,#209A6566)]"
                style={item.imageUrl ? { backgroundImage: `url(${item.imageUrl})` } : undefined}
              />
              <div className="p-6">
                <h3 className="font-heading text-h3">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.category}</p>
                <a href="/portfolio" className="mt-4 inline-block text-sm font-semibold text-brand-primary dark:text-brand-cyan">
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
