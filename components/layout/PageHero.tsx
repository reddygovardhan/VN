import Container from "@/components/ui/Container";

export default function PageHero({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 px-6 py-20 dark:border-slate-800">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,#2B939B22,transparent_40%),radial-gradient(circle_at_bottom_left,#209A6522,transparent_40%)]" />
      <Container className="relative">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary dark:text-brand-cyan">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold leading-tight md:text-h1">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-body text-slate-600 dark:text-slate-300">
          {description}
        </p>
      </Container>
    </section>
  );
}
