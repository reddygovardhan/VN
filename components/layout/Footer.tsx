import Link from "next/link";
import Container from "@/components/ui/Container";

const linkColumns = [
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Careers", href: "/careers" }
    ]
  },
  {
    title: "Services",
    items: [
      { label: "Govt Solutions", href: "/services#govt" },
      { label: "IT & Software", href: "/services#it" },
      { label: "Media", href: "/services#media" },
      { label: "Consultancy", href: "/services#consultancy" }
    ]
  },
  {
    title: "Quick Links",
    items: [
      { label: "Portfolio", href: "/portfolio" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-16 dark:border-slate-800 dark:bg-brand-darkBg">
      <Container className="mb-10">
        <Link
          href="/"
          className="inline-flex items-center dark:rounded-xl dark:bg-white/95 dark:px-3 dark:py-1.5"
          aria-label="Vijaya Nainika Consulting Home"
        >
          <img
            src="/images/vn-logo-new.png"
            alt="Vijaya Nainika Consulting Private Limited"
            className="h-10 w-auto sm:h-12"
          />
        </Link>
      </Container>

      <Container className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        {linkColumns.map((col) => (
          <div key={col.title}>
            <h3 className="font-heading text-base font-semibold">{col.title}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {col.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-brand-primary dark:hover:text-brand-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-heading text-base font-semibold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="leading-relaxed">
              #4-420, PNo 420, Prajay Homes, Masjeedpur, Aliabad, Devarayamjal,
              Shamirpet, Medchal Malkajgiri, Telangana, India-500078
            </li>
            <li>
              <a
                href="mailto:contact@vijayanainika.com"
                className="break-all transition hover:text-brand-primary dark:hover:text-brand-cyan"
              >
                contact@vijayanainika.com
              </a>
            </li>
            <li>
              <a
                href="https://www.vijayanainika.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-brand-primary dark:hover:text-brand-cyan"
              >
                www.vijayanainika.com
              </a>
            </li>
            <li>
              <a
                href="tel:+914048901234"
                className="transition hover:text-brand-primary dark:hover:text-brand-cyan"
              >
                +91 40 4890 1234
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-center text-sm text-slate-500 sm:flex-row sm:text-left dark:border-slate-800 dark:text-slate-400">
        <p>&copy; 2005 Vijayanainika Consulting Pvt Ltd. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/privacy-policy"
            className="transition hover:text-brand-primary dark:hover:text-brand-cyan"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-and-conditions"
            className="transition hover:text-brand-primary dark:hover:text-brand-cyan"
          >
            Terms &amp; Conditions
          </Link>
        </div>
      </Container>
    </footer>
  );
}
