"use client";

interface Props {
  plans: any[];
}

export default function TravelAnalyticsDashboard({
  plans,
}: Props) {

  const totalTrips = plans.length;

  const totalBudget = plans.reduce(
    (sum, p) => sum + Number(p.cost || 0),
    0
  );

  const averageScore =
    totalTrips > 0
      ? Math.round(
          plans.reduce(
            (sum, p) => sum + Number(p.score || 0),
            0
          ) / totalTrips
        )
      : 0;

  const highRiskTrips = plans.filter(
    (p) => p.risk === "High"
  ).length;

  const carbonSaved =
    totalTrips * 18;

  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        📊 AI Travel Analytics
      </h2>

      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-slate-800 rounded-xl p-5">
          <p>Total Trips</p>
          <h2 className="text-3xl font-bold">
            {totalTrips}
          </h2>
        </div>

        <div className="bg-slate-800 rounded-xl p-5">
          <p>Total Budget</p>
          <h2 className="text-3xl font-bold">
            ₹{totalBudget}
          </h2>
        </div>

        <div className="bg-slate-800 rounded-xl p-5">
          <p>Average AI Score</p>
          <h2 className="text-3xl font-bold">
            {averageScore}%
          </h2>
        </div>

        <div className="bg-slate-800 rounded-xl p-5">
          <p>High Risk Trips</p>
          <h2 className="text-3xl font-bold">
            {highRiskTrips}
          </h2>
        </div>

        <div className="bg-slate-800 rounded-xl p-5">
          <p>Carbon Saved</p>
          <h2 className="text-3xl font-bold">
            {carbonSaved} kg
          </h2>
        </div>

      </div>

    </div>
  );
}