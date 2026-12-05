import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Terms & Conditions | Vijayanainika Consulting Pvt Ltd.",
  description:
    "Terms and Conditions governing the use of www.vijayanainika.com and services provided by Vijayanainika Consulting Pvt Ltd."
};

const terms = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing or using www.vijayanainika.com, you agree to comply with and be bound by these Terms & Conditions and all applicable laws and regulations."
  },
  {
    title: "2. Scope of Services",
    body: "Information presented on this website regarding Government Solutions, IT & Software, Media, and Strategic Consultancy is for general informational purposes. Specific deliverables, timelines, and commercial terms are governed by formal written agreements or Statements of Work."
  },
  {
    title: "3. Intellectual Property",
    body: "All content, branding, graphics, layouts, and software materials published on www.vijayanainika.com are the intellectual property of Vijayanainika Consulting Pvt Ltd. unless otherwise stated, and may not be reproduced or redistributed without prior written consent."
  },
  {
    title: "4. Acceptable Use",
    body: "You agree not to misuse this website, attempt unauthorized access to servers or data, transmit malicious code, or use automated scraping tools that disrupt normal site operations."
  },
  {
    title: "5. Limitation of Liability",
    body: "Vijayanainika Consulting Pvt Ltd. strives to keep website information accurate and up to date, but provides the site on an 'as-is' basis and shall not be liable for any indirect or consequential damages arising from its use."
  },
  {
    title: "6. Governing Law & Contact",
    body: "These Terms & Conditions are governed by the laws of India, with jurisdiction in Hyderabad, Telangana. For legal or compliance inquiries, please email contact@vijayanainika.com."
  }
];

export default function TermsAndConditionsPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Please read these terms carefully before using www.vijayanainika.com or engaging with Vijayanainika Consulting Pvt Ltd."
      />

      <Section containerClassName="max-w-4xl">
        <div className="space-y-6">
          {terms.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <h2 className="font-heading text-xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-body text-slate-600 dark:text-slate-300">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Footer />
    </main>
  );
}
