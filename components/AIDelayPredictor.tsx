interface Props {
  transport: string;
  risk: string;
  score: number;
}

export default function AIDelayPredictor({
  transport,
  risk,
  score,
}: Props) {

  const delay =
    risk === "Low"
      ? 8
      : risk === "Medium"
      ? 22
      : 45;

  const weather =
    risk === "Low"
      ? "Low"
      : risk === "Medium"
      ? "Medium"
      : "High";

  const traffic =
    transport === "Bus"
      ? "High"
      : transport === "Train"
      ? "Low"
      : "Medium";

  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        🧠 AI Delay Predictor
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-gray-400">
            Delay Probability
          </p>

          <h2 className="text-3xl font-bold">
            {delay}%
          </h2>
        </div>

        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-gray-400">
            AI Confidence
          </p>

          <h2 className="text-3xl font-bold">
            {score}%
          </h2>
        </div>

        <div className="bg-slate-800 rounded-lg p-4">
          <p>🌦 Weather</p>
          <h2>{weather}</h2>
        </div>

        <div className="bg-slate-800 rounded-lg p-4">
          <p>🚦 Traffic</p>
          <h2>{traffic}</h2>
        </div>

      </div>

      <div className="mt-6 bg-slate-800 rounded-lg p-4">

        <h3 className="text-green-400 font-bold">
          🤖 AI Advice
        </h3>

        <p className="mt-2">
          Your {transport} journey has an estimated
          delay probability of {delay}%.
          Current travel conditions suggest a
          {risk.toLowerCase()} operational risk.
        </p>

      </div>

    </div>
  );
}