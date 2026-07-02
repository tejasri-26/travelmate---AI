"use client";

interface Props {
  onStart: () => void;
}

export default function DemoDashboard({
  onStart,
}: Props) {
  return (
    <div className="bg-gradient-to-r from-slate-950 to-slate-900 rounded-2xl p-10 border border-cyan-600">

      <h1 className="text-5xl font-extrabold text-cyan-400">
        ✈ TravelMate AI
      </h1>

      <p className="text-xl text-gray-300 mt-4">
        Multi-Transport Emergency Travel Copilot
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">

        <div className="bg-slate-800 p-5 rounded-xl">
          🤖 Gemini AI Planning
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          🎤 Voice Assistant
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          🗺 AI Route Map
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          🚨 Emergency SOS
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          🌍 Carbon Analysis
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          🧠 Delay Prediction
        </div>

      </div>

      <button
        onClick={onStart}
        className="mt-10 bg-cyan-500 hover:bg-cyan-600 text-black font-bold px-10 py-4 rounded-xl text-xl"
      >
        🚀 Start Live Demo
      </button>

    </div>
  );
}