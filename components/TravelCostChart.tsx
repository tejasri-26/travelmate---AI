"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  routes: any[];
}

export default function TravelCostChart({
  routes,
}: Props) {
  const data = {
    labels: routes.map(
      (route) => route.transport
    ),

    datasets: [
      {
        label: "Travel Cost (₹)",
        data: routes.map(
          (route) => route.cost
        ),
      },
    ],
  };

  return (
    <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h2 className="text-2xl font-bold mb-4">
        📊 Travel Cost Comparison
      </h2>

      <Bar data={data} />
    </div>
  );
}