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
    <section className={`px-6 py-24 ${className}`} {...rest}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
