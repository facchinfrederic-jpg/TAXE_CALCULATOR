import {
  HelpCircle,
  MapPin,
  Euro,
  Shield,
  Users,
  Landmark,
  PiggyBank,
} from "lucide-react";
import { CANTONS, PILIER_3A_MAX_AVEC_LPP, PILIER_3A_MAX_SANS_LPP } from "@/lib/constants";
import type { TaxFormData } from "@/types";
import { TVA_RATES_CH } from "@/types";
import { formatCHF } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { NativeSelect } from "./ui/native-select";
import { Switch } from "./ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

interface Props {
  formData: TaxFormData;
  onChange: (data: Partial<TaxFormData>) => void;
}

function Tip({ text }: { text: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <HelpCircle className="h-3.5 w-3.5 text-muted-foreground/50 cursor-help inline ml-1 shrink-0" />
      </TooltipTrigger>
      <TooltipContent className="max-w-[260px] text-xs leading-relaxed">{text}</TooltipContent>
    </Tooltip>
  );
}

function SectionLabel({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <div className="p-1.5 bg-red-100 rounded-md">
        <Icon className="h-3.5 w-3.5 text-red-700" />
      </div>
      <span className="text-sm font-semibold">{title}</span>
    </div>
  );
}

function ToggleRow({
  id, icon: Icon, title, description, checked, onCheckedChange, tooltip,
}: {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  tooltip: string;
}) {
  return (
    <div className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-all ${checked ? "bg-red-50 border-red-200" : "bg-gray-50 border-transparent"}`}>
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${checked ? "bg-red-100" : "bg-gray-200"}`}>
          <Icon className={`h-3.5 w-3.5 ${checked ? "text-red-700" : "text-gray-400"}`} />
        </div>
        <div className="min-w-0">
          <Label htmlFor={id} className="cursor-pointer font-medium text-sm">
            {title}
            <Tip text={tooltip} />
          </Label>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </div>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

const TVA_LABELS: Record<number, string> = {
  0:   "0% — Exempté",
  2.6: "2.6% — Taux réduit (alimentation, livres…)",
  3.8: "3.8% — Hébergement hôtelier",
  8.1: "8.1% — Taux normal",
};

export function RevenueForm({ formData, onChange }: Props) {
  const maxPilier3a = formData.hasLPP ? PILIER_3A_MAX_AVEC_LPP : PILIER_3A_MAX_SANS_LPP;
  const currentCanton = CANTONS[formData.canton];

  return (
    <Card className="shadow-sm border-0 ring-1 ring-gray-200">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">Votre situation</CardTitle>
          <Badge className="text-[10px] px-2 py-0.5 bg-red-100 text-red-700 border-red-200 font-medium">
            Suisse 2026
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* Canton */}
        <div>
          <SectionLabel icon={MapPin} title="Canton de domicile" />
          <NativeSelect
            value={formData.canton}
            onChange={(e) => onChange({ canton: e.target.value })}
          >
            {Object.entries(CANTONS).map(([code, info]) => (
              <option key={code} value={code}>
                {code} — {info.name}
              </option>
            ))}
          </NativeSelect>
          {currentCanton && (
            <p className="text-xs text-muted-foreground mt-1.5 pl-1">
              Taux effectif total estimé (IFD + cantonal + communal) :
              <span className="font-semibold text-red-700 ml-1">
                ~{currentCanton.totalEffectiveRate}%
              </span>
            </p>
          )}
        </div>

        {/* Chiffre d'affaires */}
        <div>
          <SectionLabel icon={Euro} title="Chiffre d'affaires annuel" />
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground select-none">
              CHF
            </span>
            <Input
              type="number"
              min={0}
              step={100}
              value={formData.chiffreAffaires || ""}
              onChange={(e) => onChange({ chiffreAffaires: parseFloat(e.target.value) || 0 })}
              placeholder="80 000"
              className="pl-11 h-10 text-sm bg-white font-medium"
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1.5 pl-1">
            Seuil TVA : {formatCHF(100_000)} · Cotisation AVS min dès {formatCHF(10_100)}
          </p>
        </div>

        {/* Situation familiale */}
        <div>
          <SectionLabel icon={Users} title="Situation fiscale" />
          <ToggleRow
            id="married"
            icon={Users}
            title="Marié / partenaire enregistré"
            description="Barème II de l'IFD — tranches plus larges"
            checked={formData.isMarried}
            onCheckedChange={(v) => onChange({ isMarried: v })}
            tooltip="Les personnes mariées et les partenaires enregistrés bénéficient du Barème II de l'IFD, avec des tranches d'imposition plus larges, généralement plus avantageux."
          />
        </div>

        {/* Prévoyance */}
        <div>
          <SectionLabel icon={PiggyBank} title="Prévoyance" />
          <div className="space-y-2.5">
            <ToggleRow
              id="lpp"
              icon={Shield}
              title="Affilié à une LPP (2e pilier)"
              description="Cotisations déductibles du revenu imposable"
              checked={formData.hasLPP}
              onCheckedChange={(v) => onChange({ hasLPP: v })}
              tooltip="La LPP est facultative pour les indépendants sans personnel. Vos cotisations sont 100% déductibles du revenu imposable."
            />

            {formData.hasLPP && (
              <div className="pl-1 space-y-1">
                <Label className="text-xs text-muted-foreground">
                  Cotisation LPP annuelle
                  <Tip text="Max déductible : 25% de votre revenu annuel AVS assuré." />
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground select-none">CHF</span>
                  <Input
                    type="number"
                    min={0}
                    value={formData.lppContribution || ""}
                    onChange={(e) => onChange({ lppContribution: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                    className="pl-11 h-9 text-sm bg-white"
                  />
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-xl border bg-amber-50 border-amber-200">
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-lg bg-amber-100 shrink-0 mt-0.5">
                  <Landmark className="h-3.5 w-3.5 text-amber-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <Label htmlFor="pilier3a" className="font-medium text-sm cursor-default">
                    Pilier 3a
                    <Tip text={`Plafond déductible 2026 : ${formatCHF(maxPilier3a)} ${formData.hasLPP ? "(avec LPP)" : "(sans LPP)"}`} />
                  </Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Max 2026 : <strong>{formatCHF(maxPilier3a)}</strong>
                    {formData.hasLPP ? " (avec LPP)" : " (sans LPP)"}
                  </p>
                  <div className="relative mt-2">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground select-none">CHF</span>
                    <Input
                      id="pilier3a"
                      type="number"
                      min={0}
                      max={maxPilier3a}
                      value={formData.pilier3a || ""}
                      onChange={(e) =>
                        onChange({ pilier3a: Math.min(parseFloat(e.target.value) || 0, maxPilier3a) })
                      }
                      placeholder="0"
                      className="pl-11 h-9 text-sm bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TVA */}
        <div>
          <SectionLabel icon={Landmark} title="TVA / MWST" />
          <div className="space-y-2.5">
            <ToggleRow
              id="tva"
              icon={Landmark}
              title="Assujetti à la TVA"
              description={`Obligatoire dès ${formatCHF(100_000)} de CA`}
              checked={formData.assujettieATVA}
              onCheckedChange={(v) => onChange({ assujettieATVA: v })}
              tooltip="Toute entreprise dépassant CHF 100'000 de chiffre d'affaires doit s'inscrire à la TVA (MWST). Vous pouvez aussi opter volontairement en dessous du seuil."
            />

            {formData.assujettieATVA && (
              <div className="pl-1 space-y-1">
                <Label className="text-xs text-muted-foreground">
                  Taux TVA appliqué à vos prestations
                  <Tip text="8.1% taux normal · 2.6% taux réduit (biens essentiels, médicaments) · 3.8% hébergement · 0% exempté" />
                </Label>
                <NativeSelect
                  value={String(formData.tvaRateApplied)}
                  onChange={(e) => onChange({ tvaRateApplied: parseFloat(e.target.value) })}
                >
                  {TVA_RATES_CH.map((r) => (
                    <option key={r} value={r}>
                      {TVA_LABELS[r] ?? `${r}%`}
                    </option>
                  ))}
                </NativeSelect>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
