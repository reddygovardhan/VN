import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { getFeaturedProjects } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Projects | Vijaya Nainika Consulting Pvt. Ltd.",
  description:
    "Explore key government, enterprise software, and media transformation projects delivered by Vijaya Nainika Consulting."
};

const additionalProjects = [
  {
    id: "proj-4",
    title: "District Grievance & SLA Tracker",
    category: "Government Platform",
    status: "Delivered",
    impact: "42% faster resolution turnaround across municipal zones",
    description:
      "End-to-end citizen complaint routing, escalation alerts, and real-time officer performance dashboards."
  },
  {
    id: "proj-5",
    title: "Procurement & Tender Workflow Portal",
    category: "Consultancy & IT",
    status: "In Production",
    impact: "100% digital audit trail for vendor evaluations",
    description:
      "Structured bid evaluation, compliance checklists, and automated approval workflows for public agencies."
  },
  {
    id: "proj-6",
    title: "Statewide Public Outreach Analytics",
    category: "Media & Analytics",
    status: "Delivered",
    impact: "3.2M+ citizen engagements tracked across channels",
    description:
      "Unified campaign monitoring, regional messaging distribution, and sentiment reporting."
  }
];

export default async function ProjectsPage() {
  const featured = await getFeaturedProjects();

  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Our Projects"
        title="Delivering High-Impact Digital Initiatives"
        description="A closer look at the platforms, enterprise systems, and public-sector modernization programs engineered and managed by our teams."
      />

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl md:text-h2">Featured Programs</h2>
            <p className="mt-3 max-w-2xl text-body text-slate-600 dark:text-slate-300">
              Flagship engagements spanning e-governance, enterprise ERP, and strategic communications.
            </p>
          </div>
          <Button href="/portfolio" variant="ghost">
            View Full Portfolio
          </Button>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {featured.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <div
                className="h-44 bg-cover bg-center bg-[linear-gradient(125deg,#0B3CFF66,#6C5CE766,#00D4FF66)]"
                style={
                  project.imageUrl
                    ? { backgroundImage: `url(${project.imageUrl})` }
                    : undefined
                }
              />
              <div className="p-6">
                <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary dark:bg-brand-cyan/15 dark:text-brand-cyan">
                  {project.category}
                </span>
                <h3 className="mt-4 font-heading text-h3">{project.title}</h3>
                {project.description && (
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                )}
                {project.client && (
                  <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Client: {project.client}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-white/60 dark:bg-slate-950/30">
        <h2 className="font-heading text-3xl md:text-h2">Recent Implementations</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {additionalProjects.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary dark:text-brand-cyan">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
              <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200">
                Impact: {item.impact}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <CTABanner />
      <Footer />
    </main>
  );
}
