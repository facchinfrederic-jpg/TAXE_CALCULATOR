import { Trash2, Plus, PackageOpen, Receipt } from "lucide-react";
import { useState } from "react";
import type { Expense, TVARateCH } from "@/types";
import { TVA_RATES_CH } from "@/types";
import { formatCHF } from "@/lib/utils";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { NativeSelect } from "./ui/native-select";
import { Separator } from "./ui/separator";

interface Props {
  expenses: Expense[];
  assujettieATVA: boolean;
  onChange: (expenses: Expense[]) => void;
}

const EMPTY: Omit<Expense, "id"> = {
  description: "",
  amountHT: 0,
  tvaRate: 8.1,
  date: new Date().toISOString().split("T")[0],
};

export function ExpensesList({ expenses, assujettieATVA, onChange }: Props) {
  const [draft, setDraft] = useState(EMPTY);

  function addExpense() {
    if (!draft.description || draft.amountHT <= 0) return;
    onChange([...expenses, { ...draft, id: crypto.randomUUID() }]);
    setDraft(EMPTY);
  }

  function remove(id: string) {
    onChange(expenses.filter((e) => e.id !== id));
  }

  const totalHT = expenses.reduce((s, e) => s + e.amountHT, 0);
  const totalTVA = expenses.reduce((s, e) => s + e.amountHT * (e.tvaRate / 100), 0);
  const totalTTC = totalHT + totalTVA;

  return (
    <Card className="shadow-sm border-0 ring-1 ring-gray-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <div className="p-1.5 bg-violet-100 rounded-lg">
            <Receipt className="h-4 w-4 text-violet-600" />
          </div>
          Dépenses professionnelles
        </CardTitle>

        <div className="p-2.5 rounded-lg text-[11px] leading-relaxed bg-blue-50 border border-blue-200 text-blue-700">
          <strong>Déductibles du bénéfice net</strong> — chaque dépense réduit votre bénéfice imposable et
          donc vos cotisations AVS et vos impôts.{" "}
          {assujettieATVA && "La TVA sur achats est récupérable."}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Formulaire */}
        <div className="p-3.5 bg-gray-50 rounded-xl border border-dashed border-gray-300 space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Ajouter une dépense
          </p>
          <Input
            placeholder="Description (logiciel, déplacement, matériel…)"
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            className="h-9 text-sm bg-white"
            onKeyDown={(e) => e.key === "Enter" && addExpense()}
          />
          <div className="grid grid-cols-3 gap-2">
            <div className="space-y-1">
              <Label className="text-[11px] text-muted-foreground">Montant HT (CHF)</Label>
              <Input
                type="number"
                min={0}
                step={0.05}
                placeholder="0.00"
                value={draft.amountHT || ""}
                onChange={(e) => setDraft({ ...draft, amountHT: parseFloat(e.target.value) || 0 })}
                className="h-8 text-sm bg-white"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-[11px] text-muted-foreground">TVA</Label>
              <NativeSelect
                value={String(draft.tvaRate)}
                onChange={(e) => setDraft({ ...draft, tvaRate: parseFloat(e.target.value) as TVARateCH })}
                className="h-8 text-sm"
              >
                  {TVA_RATES_CH.map((r) => (
                    <option key={r} value={r}>{r}%</option>
                  ))}
              </NativeSelect>
            </div>
            <div className="space-y-1">
              <Label className="text-[11px] text-muted-foreground">Date</Label>
              <Input
                type="date"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                className="h-8 text-sm bg-white"
              />
            </div>
          </div>
          <Button
            onClick={addExpense}
            disabled={!draft.description || draft.amountHT <= 0}
            size="sm"
            className="w-full h-8 text-xs bg-red-700 hover:bg-red-800"
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Ajouter
          </Button>
        </div>

        {/* Liste */}
        {expenses.length > 0 ? (
          <div className="space-y-2">
            {expenses.map((e) => (
              <div
                key={e.id}
                className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-gray-100 shadow-xs hover:border-gray-200 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{e.description}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {new Date(e.date).toLocaleDateString("fr-CH")} · TVA {e.tvaRate}%
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold">{formatCHF(e.amountHT)}</p>
                  <p className={`text-[11px] ${assujettieATVA ? "text-emerald-600" : "text-muted-foreground"}`}>
                    +TVA {formatCHF(e.amountHT * (e.tvaRate / 100))}
                  </p>
                </div>
                <button
                  onClick={() => remove(e.id)}
                  className="h-7 w-7 flex items-center justify-center rounded-md text-muted-foreground/40 hover:text-red-500 hover:bg-red-50 transition-colors shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}

            <Separator />

            <div className="space-y-1 pt-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total HT (déduit du bénéfice)</span>
                <span className="font-semibold text-red-700">– {formatCHF(totalHT)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">TVA totale</span>
                <span className={`font-medium ${assujettieATVA ? "text-emerald-600" : ""}`}>
                  {formatCHF(totalTVA)}{assujettieATVA ? " ↩ récupérée" : ""}
                </span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-1">
                <span>Total TTC</span>
                <span>{formatCHF(totalTTC)}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-6 text-center">
            <PackageOpen className="h-8 w-8 text-muted-foreground/25 mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">Aucune dépense enregistrée</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
