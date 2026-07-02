interface Props {
  transport: string;
}

export default function CarbonFootprintCard({
  transport,
}: Props) {

  const emissions = {
    Train: 18,
    Bus: 41,
    Flight: 156,
    "Mixed Route": 60,
  };

  const current =
    emissions[
      transport as keyof typeof emissions
    ] ?? 41;

  const saved = 156 - current;

  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-green-400 mb-6">
        🌍 Carbon Footprint Analysis
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <div className="bg-slate-800 p-4 rounded-lg">
          <p>Current Route</p>
          <h2 className="text-3xl font-bold">
            {current} kg CO₂
          </h2>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg">
          <p>Carbon Saved</p>
          <h2 className="text-3xl font-bold text-green-400">
            {saved} kg
          </h2>
        </div>

      </div>

      <div className="mt-6 bg-slate-800 rounded-lg p-4">

        <h3 className="font-bold text-green-400">
          🤖 AI Recommendation
        </h3>

        <p className="mt-2">
          Choosing {transport} significantly
          reduces environmental impact compared
          with air travel.
        </p>

      </div>

    </div>
  );
}