interface Route {
  transport: string;
  cost: number;
  time: string;
  risk: string;
  score: number;
}

interface Props {
  routes: Route[];
}

export default function TransportRankingCard({
  routes,
}: Props) {
  const sortedRoutes = [...routes].sort(
    (a, b) => b.score - a.score
  );

  const medals = ["🥇", "🥈", "🥉", "4️⃣"];

  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        🏆 AI Transport Ranking
      </h2>

      <div className="space-y-5">

        {sortedRoutes.map((route, index) => (

          <div
            key={index}
            className="bg-slate-800 rounded-xl p-5"
          >

            <h3 className="text-xl font-bold">

              {medals[index]} {route.transport}

            </h3>

            <p className="mt-2">
              ⭐ Score: {route.score}/100
            </p>

            <p>
              💰 Cost: ₹{route.cost}
            </p>

            <p>
              ⚠ Risk: {route.risk}
            </p>

            <p className="mt-3 text-gray-300">

              {route.transport === "Train" &&
                "Cheapest and most reliable option with good availability."}

              {route.transport === "Flight" &&
                "Fastest option but higher cost."}

              {route.transport === "Bus" &&
                "Budget-friendly with longer travel duration."}

              {route.transport === "Mixed Route" &&
                "Good balance of speed and flexibility."}

            </p>

          </div>

        ))}

      </div>

    </div>
  );
}