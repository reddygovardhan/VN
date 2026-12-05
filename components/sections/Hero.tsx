import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center overflow-hidden px-6 py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,#2B939B22,transparent_40%),radial-gradient(circle_at_bottom_left,#209A6522,transparent_40%)]" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary dark:text-brand-cyan">
            Enterprise Digital Partner
          </p>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-tight md:text-h1">
            Transforming Governance and Businesses with Precision Technology
          </h1>
          <p className="mt-6 max-w-xl text-body text-slate-600 dark:text-slate-300">
            Vijaya Nainika Consulting delivers government solutions, IT services,
            media capabilities, and strategic consultancy across Telangana and beyond.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#services">Explore Services</Button>
            <Button href="#contact" variant="ghost">
              Request Proposal
            </Button>
          </div>
        </div>

        <div className="animate-float rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-brand-darkCard">
          {/* p-8 is removed from the above div  */}
          {/* <div className="h-[360px] rounded-2xl bg-[linear-gradient(120deg,#0B3CFF33,#00D4FF33,#6C5CE733)] p-6"> */}
            <div><img src="/images/hero-image.png" alt="Hero Image" className="w-full h-full object-cover rounded-xl" /></div>
            {/* <div className="grid h-full grid-cols-3 gap-4">
              <div className="rounded-xl bg-white/70 dark:bg-slate-900/70" />
              <div className="rounded-xl bg-white/50 dark:bg-slate-800/70" />
              <div className="rounded-xl bg-white/80 dark:bg-slate-900/80" />
              <div className="col-span-2 rounded-xl bg-white/60 dark:bg-slate-900/70" />
              <div className="rounded-xl bg-white/70 dark:bg-slate-800/70" />
              <div className="rounded-xl bg-white/90 dark:bg-slate-900/80" />
              <div className="col-span-2 rounded-xl bg-white/70 dark:bg-slate-800/70" />
            </div> */}
          </div>
        {/* </div> */}
      </div>
    </section>
  );
}
