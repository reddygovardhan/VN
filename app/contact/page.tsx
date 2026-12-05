import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageHero from "@/components/layout/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact Us | Vijaya Nainika Consulting Pvt. Ltd.",
  description:
    "Get in touch with Vijaya Nainika Consulting Pvt. Ltd. Reach us via our contact form, email at contact@vijayanainika.com, phone, or visit our Hyderabad office."
};

const contactCards = [
  {
    label: "Email Address",
    value: "contact@vijayanainika.com",
    href: "mailto:contact@vijayanainika.com"
  },
  {
    label: "Website",
    value: "www.vijayanainika.com",
    href: "https://www.vijayanainika.com",
    external: true
  },
  {
    label: "Phone Number",
    value: "+91 40 4890 1234",
    href: "tel:+914048901234"
  }
];

export default function ContactPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Contact Us"
        title="Let's Discuss Your Next Initiative"
        description="Connect with Vijaya Nainika Consulting Pvt. Ltd. for project proposals, government and enterprise partnerships, or career inquiries."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-brand-darkCard">
              <h2 className="font-heading text-h3">Contact Details</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Reach our team directly through any of the channels below.
              </p>

              <div className="mt-6 space-y-5">
                {contactCards.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0 dark:border-slate-800"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="mt-1 inline-block text-base font-semibold text-brand-primary hover:underline dark:text-brand-cyan"
                    >
                      {item.value}
                    </a>
                  </div>
                ))}

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Office Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    Vijayanainika Consulting Pvt Ltd.
                    <br />
                    #4-420, PNo 420, Prajay Homes, Masjeedpur, Aliabad,
                    <br />
                    Devarayamjal, Shamirpet, Medchal Malkajgiri,
                    <br />
                    Telangana, India-500078
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[linear-gradient(120deg,#0B3CFF,#6C5CE7,#00D4FF)] p-8 text-white shadow-lg">
              <h3 className="font-heading text-xl font-semibold">Office Hours</h3>
              <p className="mt-2 text-sm text-white/90">
                Monday – Friday: 9:30 AM – 6:30 PM IST
              </p>
              <p className="mt-1 text-sm text-white/90">
                Saturday – Sunday: Closed
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
