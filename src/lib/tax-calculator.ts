import {
  AVS_ADMIN_FEE_RATE,
  AVS_MAX_INCOME,
  AVS_MAX_RATE,
  AVS_MIN_CONTRIBUTION,
  AVS_MIN_INCOME,
  CANTONS,
  IFD_BRACKETS_MARRIED_2026,
  IFD_BRACKETS_SINGLE_2026,
  PILIER_3A_MAX_AVEC_LPP,
  PILIER_3A_MAX_SANS_LPP,
  TVA_THRESHOLD_CH,
} from "@/lib/constants";
import type { TaxFormData, TaxResult } from "@/types";

function calculateAVS(benefice: number): { contribution: number; rate: number } {
  if (benefice <= 0) return { contribution: 0, rate: 0 };
  if (benefice <= AVS_MIN_INCOME) return { contribution: AVS_MIN_CONTRIBUTION, rate: (AVS_MIN_CONTRIBUTION / benefice) * 100 };
  if (benefice >= AVS_MAX_INCOME) return { contribution: benefice * (AVS_MAX_RATE / 100), rate: AVS_MAX_RATE };

  // Barème dégressif : interpolation linéaire du taux entre taux min et taux max
  const minRate = AVS_MIN_CONTRIBUTION / AVS_MIN_INCOME;
  const rate = minRate + ((benefice - AVS_MIN_INCOME) / (AVS_MAX_INCOME - AVS_MIN_INCOME)) * (AVS_MAX_RATE / 100 - minRate);
  return { contribution: benefice * rate, rate: rate * 100 };
}

function calculateIFD(revenuImposable: number, isMarried: boolean): number {
  if (revenuImposable <= 0) return 0;

  const brackets = isMarried ? IFD_BRACKETS_MARRIED_2026 : IFD_BRACKETS_SINGLE_2026;
  const roundedIncome = Math.floor(revenuImposable / 100) * 100; // Arrondi à la centaine

  for (let i = brackets.length - 1; i >= 0; i--) {
    const bracket = brackets[i];
    if (roundedIncome >= bracket.min) {
      const ifd = bracket.base + (roundedIncome - bracket.min) * (bracket.rate / 100);
      // Le taux effectif IFD est plafonné à 11.5%
      const maxIFD = roundedIncome * 0.115;
      return Math.min(ifd, maxIFD);
    }
  }
  return 0;
}

export function calculateTaxes(data: TaxFormData): TaxResult {
  const ca = data.chiffreAffaires;
  const totalExpensesHT = data.expenses.reduce((s, e) => s + e.amountHT, 0);
  const totalExpensesTVA = data.expenses.reduce((s, e) => s + e.amountHT * (e.tvaRate / 100), 0);
  const beneficeNet = Math.max(0, ca - totalExpensesHT);

  // AVS/AI/APG calculé sur le bénéfice net de l'activité
  const { contribution: avsBase, rate: avsRate } = calculateAVS(beneficeNet);
  const avsAdminFees = avsBase * (AVS_ADMIN_FEE_RATE / 100);
  const totalAVS = avsBase + avsAdminFees;

  // Prévoyance (déductibles de l'impôt)
  const maxPilier3a = data.hasLPP ? PILIER_3A_MAX_AVEC_LPP : PILIER_3A_MAX_SANS_LPP;
  const lppContribution = data.hasLPP ? Math.min(data.lppContribution, beneficeNet * 0.25) : 0;
  const pilier3aAmount = Math.min(data.pilier3a, maxPilier3a);

  // Revenu imposable (IFD + cantonal) = bénéfice - AVS - LPP - Pilier 3a
  const revenuImposable = Math.max(0, beneficeNet - totalAVS - lppContribution - pilier3aAmount);

  // IFD (Impôt Fédéral Direct)
  const ifd = calculateIFD(revenuImposable, data.isMarried);

  // Impôt cantonal + communal (estimation basée sur taux effectif total du canton)
  const canton = CANTONS[data.canton] ?? CANTONS["GE"];
  const estimatedTotal = revenuImposable * (canton.totalEffectiveRate / 100);
  const impotCantonal = Math.max(0, estimatedTotal - ifd);
  const totalImpot = ifd + impotCantonal;
  const effectiveTotalTaxRate = revenuImposable > 0 ? (totalImpot / revenuImposable) * 100 : 0;

  // TVA
  const isAboveTVAThreshold = ca > TVA_THRESHOLD_CH;
  const tvaActive = data.assujettieATVA || isAboveTVAThreshold;
  const tvaCollectee = tvaActive ? ca * (data.tvaRateApplied / 100) : 0;
  const tvaDeductible = tvaActive ? totalExpensesTVA : 0;
  const tvaSolde = tvaCollectee - tvaDeductible;

  const totalCharges = totalAVS + totalImpot;
  const revenuNet = beneficeNet - totalAVS - totalImpot;

  return {
    chiffreAffaires: ca,
    totalExpensesHT,
    beneficeNet,
    avsRate,
    avsContribution: avsBase,
    avsAdminFees,
    totalAVS,
    lppContribution,
    pilier3aAmount,
    maxPilier3a,
    revenuImposable,
    ifd,
    impotCantonal,
    totalImpot,
    effectiveTotalTaxRate,
    tvaCollectee,
    tvaDeductible,
    tvaSolde,
    isAboveTVAThreshold,
    totalCharges,
    revenuNet,
  };
}
