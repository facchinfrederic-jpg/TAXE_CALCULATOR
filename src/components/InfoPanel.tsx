import { ExternalLink, BookOpen } from "lucide-react";
import { CANTONS } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { formatCHF } from "@/lib/utils";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 py-1.5">
      <span className="text-xs text-muted-foreground truncate flex-1">{label}</span>
      <span className="text-xs font-semibold shrink-0 px-2 py-0.5 bg-red-100 text-red-800 rounded-full">
        {value}
      </span>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-2">{title}</p>
      <div className="divide-y divide-gray-100">{children}</div>
    </div>
  );
}

export function InfoPanel() {
  return (
    <Card className="shadow-sm border-0 ring-1 ring-gray-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <div className="p-1.5 bg-red-100 rounded-lg">
            <BookOpen className="h-3.5 w-3.5 text-red-700" />
          </div>
          Référentiel Suisse 2026
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Section title="AVS / AI / APG — Indépendants">
          <InfoRow label="Taux maximum (≥ CHF 60'500)" value="10.0%" />
          <InfoRow label="dont AVS" value="8.1%" />
          <InfoRow label="dont AI" value="1.4%" />
          <InfoRow label="dont APG" value="0.5%" />
          <InfoRow label="Cotisation minimale (≤ CHF 10'100)" value="CHF 530" />
          <InfoRow label="Frais d'administration (≈)" value="~3%" />
        </Section>

        <div className="h-px bg-gray-100" />

        <Section title="TVA / MWST">
          <InfoRow label="Seuil d'assujettissement" value={formatCHF(100_000)} />
          <InfoRow label="Taux normal" value="8.1%" />
          <InfoRow label="Taux réduit (alimentation, livres…)" value="2.6%" />
          <InfoRow label="Taux spécial (hébergement)" value="3.8%" />
        </Section>

        <div className="h-px bg-gray-100" />

        <Section title="Pilier 3a 2026">
          <InfoRow label="Sans LPP (max déductible)" value={formatCHF(35_280)} />
          <InfoRow label="Avec LPP (max déductible)" value={formatCHF(7_056)} />
        </Section>

        <div className="h-px bg-gray-100" />

        <Section title="IFD — Taux effectif max">
          <InfoRow label="Plafond effectif IFD" value="11.5%" />
          <InfoRow label="Taux marginal max" value="13.2%" />
        </Section>

        <div className="h-px bg-gray-100" />

        <Section title="Taux estimés par canton (célibataire, ~100k)">
          {Object.entries(CANTONS).slice(0, 8).map(([code, info]) => (
            <InfoRow key={code} label={`${code} — ${info.name}`} value={`~${info.totalEffectiveRate}%`} />
          ))}
        </Section>

        <div className="h-px bg-gray-100" />

        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-2">Sources officielles</p>
          <div className="space-y-1.5">
            {[
              { label: "ahv-iv.ch — AVS/AI/APG", href: "https://www.ahv-iv.ch/fr" },
              { label: "estv.admin.ch — AFC / IFD", href: "https://www.estv.admin.ch/fr" },
              { label: "ch.ch — Simulateur TVA", href: "https://www.estv.admin.ch/fr/tva" },
              { label: "bsv.admin.ch — Pilier 3a", href: "https://www.bsv.admin.ch/fr" },
            ].map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-red-700 transition-colors"
              >
                <ExternalLink className="h-3 w-3 shrink-0" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
