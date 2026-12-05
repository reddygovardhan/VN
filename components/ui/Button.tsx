import Link from "next/link";

type Variant = "primary" | "ghost" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-brand-primary text-white hover:bg-brand-secondary dark:bg-brand-secondary dark:text-white dark:hover:bg-brand-green",
  ghost:
    "border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-500 dark:text-slate-200 dark:hover:bg-slate-800",
  light:
    "bg-white text-brand-primary hover:bg-slate-100"
};

export default function Button({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
