import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export default function GovernmentHighlight() {
  return (
    <Section>
      <div id="projects" className="grid items-center gap-10 md:grid-cols-2">
        <div className="h-[320px] rounded-3xl bg-[linear-gradient(140deg,#0B3CFF,#00D4FF)] p-6 shadow-xl">
          <div className="h-full rounded-2xl border border-white/30 bg-black/15" />
        </div>

        <div>
          <h2 className="font-heading text-3xl md:text-h2">Government Projects</h2>
          <p className="mt-5 text-body text-slate-600 dark:text-slate-300">
            Featured implementation of integrated citizen service operations with
            measurable reductions in process turnaround and higher departmental visibility.
          </p>
          <div className="mt-7">
            <Button href="#portfolio">View Project Cases</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
