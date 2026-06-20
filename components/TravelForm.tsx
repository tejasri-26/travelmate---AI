"use client";

import { useState } from "react";

export default function TravelForm() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");

  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mt-12">
      <h2 className="text-2xl font-semibold mb-6">
        Plan Your Journey
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          placeholder="Source City"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="p-3 rounded-lg bg-slate-800"
        />

        <input
          type="text"
          placeholder="Destination City"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="p-3 rounded-lg bg-slate-800"
        />

        <input
          type="date"
          className="p-3 rounded-lg bg-slate-800"
        />

        <input
          type="number"
          placeholder="Budget (₹)"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="p-3 rounded-lg bg-slate-800"
        />
      </div>

      <button
        onClick={() => {
          console.log({
            source,
            destination,
            budget,
          });
        }}
        className="mt-6 bg-blue-600 px-6 py-3 rounded-lg"
      >
        Find Best Route
      </button>
    </div>
  );
}