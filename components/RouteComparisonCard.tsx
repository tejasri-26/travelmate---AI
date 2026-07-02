interface Props {
  routes: any[];
}

export default function RouteComparisonCard({
  routes,
}: Props) {
  return (
    <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h2 className="text-2xl font-bold mb-4">
        🚀 AI Route Comparison
      </h2>

      <div className="overflow-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th>Transport</th>
              <th>Cost</th>
              <th>Time</th>
              <th>Risk</th>
              <th>Score</th>
            </tr>
          </thead>

          <tbody>
            {routes.map((route, index) => (
              <tr key={index}>
                <td>{route.transport}</td>
                <td>₹{route.cost}</td>
                <td>{route.time}</td>
                <td>{route.risk}</td>
                <td>{route.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}