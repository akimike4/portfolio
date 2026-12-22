const flow = [
  { label: "Route", detail: "GET /projects" },
  { label: "Controller", detail: "ProjectController" },
  { label: "Model", detail: "Project::query()" },
  { label: "Database", detail: "projects table" },
];

export default function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="dashboard-shell relative rounded-2xl border border-white/15 bg-[#101c30]/90 p-4 shadow-xl sm:p-5">
        <div className="mb-4 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs text-white/50">laravel-request-flow</span>
          <span className="ml-auto text-[10px] font-medium text-white/35">HOW IT WORKS</span>
        </div>

        <div className="mb-4 rounded-xl border border-white/[0.06] bg-white/[0.07] p-4">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-signal">Laravel application</p>
          <p className="mt-2 font-display text-xl font-semibold text-white">A request becomes a useful response.</p>
          <p className="mt-2 text-xs leading-5 text-white/55">
            Routes receive the request, controllers coordinate the logic, and models read or write application data.
          </p>
        </div>

        <div className="mb-4 space-y-2">
          {flow.map((step, index) => (
            <div key={step.label} className="flex items-center gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-[10px] font-semibold text-white/60">
                {index + 1}
              </span>
              <div className="flex-1 rounded-xl border border-white/[0.06] bg-white/[0.07] px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.12em] text-white/40">{step.label}</p>
                <p className="mt-1 font-mono text-xs text-white/80">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl border border-emerald-400/15 bg-emerald-400/[0.07] px-3 py-2.5">
          <span className="text-xs text-white/65">Response</span>
          <span className="font-mono text-xs text-emerald-300">200 OK · JSON / View</span>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-white/40">A simple view of a Laravel application flow</p>
    </div>
  );
}
