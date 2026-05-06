import { useState, useMemo } from "react";
import type { TaxFormData } from "@/types";
import { calculateTaxes } from "@/lib/tax-calculator";

const DEFAULT_FORM: TaxFormData = {
  chiffreAffaires: 0,
  canton: "GE",
  expenses: [],
  hasLPP: false,
  lppContribution: 0,
  pilier3a: 0,
  assujettieATVA: false,
  tvaRateApplied: 8.1,
  isMarried: false,
};

export function useTaxCalculation() {
  const [formData, setFormData] = useState<TaxFormData>(DEFAULT_FORM);

  const result = useMemo(() => calculateTaxes(formData), [formData]);

  function updateForm(patch: Partial<TaxFormData>) {
    setFormData((prev) => ({ ...prev, ...patch }));
  }

  return { formData, result, updateForm };
}
