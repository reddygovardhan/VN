import Container from "@/components/ui/Container";

export default function Section({
  children,
  className = "",
  containerClassName = "",
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={`px-4 py-16 sm:px-6 md:py-24 ${className}`} {...rest}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
