// AVS/AI/APG — indépendants 2026
export const AVS_MIN_INCOME = 10_100;
export const AVS_MAX_INCOME = 60_500;
export const AVS_MIN_CONTRIBUTION = 530;
export const AVS_MAX_RATE = 10.0; // %
export const AVS_ADMIN_FEE_RATE = 3.0; // % of AVS contribution (frais d'administration moyens)

// TVA Suisse 2026
export const TVA_THRESHOLD_CH = 100_000; // CHF — seuil d'assujettissement

// Pilier 3a 2026
export const PILIER_3A_MAX_SANS_LPP = 35_280; // CHF (indépendants sans LPP)
export const PILIER_3A_MAX_AVEC_LPP = 7_056;  // CHF (avec LPP)

// IFD 2026 — Barème I (personnes seules) / Barème II (couples)
// Source: AFC / ESTV
export const IFD_BRACKETS_SINGLE_2026 = [
  { min: 0,        max: 17_800,   base: 0,          rate: 0 },
  { min: 17_800,   max: 31_600,   base: 0,           rate: 0.77 },
  { min: 31_600,   max: 41_400,   base: 106.26,      rate: 0.88 },
  { min: 41_400,   max: 55_200,   base: 192.50,      rate: 2.64 },
  { min: 55_200,   max: 72_500,   base: 556.82,      rate: 2.97 },
  { min: 72_500,   max: 78_100,   base: 1_070.73,    rate: 5.94 },
  { min: 78_100,   max: 103_600,  base: 1_403.49,    rate: 6.60 },
  { min: 103_600,  max: 134_600,  base: 3_086.49,    rate: 8.80 },
  { min: 134_600,  max: 176_000,  base: 5_814.49,    rate: 11.00 },
  { min: 176_000,  max: Infinity, base: 10_368.49,   rate: 13.20 },
];

export const IFD_BRACKETS_MARRIED_2026 = [
  { min: 0,        max: 28_300,   base: 0,          rate: 0 },
  { min: 28_300,   max: 50_900,   base: 0,           rate: 0.77 },
  { min: 50_900,   max: 58_400,   base: 174.02,      rate: 0.88 },
  { min: 58_400,   max: 75_300,   base: 240.02,      rate: 2.64 },
  { min: 75_300,   max: 90_900,   base: 686.18,      rate: 2.97 },
  { min: 90_900,   max: 103_200,  base: 1_149.10,    rate: 5.94 },
  { min: 103_200,  max: 137_900,  base: 1_879.52,    rate: 6.60 },
  { min: 137_900,  max: 176_300,  base: 4_169.72,    rate: 8.80 },
  { min: 176_300,  max: 233_400,  base: 7_549.52,    rate: 11.00 },
  { min: 233_400,  max: Infinity, base: 13_831.52,   rate: 13.20 },
];

// Taux effectif total estimé (IFD + cantonal + communal) pour célibataire
// basé sur le chef-lieu du canton, revenu imposable ~100k CHF
// Source: calculateurs officiels cantonaux — à titre indicatif
// 26 cantons suisses
export const CANTONS: Record<string, { name: string; totalEffectiveRate: number }> = {
  AG: { name: "Argovie (Aarau)",                 totalEffectiveRate: 21 },
  AI: { name: "Appenzell Rh.-Int. (Appenzell)",  totalEffectiveRate: 13 },
  AR: { name: "Appenzell Rh.-Ext. (Herisau)",    totalEffectiveRate: 17 },
  BE: { name: "Berne",                            totalEffectiveRate: 25 },
  BL: { name: "Bâle-Campagne (Liestal)",          totalEffectiveRate: 22 },
  BS: { name: "Bâle-Ville",                       totalEffectiveRate: 28 },
  FR: { name: "Fribourg",                         totalEffectiveRate: 22 },
  GE: { name: "Genève",                           totalEffectiveRate: 31 },
  GL: { name: "Glaris",                           totalEffectiveRate: 16 },
  GR: { name: "Grisons (Coire)",                  totalEffectiveRate: 19 },
  JU: { name: "Jura (Delémont)",                  totalEffectiveRate: 26 },
  LU: { name: "Lucerne",                          totalEffectiveRate: 18 },
  NE: { name: "Neuchâtel",                        totalEffectiveRate: 28 },
  NW: { name: "Nidwald (Stans)",                  totalEffectiveRate: 15 },
  OW: { name: "Obwald (Sarnen)",                  totalEffectiveRate: 14 },
  SG: { name: "Saint-Gall",                       totalEffectiveRate: 22 },
  SH: { name: "Schaffhouse",                      totalEffectiveRate: 20 },
  SO: { name: "Soleure",                          totalEffectiveRate: 21 },
  SZ: { name: "Schwytz",                          totalEffectiveRate: 13 },
  TG: { name: "Thurgovie (Frauenfeld)",           totalEffectiveRate: 19 },
  TI: { name: "Tessin (Lugano)",                  totalEffectiveRate: 20 },
  UR: { name: "Uri (Altdorf)",                     totalEffectiveRate: 17 },
  VD: { name: "Vaud (Lausanne)",                  totalEffectiveRate: 23 },
  VS: { name: "Valais (Sion)",                    totalEffectiveRate: 19 },
  ZG: { name: "Zoug",                             totalEffectiveRate: 14 },
  ZH: { name: "Zurich",                           totalEffectiveRate: 23 },
};
