import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export default function GovernmentHighlight() {
  return (
    <Section>
      <div id="projects" className="grid items-center gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-brand-darkCard">
          <img
            src="/images/project-citizen-desk.jpg"
            alt="Integrated government citizen service platform"
            className="h-[260px] w-full object-cover sm:h-[320px]"
          />
        </div>

        <div>
          <h2 className="font-heading text-3xl md:text-h2">Government Projects</h2>
          <p className="mt-5 text-body text-slate-600 dark:text-slate-300">
            Featured implementation of integrated citizen service operations with
            measurable reductions in process turnaround and higher departmental visibility.
          </p>
          <div className="mt-7">
            <Button href="/projects">View Project Cases</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
