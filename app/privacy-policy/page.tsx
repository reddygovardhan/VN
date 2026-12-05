import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Privacy Policy | Vijayanainika Consulting Pvt Ltd.",
  description:
    "Privacy Policy for Vijayanainika Consulting Pvt Ltd. (www.vijayanainika.com) explaining how we collect, use, and protect your information."
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you interact with www.vijayanainika.com, submit a contact inquiry, or apply for a role, we may collect personal details you voluntarily provide such as your full name, email address, phone number, organization name, and message content."
  },
  {
    title: "2. How We Use Information",
    body: "We use the information you provide solely to respond to business inquiries, prepare project proposals, evaluate career applications, deliver contracted consulting and technology services, and improve website reliability and security."
  },
  {
    title: "3. Data Protection & Retention",
    body: "Vijayanainika Consulting Pvt Ltd. applies appropriate administrative, technical, and organizational safeguards to protect personal data against unauthorized access, disclosure, or loss. We retain inquiry records only as long as necessary for business communication or legal compliance."
  },
  {
    title: "4. Third-Party Sharing",
    body: "We do not sell, rent, or trade your personal information. Data may be shared only with trusted infrastructure or service providers operating under confidentiality obligations, or when required by applicable Indian law or government regulation."
  },
  {
    title: "5. Cookies & Analytics",
    body: "Our website may store lightweight browser preferences (such as dark/light theme selection) in local storage to enhance your browsing experience."
  },
  {
    title: "6. Contact Us",
    body: "If you have questions about this Privacy Policy or wish to request access, correction, or deletion of your personal information, please contact us at contact@vijayanainika.com or write to Vijayanainika Consulting Pvt Ltd., #4-420, PNo 420, Prajay Homes, Masjeedpur, Aliabad, Devarayamjal, Shamirpet, Medchal Malkajgiri, Telangana, India-500078."
  }
];

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Vijayanainika Consulting Pvt Ltd. is committed to respecting and protecting your privacy across www.vijayanainika.com."
      />

      <Section containerClassName="max-w-4xl">
        <div className="space-y-6">
          {sections.map((item) => (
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
