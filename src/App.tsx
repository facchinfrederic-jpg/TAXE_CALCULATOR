import { useTaxCalculation } from "@/hooks/useTaxCalculation";
import { Header } from "@/components/Header";
import { RevenueForm } from "@/components/RevenueForm";
import { ExpensesList } from "@/components/PurchasesList";
import { TaxResults } from "@/components/TaxResults";
import { InfoPanel } from "@/components/InfoPanel";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function App() {
  const { formData, result, updateForm } = useTaxCalculation();

  return (
    <TooltipProvider>
      <div className="min-h-screen" style={{ background: "hsl(220 20% 97%)" }}>
        <Header />

        <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 items-start">
          <div className="space-y-4 lg:sticky lg:top-6">
            <RevenueForm formData={formData} onChange={updateForm} />
            <ExpensesList
              expenses={formData.expenses}
              assujettieATVA={formData.assujettieATVA}
              onChange={(expenses) => updateForm({ expenses })}
            />
            <InfoPanel />
          </div>

          <div className="min-w-0">
            <TaxResults result={result} formData={formData} />
          </div>
        </main>

        <footer className="text-center py-6 text-xs text-gray-400 border-t border-gray-200 mt-4">
          Simulateur à titre indicatif — Taux AVS/IFD 2026 officiels. Impôt cantonal estimé.
          Ne remplace pas l'avis d'un fiduciaire ou d'un conseiller fiscal.
        </footer>
      </div>
    </TooltipProvider>
  );
}
