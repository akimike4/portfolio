import Image from "next/image";

const bars = [38, 52, 44, 68, 60, 82, 74, 92];
const kpis = [["4,000+", "Participant records"], ["2", "Internships"], ["6", "Certifications"]];

export default function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="dashboard-shell relative rounded-2xl border border-white/15 bg-[#101c30]/90 p-4 shadow-xl sm:p-5">
        <div className="mb-4 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs text-white/50">training-performance-dashboard</span>
          <span className="ml-auto text-[10px] font-medium text-white/35">PROJECT PREVIEW</span>
        </div>

        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.07] p-3">
          <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-signal/70">
            <Image src="/profile.jpg" alt="Lukman Norhakim Zainal" fill sizes="56px" className="object-cover" priority />
          </div>
          <div className="min-w-0">
            <p className="truncate font-display font-semibold text-white">Lukman Norhakim Zainal</p>
            <p className="text-xs text-white/60">PHP Laravel Developer</p>
          </div>
          <span className="ml-auto hidden rounded-full border border-white/10 px-2 py-1 text-[10px] text-white/45 sm:inline">2026</span>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2">
          {kpis.map(([v, l]) => (
            <div key={l} className="rounded-xl border border-white/[0.06] bg-white/[0.07] p-3">
              <p className="font-display text-xl font-bold text-signal">{v}</p>
              <p className="text-[11px] leading-tight text-white/60">{l}</p>
            </div>
          ))}
        </div>

        <div className="mb-4 rounded-2xl border border-white/[0.06] bg-white/[0.07] p-3">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-white/80">Training demand</p>
              <p className="text-[10px] text-white/40">Monthly participant volume</p>
            </div>
            <span className="text-[10px] text-emerald-300">Power BI</span>
          </div>
          <div className="flex h-28 items-end gap-2" aria-hidden="true">
            {bars.map((h, i) => (
              <span key={i} className="bar flex-1 rounded-t"
                style={{ height: `${h}%`, background: i === 7 ? "#f2c811" : "#4f86ff", animationDelay: `${i * 70}ms` }} />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-white/80">
          {["Google Sheets", "SharePoint", "Power BI model", "Dashboard"].map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              {i > 0 && <span className="text-signal" aria-hidden="true">&gt;</span>}
              <span className="rounded-full border border-white/20 px-2.5 py-1">{s}</span>
            </span>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-white/40">A preview of my Power BI work</p>
    </div>
  );
}
