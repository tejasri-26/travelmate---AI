import RiskMeter from "./RiskMeter";
interface ResultCardProps {
  route: string;
  score: number;
  cost: number;
  risk: string;
  recommendation: string;
  bestTransport: string;
  onSave: () => void;
}

export default function ResultCard({
  route,
  score,
  cost,
  risk,
  recommendation,
  bestTransport,
  onSave,
}: ResultCardProps) {
  return (
    <div className="mt-8 bg-slate-900 border border-slate-800 rounded-xl p-6">

      <h2 className="text-2xl font-bold mb-4">
        Recommended Route
      </h2>

      <div className="space-y-3">

        <p>
          <strong>Route:</strong> {route}
        </p>
       <p>
  <strong>🏆 Best Transport:</strong>{" "}
  {bestTransport}
</p>
        <p>
  <strong>Success Score:</strong> {score}%
</p>

<RiskMeter score={score} />

        <p>
          <strong>Estimated Cost:</strong> ₹{cost}
        </p>

        <p>
          <strong>Risk Level:</strong> {risk}
        </p>

        <p>
          <strong>AI Recommendation:</strong>{" "}
          {recommendation}
        </p>

        {/* ADD THE BUTTON HERE */}

        <button
          onClick={onSave}
          className="mt-6 bg-green-600 px-4 py-2 rounded-lg"
        >
          Save Plan
        </button>

      </div>

    </div>
  );
}