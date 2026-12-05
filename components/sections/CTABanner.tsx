import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export default function CTABanner() {
  return (
    <Section className="py-20">
      <div
        id="contact"
        className="rounded-3xl bg-[linear-gradient(120deg,#0B3CFF,#6C5CE7,#00D4FF)] px-8 py-14 text-white shadow-2xl md:px-14"
      >
        <h2 className="font-heading text-3xl font-bold md:text-h2">Let&apos;s Build Your Next Project</h2>
        <p className="mt-4 max-w-2xl text-white/90">
          Discuss your requirements with our consulting and engineering teams.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/contact" variant="light">
            Contact
          </Button>
          <Button href="/contact" variant="ghost">
            Request Proposal
          </Button>
        </div>
      </div>
    </Section>
  );
}
