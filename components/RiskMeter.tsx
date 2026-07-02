interface RiskMeterProps {
  score: number;
}

export default function RiskMeter({
  score,
}: RiskMeterProps) {
  let riskColor = "bg-green-500";
  let riskText = "LOW RISK";

  if (score < 80) {
    riskColor = "bg-yellow-500";
    riskText = "MEDIUM RISK";
  }

  if (score < 60) {
    riskColor = "bg-red-500";
    riskText = "HIGH RISK";
  }

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-3">
        🤖 AI Success Probability
      </h3>

      <div className="w-full bg-slate-700 rounded-full h-5">
        <div
          className={`${riskColor} h-5 rounded-full`}
          style={{
            width: `${score}%`,
          }}
        />
      </div>

      <p className="mt-3 text-lg">
        {score}% Confidence
      </p>

      <p className="font-semibold">
        {riskText}
      </p>
    </div>
  );
}