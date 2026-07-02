export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto p-10">

      <h1 className="text-5xl font-extrabold text-cyan-400">
        ✈ TravelMate AI
      </h1>

      <p className="text-gray-400 mt-3 text-xl">
        Multi-Transport Emergency Travel Copilot
      </p>

      {/* Overview */}

      <div className="mt-10 bg-slate-900 rounded-xl p-6 border border-slate-700">

        <h2 className="text-2xl font-bold text-cyan-400">
          🚀 Project Overview
        </h2>

        <p className="mt-4 leading-8">
          TravelMate AI is an intelligent emergency travel
          planning platform that compares trains, buses,
          flights and mixed transport routes.
          It uses AI to recommend the safest,
          fastest and most budget-friendly journey
          while also predicting delays,
          analysing travel risks,
          supporting emergency situations
          and providing offline assistance.
        </p>

      </div>

      {/* Architecture */}

      <div className="mt-8 bg-slate-900 rounded-xl p-6 border border-slate-700">

        <h2 className="text-2xl font-bold text-cyan-400">
          🏗 System Architecture
        </h2>

        <div className="mt-6 space-y-2 text-lg">

          <p>👤 User</p>

          <p>⬇</p>

          <p>📝 Travel Planner</p>

          <p>⬇</p>

          <p>⚡ Next.js API</p>

          <p>⬇</p>

          <p>🤖 Gemini AI</p>

          <p>⬇</p>

          <p>🗺 OpenRouteService</p>

          <p>⬇</p>

          <p>🌍 OpenStreetMap</p>

          <p>⬇</p>

          <p>🗄 Supabase Database</p>

        </div>

      </div>

      {/* Tech Stack */}

      <div className="mt-8 bg-slate-900 rounded-xl p-6 border border-slate-700">

        <h2 className="text-2xl font-bold text-cyan-400">
          🛠 Tech Stack
        </h2>

        <div className="grid md:grid-cols-3 gap-4 mt-6">

          <div>⚛ Next.js</div>

          <div>⚛ React</div>

          <div>🤖 Gemini AI</div>

          <div>🔐 Clerk Authentication</div>

          <div>🗄 Supabase</div>

          <div>🗺 OpenStreetMap</div>

          <div>🚗 OpenRouteService</div>

          <div>🎨 Tailwind CSS</div>

          <div>📄 jsPDF</div>

        </div>

      </div>

      {/* AI Features */}

      <div className="mt-8 bg-slate-900 rounded-xl p-6 border border-slate-700">

        <h2 className="text-2xl font-bold text-cyan-400">
          🤖 AI Features
        </h2>

        <div className="grid md:grid-cols-2 gap-3 mt-6">

          <p>✅ AI Trip Planner</p>

          <p>✅ AI Decision Engine</p>

          <p>✅ Voice Assistant</p>

          <p>✅ AI Chat</p>

          <p>✅ AI Delay Predictor</p>

          <p>✅ Carbon Footprint Calculator</p>

          <p>✅ Smart SOS</p>

          <p>✅ Emergency Replanner</p>

          <p>✅ Route Comparison</p>

          <p>✅ Travel Alerts</p>

          <p>✅ Analytics Dashboard</p>

          <p>✅ Demo Mode</p>

          <p>✅ PDF Export</p>

        </div>

      </div>

    </div>
  );
}