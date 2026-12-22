import HeroDashboard from "./HeroDashboard";

export default function Hero() {
  return (
    <section id="hero" className="hero-bg relative flex min-h-screen items-center overflow-hidden px-6 pb-24 pt-28 text-white">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-white/80 backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-signal" />
            </span>
            Available for web, data and automation work
          </p>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-signal">Full-Stack Developer · Data Analyst</p>
          <h1 className="font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            Building useful systems from{" "}
            <span className="hero-gradient-text">data to interface.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
            I turn raw data and business requirements into web apps, automations and Power BI dashboards people actually use.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-semibold text-ink shadow-lg shadow-signal/10 transition hover:-translate-y-0.5 hover:brightness-110">
              Explore my work
              <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
            </a>
            <a href="#contact" className="rounded-full border border-white/25 bg-white/[0.04] px-6 py-3 font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10">Let&apos;s talk</a>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6">
            <div>
              <p className="font-display text-2xl font-bold text-white">4K+</p>
              <p className="mt-1 text-xs leading-5 text-white/45">participant records managed</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">2</p>
              <p className="mt-1 text-xs leading-5 text-white/45">industry internships</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">6</p>
              <p className="mt-1 text-xs leading-5 text-white/45">professional certifications</p>
            </div>
          </div>
        </div>
        <HeroDashboard />
      </div>
    </section>
  );
}
