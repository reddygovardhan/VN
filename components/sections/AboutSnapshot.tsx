import Section from "@/components/ui/Section";

const stats = [
  { value: "50+", label: "Projects" },
  { value: "10+", label: "Departments" },
  { value: "5+", label: "Years" }
];

export default function AboutSnapshot() {
  return (
    <Section id="about" className="" containerClassName="max-w-6xl">
      <div className="grid items-start gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl md:text-h2">About VNC</h2>
          <p className="mt-5 text-body text-slate-600 dark:text-slate-300">
            We combine policy awareness, technical depth, and delivery discipline
            to build measurable outcomes for government agencies and enterprise clients.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-700 dark:bg-brand-darkCard"
            >
              <p className="font-heading text-3xl font-bold text-brand-primary dark:text-brand-cyan">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
