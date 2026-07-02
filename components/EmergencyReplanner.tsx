interface Route {
  transport: string;
  cost: number;
  score: number;
}

interface Props {
  routes: Route[];
}

export default function EmergencyReplanner({
  routes,
}: Props) {

  const backupRoutes = [...routes]
    .sort((a, b) => b.score - a.score)
    .slice(1);

  return (

    <div className="mt-8 bg-red-950 border border-red-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-red-400 mb-5">
        🚨 Emergency AI Replanner
      </h2>

      <div className="bg-red-900 rounded-lg p-4 mb-5">

        <h3 className="font-bold text-lg">
          Primary Route
        </h3>

        <p>
          ❌ Recommended route unavailable
        </p>

      </div>

      <div className="space-y-5">

        {backupRoutes.map((route,index)=>(

          <div
            key={index}
            className="bg-slate-800 rounded-lg p-4"
          >

            <h3 className="font-bold text-lg">

              {index===0 && "🥇"}

              {index===1 && "🥈"}

              {index===2 && "🥉"}

              {" "}

              {route.transport}

            </h3>

            <p>

              💰 ₹{route.cost}

            </p>

            <p>

              ⭐ {route.score}% Success

            </p>

          </div>

        ))}

      </div>

      <div className="mt-6 bg-slate-900 rounded-lg p-4">

        <h3 className="font-bold text-green-400">

          🤖 AI Recommendation

        </h3>

        <p className="mt-2">

          TravelMate AI recommends selecting the highest-ranked backup route to maximize travel success during emergencies.

        </p>

      </div>

    </div>

  );
}