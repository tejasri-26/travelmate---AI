interface Props {
  transport: string;
}

export default function TransportStatusCard({
  transport,
}: Props) {
  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        🚦 Live Transport Status
      </h2>

      <div className="space-y-5">

        <div className="bg-slate-800 p-4 rounded-lg">
          <h3 className="font-bold">🚆 Train</h3>
          <p>🟢 Running On Time</p>
          <p>Seats Available: 124</p>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg">
          <h3 className="font-bold">🚌 Bus</h3>
          <p>🟢 Available</p>
          <p>Departure: 2:30 PM</p>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg">
          <h3 className="font-bold">✈ Flight</h3>
          <p>🟡 Delayed 20 mins</p>
          <p>Gate: A12</p>
        </div>

      </div>

      <div className="mt-6 bg-slate-800 p-4 rounded-lg">

        <h3 className="font-bold text-green-400">
          🤖 AI Recommendation
        </h3>

        <p className="mt-2">
          {transport} is currently the most reliable option based on availability and estimated travel conditions.
        </p>

      </div>

    </div>
  );
}