import Container from "@/components/ui/Container";

const columns = {
  Company: ["About", "Projects", "Careers", "Blog"],
  Services: ["Govt Solutions", "IT & Software", "Media", "Consultancy"],
  "Quick Links": ["Portfolio", "Clients", "Testimonials", "Contact"],
  Contact: ["Hyderabad, Telangana", "hello@vncindia.com", "+91 90000 00000"]
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-16 dark:border-slate-800 dark:bg-brand-darkBg">
      <Container className="grid gap-10 md:grid-cols-4">
        {Object.entries(columns).map(([title, items]) => (
          <div key={title}>
            <h3 className="font-heading text-base font-semibold">{title}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </footer>
  );
}
