import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About Us | Vijaya Nainika Consulting Pvt. Ltd.",
  description:
    "Learn about Vijaya Nainika Consulting, our mission, leadership principles, and digital transformation capabilities."
};

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "10+", label: "Govt Departments" },
  { value: "5+", label: "Years of Impact" },
  { value: "99.9%", label: "Platform Uptime" }
];

const values = [
  {
    title: "Governance & Accountability",
    description:
      "Every engagement follows transparent milestones, audit-ready documentation, and measurable public or enterprise outcomes."
  },
  {
    title: "Precision Engineering",
    description:
      "We architect resilient web platforms, integrations, and analytics systems designed for high-volume institutional workloads."
  },
  {
    title: "Citizen & User First",
    description:
      "Technology only succeeds when people can use it effortlessly. We design accessible, intuitive experiences for every stakeholder."
  },
  {
    title: "Long-Term Partnership",
    description:
      "From policy advisory and procurement readiness to post-launch operations, we stay committed across the full program lifecycle."
  }
];

export default function AboutPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="About VNC"
        title="Bridging Policy, Strategy, and Precision Technology"
        description="Vijaya Nainika Consulting Pvt. Ltd. partners with government bodies and forward-thinking enterprises across Telangana and India to modernize operations and deliver measurable impact."
      />

      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl md:text-h2">Who We Are</h2>
            <p className="mt-5 text-body text-slate-600 dark:text-slate-300">
              Founded with a clear mandate to elevate public-sector and enterprise execution,
              Vijaya Nainika Consulting combines domain understanding in governance with modern
              software engineering, strategic media, and management consultancy.
            </p>
            <p className="mt-4 text-body text-slate-600 dark:text-slate-300">
              Our multidisciplinary teams work closely with department heads, program directors,
              and enterprise CIOs to turn complex operational mandates into reliable digital systems.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/services">Explore Services</Button>
              <Button href="/contact" variant="ghost">
                Get in Touch
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-700 dark:bg-brand-darkCard"
              >
                <p className="font-heading text-3xl font-bold text-brand-primary dark:text-brand-cyan">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white/60 dark:bg-slate-950/30">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-brand-darkCard">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary dark:text-brand-cyan">
              Our Mission
            </p>
            <h3 className="mt-3 font-heading text-h3">
              Enable Institutions to Deliver Faster, Smarter, and Transparently
            </h3>
            <p className="mt-4 text-body text-slate-600 dark:text-slate-300">
              We simplify complex institutional workflows through secure software, data-driven
              governance dashboards, and cohesive public communication strategies.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-brand-darkCard">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary dark:text-brand-cyan">
              Our Vision
            </p>
            <h3 className="mt-3 font-heading text-h3">
              A Trusted Digital Partner for Governance and Enterprise Growth
            </h3>
            <p className="mt-4 text-body text-slate-600 dark:text-slate-300">
              To set the benchmark for reliability, technical clarity, and execution discipline
              across public-sector modernization and enterprise transformation programs.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="text-center">
          <h2 className="font-heading text-3xl md:text-h2">Core Values</h2>
          <p className="mx-auto mt-4 max-w-2xl text-body text-slate-600 dark:text-slate-300">
            The principles that guide our consulting, engineering, and delivery teams every day.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((val) => (
            <article
              key={val.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <h3 className="font-heading text-xl font-semibold">{val.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {val.description}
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
