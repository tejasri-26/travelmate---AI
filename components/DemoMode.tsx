"use client";

interface Props {
  setSource: (value: string) => void;
  setDestination: (value: string) => void;
  setBudget: (value: string) => void;
  setTransport: (value: string) => void;
  setUrgency: (value: string) => void;

  handleSubmit: () => Promise<void>;
}

export default function DemoMode({
  setSource,
  setDestination,
  setBudget,
  setTransport,
  setUrgency,
  handleSubmit,
}: Props) {

  const loadScenario = async (
  source: string,
  destination: string,
  budget: string,
  transport: string,
  urgency: string
) => {
  setSource(source);
  setDestination(destination);
  setBudget(budget);
  setTransport(transport);
  setUrgency(urgency);

  // Wait for React state updates
  setTimeout(() => {
    handleSubmit();
  }, 300);
};

  return (
    <div className="mt-10 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-2">
        🎬 Demo Mode
      </h2>

      <p className="text-gray-400 mb-6">
        One click fills the travel planner with realistic scenarios for live demonstrations.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

        <button
          onClick={() =>
            loadScenario(
              "Warangal",
              "Hyderabad",
              "1000",
              "Train",
              "Normal"
            )
          }
          className="bg-blue-600 hover:bg-blue-700 rounded-lg p-4 text-left"
        >
          <h3 className="font-bold">🚆 Student Budget Trip</h3>
          <p className="text-sm mt-2">
            Warangal → Hyderabad
          </p>
        </button>

        <button
          onClick={() =>
            loadScenario(
              "Delhi",
              "Mumbai",
              "5000",
              "Flight",
              "Emergency"
            )
          }
          className="bg-red-600 hover:bg-red-700 rounded-lg p-4 text-left"
        >
          <h3 className="font-bold">
            🚨 Emergency Flight
          </h3>

          <p className="text-sm mt-2">
            Delhi → Mumbai
          </p>
        </button>

        <button
          onClick={() =>
            loadScenario(
              "Chennai",
              "Bengaluru",
              "1500",
              "Bus",
              "Urgent"
            )
          }
          className="bg-green-600 hover:bg-green-700 rounded-lg p-4 text-left"
        >
          <h3 className="font-bold">
            🚌 Urgent Bus Journey
          </h3>

          <p className="text-sm mt-2">
            Chennai → Bengaluru
          </p>
        </button>

        <button
          onClick={() =>
            loadScenario(
              "Kolkata",
              "Bhubaneswar",
              "2500",
              "Train",
              "Emergency"
            )
          }
          className="bg-purple-600 hover:bg-purple-700 rounded-lg p-4 text-left"
        >
          <h3 className="font-bold">
            🌧 Flood Emergency
          </h3>

          <p className="text-sm mt-2">
            Kolkata → Bhubaneswar
          </p>
        </button>

        <button
          onClick={() =>
            loadScenario(
              "Hyderabad",
              "Goa",
              "7000",
              "Flight",
              "Normal"
            )
          }
          className="bg-orange-600 hover:bg-orange-700 rounded-lg p-4 text-left"
        >
          <h3 className="font-bold">
            🏖 Family Vacation
          </h3>

          <p className="text-sm mt-2">
            Hyderabad → Goa
          </p>
        </button>

        <button
          onClick={() =>
            loadScenario(
              "Mumbai",
              "Pune",
              "800",
              "Mixed Route",
              "Urgent"
            )
          }
          className="bg-pink-600 hover:bg-pink-700 rounded-lg p-4 text-left"
        >
          <h3 className="font-bold">
            🚗 Mixed Transport
          </h3>

          <p className="text-sm mt-2">
            Mumbai → Pune
          </p>
        </button>

      </div>

      <div className="mt-6 bg-slate-800 rounded-lg p-4">

        <h3 className="font-bold text-green-400">
          🤖 Demo Tip
        </h3>

        <p className="mt-2">
          Click any scenario, then press
          <strong> "Find Best Route"</strong>
          to instantly demonstrate the complete AI travel planning workflow.
        </p>

      </div>

    </div>
  );
}