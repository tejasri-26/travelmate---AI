"use client";

import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

interface Props {
  score: number;
}

export default function AIConfidenceGauge({
  score,
}: Props) {
  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        🤖 AI Confidence
      </h2>

      <div className="w-52 mx-auto">

        <CircularProgressbar
          value={score}
          text={`${score}%`}
          styles={buildStyles({
            textColor: "#22d3ee",
            pathColor: "#06b6d4",
            trailColor: "#1e293b",
          })}
        />

      </div>

      <p className="text-center text-gray-400 mt-5">
        TravelMate AI confidence based on
        route quality, travel history,
        weather, risk and transport availability.
      </p>

    </div>
  );
}