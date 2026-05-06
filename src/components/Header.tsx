import { Calculator, TrendingUp, Shield, Landmark } from "lucide-react";

export function Header() {
  return (
    <header className="relative overflow-hidden text-white"
      style={{ background: "linear-gradient(135deg, #b91c1c 0%, #991b1b 40%, #1c1c1e 100%)" }}
    >
      {/* Swiss cross decorative */}
      <div className="absolute top-0 right-0 w-80 h-80 opacity-5 pointer-events-none select-none flex items-center justify-center text-[220px] font-bold text-white">
        +
      </div>
      <div className="absolute -bottom-16 -left-8 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="flex items-center gap-4">
            {/* Swiss cross icon */}
            <div className="relative p-3 rounded-2xl border border-white/25 bg-white/10 backdrop-blur-sm shadow-lg shrink-0">
              <Calculator className="h-8 w-8" />
              <span className="absolute -top-1.5 -right-1.5 text-[10px] font-black bg-white text-red-700 rounded-sm px-1 leading-4 shadow">
                CH
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight leading-tight">
                Simulateur Indépendant Suisse
              </h1>
              <p className="text-red-200 text-sm mt-0.5">
                AVS/AI/APG · IFD · Impôt cantonal · TVA — Taux officiels 2026
              </p>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap sm:ml-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium">
              <TrendingUp className="h-3.5 w-3.5 text-emerald-300" />
              Taux 2026
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium">
              <Shield className="h-3.5 w-3.5 text-red-300" />
              AVS officielle
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium">
              <Landmark className="h-3.5 w-3.5 text-yellow-300" />
              19 cantons
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
