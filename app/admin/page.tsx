"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [stats, setStats] = useState({
  totalPlans: 0,
  avgScore: 0,
  highRiskTrips: 0,
  avgCost: 0,
  emergencyTrips: 0,
  mostPopularTransport: "N/A",
});
  useEffect(() => {
    const loadAnalytics = async () => {
      const response = await fetch("/api/analytics");

      const data = await response.json();

      setStats(data);
    };

    loadAnalytics();
  }, []);

  return (
    <div className="min-h-screen p-8">

      <h1 className="text-5xl font-bold mb-8">
        📊 Travel Analytics Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2>Total Plans</h2>
          <p className="text-4xl font-bold mt-4">
            {stats.totalPlans}
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2>Avg Success Score</h2>
          <p className="text-4xl font-bold mt-4">
            {stats.avgScore}%
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2>High Risk Trips</h2>
          <p className="text-4xl font-bold mt-4">
            {stats.highRiskTrips}
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2>Avg Cost</h2>
          <p className="text-4xl font-bold mt-4">
            ₹{stats.avgCost}
          </p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl">
  <h2>Emergency Trips</h2>
  <p className="text-4xl font-bold mt-4">
    {stats.emergencyTrips}
  </p>
</div>

<div className="bg-slate-900 p-6 rounded-xl">
  <h2>Popular Transport</h2>
  <p className="text-4xl font-bold mt-4">
    {stats.mostPopularTransport}
  </p>
</div>
      </div>

      <div className="mt-10 bg-slate-900 p-6 rounded-xl">

        <h2 className="text-3xl font-semibold mb-6">
          AI Travel Insights
        </h2>

        <ul className="space-y-3">
          <li>
            Total plans generated:
            {" "}
            {stats.totalPlans}
          </li>

          <li>
            Average success score:
            {" "}
            {stats.avgScore}%
          </li>

          <li>
            Average trip cost:
            {" "}
            ₹{stats.avgCost}
          </li>
        <li>
  Emergency trips:
  {" "}
  {stats.emergencyTrips}
</li>

<li>
  Most popular transport:
  {" "}
  {stats.mostPopularTransport}
</li>
          <li>
            High risk trips detected:
            {" "}
            {stats.highRiskTrips}
          </li>
        </ul>

      </div>

    </div>
  );
}