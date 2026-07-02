interface Props {
  score: number;
}

export default function ScoreMeter({
  score,
}: Props) {
  return (
    <div className="mt-6">
      <h3 className="font-bold mb-2">
        🤖 AI Success Probability
      </h3>

      <div className="w-full bg-slate-700 rounded-full h-6">
        <div
          className={`h-6 rounded-full ${
            score >= 80
              ? "bg-green-500"
              : score >= 60
              ? "bg-yellow-500"
              : "bg-red-500"
          }`}
          style={{
            width: `${score}%`,
          }}
        />
      </div>

      <p className="mt-2">
        {score}% Confidence
      </p>
    </div>
  );
}