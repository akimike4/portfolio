import HeroDashboard from "./HeroDashboard";

export default function Hero() {
  return (
    <section id="hero" className="hero-bg relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28 text-white">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="mb-5 text-sm font-medium text-signal">PHP Laravel Developer</p>
          <h1 className="font-display max-w-3xl text-5xl font-bold leading-[1.08] sm:text-6xl">
            I build practical web applications for real workflows.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
            I work with PHP, Laravel, databases and frontend tools to turn business requirements into maintainable systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-signal px-6 py-3 font-semibold text-ink transition hover:brightness-110">
              View projects
            </a>
            <a href="#contact" className="rounded-full border border-white/25 px-6 py-3 font-semibold transition hover:bg-white/10">Contact me</a>
          </div>
        </div>
        <HeroDashboard />
      </div>
    </section>
  );
}
