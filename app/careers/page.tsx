import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageHero from "@/components/layout/PageHero";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Careers | Vijaya Nainika Consulting Pvt. Ltd.",
  description:
    "Join Vijaya Nainika Consulting. Explore open roles in software engineering, governance consulting, design, and program delivery."
};

const benefits = [
  {
    title: "Meaningful Public & Enterprise Impact",
    description:
      "Work on platforms that serve citizens, modernize departments, and power enterprise operations."
  },
  {
    title: "Ownership & Growth",
    description:
      "Collaborate directly with architects, analysts, and leadership in a high-trust environment."
  },
  {
    title: "Modern Engineering Stack",
    description:
      "Build with TypeScript, Next.js, cloud-native APIs, and modern analytics tooling."
  }
];

const openings = [
  {
    title: "Full-Stack Software Engineer",
    department: "IT & Software",
    location: "Hyderabad (Hybrid)",
    type: "Full-Time",
    summary:
      "Design and build scalable web applications, REST/GraphQL integrations, and admin dashboards using Next.js, React, and Node.js."
  },
  {
    title: "Business Analyst — e-Governance",
    department: "Govt Solutions",
    location: "Hyderabad (On-site / Hybrid)",
    type: "Full-Time",
    summary:
      "Translate departmental workflows and policy requirements into clear functional specifications, user journeys, and UAT plans."
  },
  {
    title: "UI/UX Product Designer",
    department: "IT & Media",
    location: "Hyderabad (Hybrid)",
    type: "Full-Time",
    summary:
      "Craft accessible, clean interfaces and design systems for citizen portals and enterprise analytics consoles."
  },
  {
    title: "Program & Delivery Coordinator",
    department: "Consultancy",
    location: "Hyderabad",
    type: "Full-Time",
    summary:
      "Coordinate project milestones, stakeholder reviews, and compliance reporting across multi-disciplinary delivery teams."
  }
];

export default function CareersPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Careers at VNC"
        title="Build Technology That Matters"
        description="We are looking for curious engineers, thoughtful analysts, and execution-focused leaders to help shape digital governance and enterprise platforms."
      />

      <Section>
        <div className="text-center">
          <h2 className="font-heading text-3xl md:text-h2">Why Work With Us</h2>
          <p className="mx-auto mt-4 max-w-2xl text-body text-slate-600 dark:text-slate-300">
            At Vijaya Nainika Consulting, you solve real-world operational challenges with clarity and craft.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <h3 className="font-heading text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-white/60 dark:bg-slate-950/30">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl md:text-h2">Open Positions</h2>
            <p className="mt-3 max-w-2xl text-body text-slate-600 dark:text-slate-300">
              Explore current opportunities or send your resume to{" "}
              <a
                href="mailto:contact@vijayanainika.com"
                className="font-semibold text-brand-primary hover:underline dark:text-brand-cyan"
              >
                contact@vijayanainika.com
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {openings.map((role) => (
            <article
              key={role.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:text-brand-cyan">
                  <span>{role.department}</span>
                  <span>•</span>
                  <span>{role.type}</span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-semibold">{role.title}</h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {role.location}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {role.summary}
                </p>
              </div>

              <div className="mt-6">
                <Button href="/contact">Apply Now</Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Footer />
    </main>
  );
}
