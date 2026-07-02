"use client";

import { useState } from "react";
import { TravelRequest } from "../types/TravelRequest";
import ResultCard from "./ResultCard";
import EmergencyCard from "./EmergencyCard";
import { supabase } from "../lib/supabase";
import { useUser } from "@clerk/nextjs";
import RouteComparisonCard from "./RouteComparisonCard";
import RiskAnalysisCard from "./RiskAnalysisCard";
import TravelCostChart from "./TravelCostChart";
import OfflineKitCard from "./OfflineKitCard";
import WeatherCard from "./WeatherCard";
import AIInsightCard from "./AIInsightCard";
import AIChat from "./AIChat";
import TravelAlerts from "./TravelAlerts";
import dynamic from "next/dynamic";
import AIDecisionCard from "./AIDecisionCard";
import TransportRankingCard from "./TransportRankingCard";
import EmergencyReplanner from "./EmergencyReplanner";
import TravelTimeline from "./TravelTimeline";
import BudgetOptimizer from "./BudgetOptimizer";
import TravelChecklist from "./TravelChecklist";
import TransportStatusCard from "./TransportStatusCard";
import AIDelayPredictor from "./AIDelayPredictor";
import CarbonFootprintCard from "./CarbonFootprintCard";
import SmartSOSCard from "./SmartSOSCard";
import DemoMode from "./DemoMode";
import DemoDashboard from "./DemoDashboard";
import AIConfidenceGauge from "./AIConfidenceGauge";
import TravelAnalyticsDashboard from "./TravelAnalyticsDashboard";
import DownloadReportButton from "./DownloadReportButton";


const LeafletMap = dynamic(
  () => import("./LeafletMap"),
  {
    ssr: false,
  }
);

export default function TravelForm() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [transport, setTransport] = useState("Any");
  const [urgency, setUrgency] = useState("Normal");
  const [error, setError] = useState("");
  const [resultMessage, setResultMessage] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [travelPlan, setTravelPlan] = useState<any>(null);
  const [showEmergency, setShowEmergency] = useState(false);
  const [listening, setListening] = useState(false);
  const [routes, setRoutes] = useState<any[]>([]);
  const { user } = useUser();
  const [showDashboard, setShowDashboard] = useState(true);
  const [loading, setLoading] = useState(false);

  
  const startVoiceInput = () => {
  

  const SpeechRecognition =
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition not supported");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    console.log("🎤 Listening...");
    setListening(true);
  };

  recognition.onresult = (event: any) => {
    const transcript =
      event.results[0][0].transcript;

    console.log("VOICE:", transcript);

    setResultMessage(
      "🎤 Voice Command: " + transcript
    );

    parseVoiceCommand(transcript);

    setListening(false);
  };

  recognition.onerror = (event: any) => {
    console.log("ERROR:", event.error);
    alert("Speech Error: " + event.error);
    setListening(false);
  };

  recognition.onend = () => {
    console.log("Recognition ended");
    setListening(false);
  };

  recognition.start();
};



const parseVoiceCommand = (text: string) => {
  console.log("Parser Running");
  const lower = text.toLowerCase();

  console.log("Voice Input:", lower);

  // Budget
  const budgetMatch =
    lower.match(/(\d+)\s*(rupees|rs|budget)?/);

  if (budgetMatch) {
    setBudget(budgetMatch[1]);
  }

  // From -> To
  const routeMatch =
    lower.match(
      /from\s+([a-z\s]+)\s+to\s+([a-z\s]+?)(?:\s+under|\s+budget|\s+\d+|$)/
    );

  if (routeMatch) {
    setSource(
      routeMatch[1]
        .trim()
        .replace(/[.,!?]/g, "")
    );

    setDestination(
      routeMatch[2]
        .trim()
        .replace(/[.,!?]/g, "")
    );
  }
  
  if (showDashboard) {
  return (
    <DemoDashboard
      onStart={() => setShowDashboard(false)}
    />
  );
}
  // Transport Detection
  if (
  lower.includes("flight") ||
  lower.includes("airplane") ||
  lower.includes("plane")
) {
  setTransport("Flight");
}

  if (lower.includes("train")) {
    setTransport("Train");
  }

  if (lower.includes("bus")) {
    setTransport("Bus");
  }

  // Urgency Detection
  const emergencyWords = [
  "emergency",
  "urgent",
  "immediately",
  "as soon as possible",
  "critical",
];

if (
  lower.includes("emergency") ||
  lower.includes("critical")
) {
  setUrgency("Emergency");
}
else if (
  lower.includes("urgent") ||
  lower.includes("quick")
)
{
  setUrgency("Urgent");
}
else {
  setUrgency("Normal");
}
};

  const handleSubmit = async() => {
  if (!source.trim()) {
    setError("Source city is required");
    return;
  }

  if (!destination.trim()) {
    setError("Destination city is required");
    return;
  }

  if (!budget || Number(budget) <= 0) {
    setError("Budget must be greater than 0");
    return;
  }

  setError("");
  setLoading(true);

  const request: TravelRequest = {
  source,
  destination,
  budget: Number(budget),
  journeyDate: "",
  passengers: Number(passengers),
  transport,
  urgency,
};

const response = await fetch("/api/travel_plan", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(request),
});

const result = await response.json();

setResultMessage(result.message);

setTravelPlan(result.recommendation);


console.log("API RESULT:", result);
console.log("ROUTES:", result.routes);

setRoutes(result.routes);

if (urgency === "Emergency") {
  setShowEmergency(true);
} else {
  setShowEmergency(false);
}

setLoading(false);
setShowResult(true);

console.log(result);
};

const savePlan = async () => {
  if (!travelPlan) return;

  try {
    const { error } = await supabase
      .from("TravelPlan")
      .insert([
        {
  user_id: user?.id,
  source,
  destination,
  cost: Number(budget),
  route: travelPlan.route,
  score: travelPlan.score,
  risk: travelPlan.risk,
  recommendation: travelPlan.recommendation,
  transport,
  urgency,
}
      ]);

    if (error) {
      console.error(error);
      alert("Failed to save plan.");
      return;
    }

    alert("Plan saved successfully!");
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
};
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

        <input
  type="number"
  placeholder="Passengers"
  value={passengers}
  onChange={(e) => setPassengers(e.target.value)}
  className="p-3 rounded-lg bg-slate-800"
/>

<select
  value={transport}
  onChange={(e) => setTransport(e.target.value)}
  className="p-3 rounded-lg bg-slate-800"
>
  <option>Any</option>
  <option>Train</option>
  <option>Bus</option>
  <option>Flight</option>
  <option>Mixed Route</option>
</select>

<select
  value={urgency}
  onChange={(e) => setUrgency(e.target.value)}
  className="p-3 rounded-lg bg-slate-800"
>
  <option>Normal</option>
  <option>Urgent</option>
  <option>Emergency</option>
</select>
      </div>
      <DemoMode
  setSource={setSource}
  setDestination={setDestination}
  setBudget={setBudget}
  setTransport={setTransport}
  setUrgency={setUrgency}
  handleSubmit={handleSubmit}
/>
      {error && (
        <p className="text-red-400 mt-4">
          {error}
        </p>
      )}
      {loading && (
  <div className="mt-6 bg-slate-900 border border-cyan-500 rounded-xl p-6 text-center animate-pulse">

    <h2 className="text-2xl font-bold text-cyan-400">
      🤖 AI is Planning Your Journey...
    </h2>

    <p className="mt-3 text-gray-400">
      Comparing Train • Bus • Flight • Mixed Routes
    </p>

  </div>
)}
      {resultMessage && (
         <p className="text-green-400 mt-4">
          {resultMessage}
         </p>
      )}
      <div className="mt-6 flex gap-4">

  <button
    onClick={() => {
  console.log("VOICE BUTTON CLICKED");
  startVoiceInput();
}}
    className="bg-red-600 px-6 py-3 rounded-lg"
  >
    {listening ? "Listening..." : "🎤 Voice Input"}
  </button>

  <button
    onClick={handleSubmit}
    className="bg-blue-600 px-6 py-3 rounded-lg"
  >
    Find Best Route
  </button>
<button
  onClick={() =>
    parseVoiceCommand(
      "Emergency flight from Delhi to Mumbai budget 5000"
    )
  }
  className="bg-yellow-600 px-4 py-2 rounded-lg"
>
  Test Voice Parser
</button>
</div>
      {showResult && (
  <>
    <ResultCard
      route={travelPlan.route}
      score={travelPlan.score}
      cost={Number(budget)}
      risk={travelPlan.risk}
      recommendation={travelPlan.recommendation}
      bestTransport={travelPlan.bestTransport}
      onSave={savePlan}
    />
    
    {travelPlan && (

<DownloadReportButton

source={source}

destination={destination}

transport={travelPlan.bestTransport}

cost={Number(budget)}

score={travelPlan.score}

risk={travelPlan.risk}

recommendation={travelPlan.recommendation}

/>

)} 

    <AIDecisionCard
      transport={travelPlan.bestTransport}
      score={travelPlan.score}
      risk={travelPlan.risk}
      cost={Number(budget)}
      backupRoute={travelPlan.backupRoute}
    />
  </>
)}

{travelPlan?.aiInsight && (
  <AIInsightCard
    insight={travelPlan.aiInsight}
  />
)}

{showEmergency && (
  <>
    <EmergencyCard
      backupRoute={travelPlan.backupRoute}
      advice={travelPlan.emergencyAdvice}
    />

    <EmergencyReplanner
      routes={routes}
    />
  </>
)}


{routes.length > 0 && (
  <>
    <RouteComparisonCard routes={routes} />

    <TransportRankingCard
      routes={routes}
    />
  </>
)}
{travelPlan && (
  <RiskAnalysisCard
    budget={Number(budget)}
    score={travelPlan.score}
  />
)}
{routes.length > 0 && (
  <TravelCostChart routes={routes} />
)}
{travelPlan && (
  <OfflineKitCard />
)}
{travelPlan && (
  <WeatherCard source={source} />
)}
{travelPlan && (
  <TravelChecklist
    weather="Heavy Rain"
    transport={travelPlan.bestTransport}
  />
)}
{travelPlan && (
  <TransportStatusCard
    transport={travelPlan.bestTransport}
  />
)}
{travelPlan && (
  <AIDelayPredictor
    transport={travelPlan.bestTransport}
    risk={travelPlan.risk}
    score={travelPlan.score}
  />
)}
{travelPlan && (
  <AIConfidenceGauge
    score={travelPlan.score}
  />
)}
{travelPlan && (
  <CarbonFootprintCard
    transport={travelPlan.bestTransport}
  />
)}
{travelPlan && (
  <SmartSOSCard
    source={source}
    destination={destination}
    backupRoute={travelPlan.backupRoute}
  />
)}
{travelPlan && (
  <LeafletMap
  source={source}
  destination={destination}
  transport={travelPlan.bestTransport}
  risk={travelPlan.risk}
  score={travelPlan.score}
  backupRoute={travelPlan.backupRoute}
  cost={Number(budget)}
/>
)}
{travelPlan && (
  <TravelTimeline
    source={source}
    destination={destination}
    transport={travelPlan.bestTransport}
  />
)}
{travelPlan && (
  <BudgetOptimizer
    budget={Number(budget)}
    cost={Number(budget)}
    transport={travelPlan.bestTransport}
  />
)}
{travelPlan && (
  <TravelAlerts city={destination} />
)}
{travelPlan && (
  <AIChat />
)}
    </div>
  );
}