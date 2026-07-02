interface Props {
  transport: string;
  score: number;
  risk: string;
  cost: number;
  backupRoute: string;
}

export default function AIDecisionCard({
  transport,
  score,
  risk,
  cost,
  backupRoute,
}: Props) {
  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-5">
        🤖 Why TravelMate AI Chose This Route
      </h2>

      <div className="space-y-3">

        <p>✅ Recommended Transport: <strong>{transport}</strong></p>

        <p>💰 Estimated Cost: <strong>₹{cost}</strong></p>

        <p>🎯 Success Probability: <strong>{score}%</strong></p>

        <p>⚠ Risk Level: <strong>{risk}</strong></p>

        <p>🔄 Backup Route: <strong>{backupRoute}</strong></p>

      </div>

      <div className="mt-6 bg-slate-800 rounded-lg p-4">

        <h3 className="font-bold text-green-400 mb-2">
          ⭐ AI Reasoning
        </h3>

        <ul className="space-y-2 list-disc ml-6">

          <li>Provides the best balance between travel time and cost.</li>

          <li>Higher success probability than alternative routes.</li>

          <li>Risk level is acceptable for this journey.</li>

          <li>Backup transportation is available if disruptions occur.</li>

          <li>Recommended as the most reliable overall option.</li>

        </ul>

      </div>

    </div>
  );
}