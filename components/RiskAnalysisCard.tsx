interface Props {
  budget: number;
  score: number;
}

export default function RiskAnalysisCard({
  budget,
  score,
}: Props) {
  const weatherRisk = "Low";

  const networkRisk =
    score < 80 ? "Medium" : "Low";

  const crowdRisk =
    score < 70 ? "High" : "Medium";

  const budgetRisk =
    budget < 1000 ? "High" : "Low";

  return (
    <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h2 className="text-2xl font-bold mb-4">
        ⚠️ AI Risk Analysis
      </h2>

      <div className="space-y-2">
        <p>Weather Risk: {weatherRisk}</p>
        <p>Network Risk: {networkRisk}</p>
        <p>Crowd Risk: {crowdRisk}</p>
        <p>Budget Risk: {budgetRisk}</p>
      </div>
    </div>
  );
}