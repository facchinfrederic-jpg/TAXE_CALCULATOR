import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Info,
  Wallet,
  Building2,
  CalendarDays,
  Landmark,
  PiggyBank,
  FileText,
} from "lucide-react";
import type { TaxResult, TaxFormData } from "@/types";
import { CANTONS } from "@/lib/constants";
import { formatCHF, formatPercent } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";

interface Props {
  result: TaxResult;
  formData: TaxFormData;
}

function KpiCard({ label, value, sub, gradient, icon: Icon }: {
  label: string; value: string; sub?: string;
  gradient: string; icon: React.ElementType;
}) {
  return (
    <div className={`rounded-2xl p-4 border ${gradient}`}>
      <div className="flex items-start justify-between mb-2">
        <p className="text-xs font-medium opacity-70">{label}</p>
        <Icon className="h-4 w-4 opacity-50" />
      </div>
      <p className="text-xl font-bold tracking-tight leading-tight">{value}</p>
      {sub && <p className="text-xs opacity-60 mt-1">{sub}</p>}
    </div>
  );
}

function Row({ label, value, sub, bold, color }: {
  label: string; value: string; sub?: string;
  bold?: boolean; color?: "red" | "green" | "blue";
}) {
  const vc = color === "red" ? "text-red-700 font-semibold"
    : color === "green" ? "text-emerald-700 font-semibold"
    : color === "blue" ? "text-blue-700 font-semibold"
    : bold ? "font-bold text-foreground"
    : "text-foreground";
  return (
    <div className={`flex items-start justify-between gap-3 py-1.5 ${bold ? "font-semibold" : ""}`}>
      <div className="flex-1">
        <p className={`text-sm ${bold ? "text-foreground" : "text-muted-foreground"}`}>{label}</p>
        {sub && <p className="text-xs text-muted-foreground/70 mt-0.5">{sub}</p>}
      </div>
      <span className={`text-sm shrink-0 ${vc}`}>{value}</span>
    </div>
  );
}

function SectionCard({ title, icon: Icon, accent, children }: {
  title: string; icon: React.ElementType; accent: string; children: React.ReactNode;
}) {
  return (
    <Card className="shadow-sm border-0 ring-1 ring-gray-200 overflow-hidden">
      <div className={`h-1 w-full ${accent}`} />
      <CardHeader className="pb-2 pt-4">
        <CardTitle className="text-sm font-semibold flex items-center gap-2.5">
          <Icon className="h-4 w-4 text-muted-foreground" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-4">{children}</CardContent>
    </Card>
  );
}

export function TaxResults({ result, formData }: Props) {
  const ca = result.chiffreAffaires;
  const canton = CANTONS[formData.canton] ?? CANTONS.VD;

  const netPercent = result.beneficeNet > 0 ? (result.revenuNet / result.beneficeNet) * 100 : 0;
  const avsPercent = result.beneficeNet > 0 ? (result.totalAVS / result.beneficeNet) * 100 : 0;
  const irPercent = result.beneficeNet > 0 ? (result.totalImpot / result.beneficeNet) * 100 : 0;

  if (ca === 0) {
    return (
      <Card className="shadow-sm border-0 ring-1 ring-gray-200">
        <CardContent className="py-20 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-50 rounded-2xl flex items-center justify-center">
            <Wallet className="h-8 w-8 text-red-300" />
          </div>
          <p className="text-base font-medium mb-1">Entrez votre chiffre d'affaires</p>
          <p className="text-sm text-muted-foreground max-w-xs mx-auto">
            Renseignez votre CA et vos données à gauche pour simuler vos charges AVS, vos impôts et votre revenu net.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-3">
        <KpiCard
          label="Bénéfice net"
          value={formatCHF(result.beneficeNet)}
          sub={`CA – ${formatCHF(result.totalExpensesHT)} de charges`}
          gradient="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 text-blue-900"
          icon={TrendingUp}
        />
        <KpiCard
          label="AVS + Impôts"
          value={formatCHF(result.totalCharges)}
          sub={`${(100 - netPercent).toFixed(1)}% du bénéfice`}
          gradient="bg-gradient-to-br from-red-50 to-orange-50 border-red-200 text-red-900"
          icon={TrendingDown}
        />
        <KpiCard
          label="Revenu net"
          value={formatCHF(result.revenuNet)}
          sub={`${netPercent.toFixed(1)}% du bénéfice`}
          gradient="bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200 text-emerald-900"
          icon={Wallet}
        />
      </div>

      {/* Barre de répartition */}
      <Card className="shadow-sm border-0 ring-1 ring-gray-200">
        <CardContent className="pt-5 pb-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Répartition du bénéfice net
          </p>
          <div className="h-7 rounded-xl overflow-hidden flex w-full bg-gray-100 shadow-inner">
            {netPercent > 0 && (
              <div className="h-full bg-emerald-500 flex items-center justify-center transition-all duration-700"
                style={{ width: `${Math.max(0, netPercent)}%` }}>
                {netPercent > 8 && <span className="text-[10px] font-bold text-white px-1">{netPercent.toFixed(0)}%</span>}
              </div>
            )}
            {avsPercent > 0 && (
              <div className="h-full bg-orange-400 flex items-center justify-center transition-all duration-700"
                style={{ width: `${avsPercent}%` }}>
                {avsPercent > 8 && <span className="text-[10px] font-bold text-white px-1">{avsPercent.toFixed(0)}%</span>}
              </div>
            )}
            {irPercent > 0 && (
              <div className="h-full bg-red-600 flex items-center justify-center transition-all duration-700"
                style={{ width: `${irPercent}%` }}>
                {irPercent > 8 && <span className="text-[10px] font-bold text-white px-1">{irPercent.toFixed(0)}%</span>}
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
              Revenu net ({formatCHF(result.revenuNet)})
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-sm bg-orange-400" />
              AVS/AI/APG ({formatCHF(result.totalAVS)})
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-sm bg-red-600" />
              Impôts ({formatCHF(result.totalImpot)})
            </span>
          </div>
        </CardContent>
      </Card>

      {/* AVS/AI/APG */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SectionCard
          title="AVS / AI / APG"
          icon={Building2}
          accent="bg-gradient-to-r from-orange-400 to-amber-400"
        >
          <Row label="Bénéfice net (base AVS)" value={formatCHF(result.beneficeNet)} />
          <Row
            label="Taux AVS/AI/APG"
            value={formatPercent(result.avsRate)}
            sub={result.avsRate < 10 ? "Barème dégressif (< CHF 60'500)" : "Taux plein (≥ CHF 60'500)"}
          />
          <Row label="Cotisation AVS/AI/APG" value={formatCHF(result.avsContribution)} />
          <Row
            label="Frais d'administration (~3%)"
            value={formatCHF(result.avsAdminFees)}
            sub="Variable selon votre caisse de compensation"
          />
          <Separator className="my-1" />
          <Row label="Total AVS dû" value={`– ${formatCHF(result.totalAVS)}`} bold color="red" />
          <p className="text-[11px] text-muted-foreground/70 mt-2 leading-relaxed">
            Comprend AVS (8.1%), AI (1.4%), APG (0.5%) · Déductible de l'impôt sur le revenu.
          </p>
        </SectionCard>

        {/* Prévoyance */}
        <SectionCard
          title="Prévoyance (2e & 3e pilier)"
          icon={PiggyBank}
          accent="bg-gradient-to-r from-violet-400 to-purple-400"
        >
          {result.lppContribution > 0 ? (
            <Row
              label="Cotisation LPP (2e pilier)"
              value={`– ${formatCHF(result.lppContribution)}`}
              sub="Déductible du revenu imposable"
              color="red"
            />
          ) : (
            <p className="text-xs text-muted-foreground mb-2">Pas de LPP renseignée.</p>
          )}

          {result.pilier3aAmount > 0 ? (
            <Row
              label="Pilier 3a"
              value={`– ${formatCHF(result.pilier3aAmount)}`}
              sub={`Max 2026 : ${formatCHF(result.maxPilier3a)}`}
              color="red"
            />
          ) : (
            <p className="text-xs text-muted-foreground mb-2">Pas de pilier 3a renseigné.</p>
          )}

          <Separator className="my-1" />
          <Row
            label="Total déductions prévoyance"
            value={`– ${formatCHF(result.lppContribution + result.pilier3aAmount)}`}
            bold
            color="red"
          />
          <div className="mt-2 p-2.5 bg-violet-50 rounded-lg border border-violet-200">
            <p className="text-[11px] text-violet-700 leading-relaxed">
              Ces cotisations réduisent votre revenu imposable → économie d'impôt directe.
            </p>
          </div>
        </SectionCard>
      </div>

      {/* Impôts */}
      <SectionCard
        title={`Impôts — ${canton.name}`}
        icon={FileText}
        accent="bg-gradient-to-r from-red-600 to-red-400"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-red-100 text-red-700 border-red-200 text-[10px]">
                IFD — Barème {formData.isMarried ? "II (marié)" : "I (célibataire)"}
              </Badge>
            </div>
            <Row label="Bénéfice net" value={formatCHF(result.beneficeNet)} />
            <Row label="– AVS/AI/APG" value={`– ${formatCHF(result.totalAVS)}`} />
            {result.lppContribution > 0 && (
              <Row label="– LPP" value={`– ${formatCHF(result.lppContribution)}`} />
            )}
            {result.pilier3aAmount > 0 && (
              <Row label="– Pilier 3a" value={`– ${formatCHF(result.pilier3aAmount)}`} />
            )}
            <Separator className="my-1" />
            <Row label="Revenu imposable" value={formatCHF(result.revenuImposable)} bold />
            <Row
              label="Impôt fédéral direct (IFD)"
              value={`– ${formatCHF(result.ifd)}`}
              bold
              color="red"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-orange-100 text-orange-700 border-orange-200 text-[10px]">
                Cantonal + communal (estimé)
              </Badge>
            </div>
            <Row
              label={`Taux effectif total estimé`}
              value={formatPercent(canton.totalEffectiveRate)}
              sub={canton.name}
            />
            <Row
              label="Impôt cantonal + communal"
              value={`– ${formatCHF(result.impotCantonal)}`}
              color="red"
            />
            <Separator className="my-1" />
            <Row
              label="Total impôts"
              value={`– ${formatCHF(result.totalImpot)}`}
              bold
              color="red"
            />
            <Row
              label="Taux effectif réel"
              value={formatPercent(result.effectiveTotalTaxRate)}
            />
            <div className="mt-2 p-2 bg-amber-50 rounded-lg text-[11px] text-amber-700 flex gap-2">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <p>Impôt cantonal estimé pour {canton.name}. Varie selon la commune et la situation personnelle. Utilisez le calculateur cantonal officiel pour un montant précis.</p>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* TVA */}
      <SectionCard title="TVA / MWST" icon={Landmark} accent="bg-gradient-to-r from-blue-500 to-indigo-400">
        {!formData.assujettieATVA && !result.isAboveTVAThreshold ? (
          <div className="flex gap-3 p-3.5 bg-emerald-50 rounded-xl border border-emerald-200">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-emerald-800">Non assujetti à la TVA</p>
              <p className="text-xs text-emerald-700 mt-1 leading-relaxed">
                Votre CA est inférieur au seuil d'assujettissement de{" "}
                <strong>CHF 100'000</strong>. Vous n'êtes pas obligé de collecter la TVA.
              </p>
              <div className="flex gap-4 mt-2 pt-2 border-t border-emerald-200 text-[11px] text-emerald-600">
                <span>Seuil : CHF 100'000</span>
                <span>Votre CA : {formatCHF(ca)}</span>
                <span className="font-medium">Marge : {formatCHF(100_000 - ca)}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {result.isAboveTVAThreshold && (
              <div className="flex gap-2 p-2.5 bg-orange-50 rounded-lg border border-orange-200 text-[11px] text-orange-700">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <p>CA supérieur à CHF 100'000 — assujettissement TVA obligatoire sous 30 jours.</p>
              </div>
            )}
            <div className="grid grid-cols-3 gap-2">
              <div className="p-3 rounded-xl bg-orange-50 border border-orange-200">
                <p className="text-[11px] text-orange-600 mb-1">TVA collectée</p>
                <p className="text-base font-bold text-orange-700">{formatCHF(result.tvaCollectee)}</p>
                <p className="text-[10px] text-orange-500">{formData.tvaRateApplied}% du CA</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-[11px] text-emerald-600 mb-1">TVA déductible</p>
                <p className="text-base font-bold text-emerald-700">– {formatCHF(result.tvaDeductible)}</p>
                <p className="text-[10px] text-emerald-500">Sur vos achats</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                <p className="text-[11px] text-blue-600 mb-1">TVA nette</p>
                <p className="text-base font-bold text-blue-700">{formatCHF(result.tvaSolde)}</p>
                <p className="text-[10px] text-blue-500">À reverser AFC</p>
              </div>
            </div>
          </div>
        )}
      </SectionCard>

      {/* Bilan */}
      <Card className="shadow-sm border-0 ring-1 ring-gray-200 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-emerald-600 to-teal-400" />
        <CardHeader className="pb-2 pt-4">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-600" />
            Bilan annuel
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <Row label="Chiffre d'affaires" value={formatCHF(ca)} />
          {result.totalExpensesHT > 0 && (
            <Row label="Dépenses professionnelles" value={`– ${formatCHF(result.totalExpensesHT)}`} color="red" />
          )}
          <Row label="Bénéfice net (base AVS + IR)" value={formatCHF(result.beneficeNet)} bold />
          <Separator className="my-2" />
          <Row label="AVS/AI/APG + frais admin" value={`– ${formatCHF(result.totalAVS)}`} color="red" />
          <Row label="Total impôts (IFD + cantonal)" value={`– ${formatCHF(result.totalImpot)}`} color="red" />
          <Separator className="my-2" />
          <Row label="Revenu net après tout" value={formatCHF(result.revenuNet)} bold color="green" />

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-emerald-600" />
                <p className="text-xs font-medium text-emerald-700">Par mois</p>
              </div>
              <p className="text-xl font-bold text-emerald-700">{formatCHF(result.revenuNet / 12)}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-gradient-to-br from-red-50 to-orange-50 border border-red-200 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1.5">
                <TrendingDown className="h-3.5 w-3.5 text-red-600" />
                <p className="text-xs font-medium text-red-700">Pression fiscale totale</p>
              </div>
              <p className="text-xl font-bold text-red-700">
                {result.beneficeNet > 0 ? formatPercent((result.totalCharges / result.beneficeNet) * 100) : "–"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
