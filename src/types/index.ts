export interface Expense {
  id: string;
  description: string;
  amountHT: number;
  tvaRate: number;
  date: string;
}

export interface TaxFormData {
  chiffreAffaires: number;
  canton: string;
  expenses: Expense[];
  hasLPP: boolean;
  lppContribution: number;
  pilier3a: number;
  assujettieATVA: boolean;
  tvaRateApplied: number;
  isMarried: boolean;
}

export interface TaxResult {
  chiffreAffaires: number;
  totalExpensesHT: number;
  beneficeNet: number;

  // AVS/AI/APG
  avsRate: number;
  avsContribution: number;
  avsAdminFees: number;
  totalAVS: number;

  // Prévoyance
  lppContribution: number;
  pilier3aAmount: number;
  maxPilier3a: number;

  // Impôt
  revenuImposable: number;
  ifd: number;
  impotCantonal: number;
  totalImpot: number;
  effectiveTotalTaxRate: number;

  // TVA
  tvaCollectee: number;
  tvaDeductible: number;
  tvaSolde: number;
  isAboveTVAThreshold: boolean;

  // Bilan
  totalCharges: number;
  revenuNet: number;
}

export const TVA_RATES_CH = [0, 2.6, 3.8, 8.1] as const;
export type TVARateCH = (typeof TVA_RATES_CH)[number];
