import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { getServices } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Services | Vijaya Nainika Consulting Pvt. Ltd.",
  description:
    "Explore VNC's core capabilities across Government Solutions, IT & Software, Media, and Strategic Consultancy."
};

const serviceDetails: Record<
  string,
  { anchor: string; highlights: string[] }
> = {
  govt: {
    anchor: "govt",
    highlights: [
      "E-Governance Portals & Citizen Desks",
      "Departmental Workflow Digitization",
      "Grievance Redressal & SLA Tracking",
      "MIS Dashboards & Compliance Reporting"
    ]
  },
  it: {
    anchor: "it",
    highlights: [
      "Custom Web & Enterprise Applications",
      "API Integrations & Data Pipelines",
      "Cloud Architecture & Security Hardening",
      "Dedicated Maintenance & Managed Support"
    ]
  },
  media: {
    anchor: "media",
    highlights: [
      "Public Outreach & Awareness Campaigns",
      "Digital Media & Brand Positioning",
      "Creative Production & Visual Storytelling",
      "Campaign Analytics & Sentiment Insights"
    ]
  },
  consultancy: {
    anchor: "consultancy",
    highlights: [
      "Program Management Unit (PMU) Advisory",
      "RFP Preparation & Procurement Support",
      "Digital Transformation Roadmaps",
      "Process Re-engineering & Capacity Building"
    ]
  }
};

const processSteps = [
  {
    step: "01",
    title: "Discovery & Alignment",
    description:
      "We map institutional goals, policy constraints, and technical dependencies with key stakeholders."
  },
  {
    step: "02",
    title: "Architecture & Blueprint",
    description:
      "Clear system design, milestone planning, and security-first specifications before a single line of code."
  },
  {
    step: "03",
    title: "Agile Delivery",
    description:
      "Iterative builds with transparent demos, QA validation, and stakeholder sign-offs at every stage."
  },
  {
    step: "04",
    title: "Launch & Scale",
    description:
      "Smooth rollout, team onboarding, monitoring, and continuous optimization for long-term reliability."
  }
];

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Our Services"
        title="Integrated Solutions for Governance and Enterprise"
        description="From mission-critical government platforms to scalable enterprise software, strategic media, and advisory services—we deliver end-to-end execution."
      />

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => {
            const key = service.category?.toLowerCase() ?? "";
            const detail = serviceDetails[key];

            return (
              <article
                key={service.id}
                id={detail?.anchor}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-brand-darkCard"
              >
                <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-cyan/15 dark:text-brand-cyan">
                  {service.category ?? "Capability"}
                </span>
                <h2 className="mt-4 font-heading text-h3">{service.title}</h2>
                <p className="mt-3 text-body text-slate-600 dark:text-slate-300">
                  {service.description}
                </p>

                {detail?.highlights && (
                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {detail.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-primary dark:bg-brand-cyan" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6">
                  <Button href="/contact" variant="ghost">
                    Discuss {service.title}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section className="bg-white/60 dark:bg-slate-950/30">
        <div className="text-center">
          <h2 className="font-heading text-3xl md:text-h2">How We Deliver</h2>
          <p className="mx-auto mt-4 max-w-2xl text-body text-slate-600 dark:text-slate-300">
            A structured, accountable delivery framework tailored for public and private sector mandates.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <span className="font-heading text-2xl font-bold text-brand-primary dark:text-brand-cyan">
                {item.step}
              </span>
              <h3 className="mt-3 font-heading text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CTABanner />
      <Footer />
    </main>
  );
}
