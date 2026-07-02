interface Props {
  weather: string;
  transport: string;
}

export default function TravelChecklist({
  weather,
  transport,
}: Props) {

  const items = [
    "Government ID",
    "Power Bank",
    "Emergency Cash",
    "Phone Charger",
    "Offline Maps",
    "Emergency Contacts",
    "Screenshot Tickets",
    "Water Bottle",
  ];

  if (weather === "Heavy Rain") {
    items.push("Raincoat");
    items.push("Waterproof Bag");
  }

  if (transport === "Flight") {
    items.push("Passport / Boarding Pass");
  }

  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-5">
        🎒 AI Travel Checklist
      </h2>

      <div className="space-y-3">

        {items.map((item, index) => (
          <div key={index}>
            ☑ {item}
          </div>
        ))}

      </div>

      <div className="mt-6 bg-slate-800 rounded-lg p-4">

        <h3 className="font-bold text-green-400">
          🤖 AI Advice
        </h3>

        <p className="mt-2">
          Prepare all important documents before departure.
          Download tickets and offline maps in advance.
        </p>

      </div>

    </div>
  );
}