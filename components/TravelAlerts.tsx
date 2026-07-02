interface Props {
  city: string;
}

export default function TravelAlerts({
  city,
}: Props) {
  return (
    <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h2 className="text-2xl font-bold mb-4">
        🚨 Live Travel Alerts
      </h2>

      <div className="space-y-3">

        <div className="bg-red-900/30 p-3 rounded">
          ⚠ Heavy Rain Alert - {city}
        </div>

        <div className="bg-yellow-900/30 p-3 rounded">
          ⚠ Train Delay Alert
        </div>

        <div className="bg-orange-900/30 p-3 rounded">
          ⚠ Flight Congestion Alert
        </div>

        <div className="bg-blue-900/30 p-3 rounded">
          ⚠ Highway Traffic Alert
        </div>

      </div>
    </div>
  );
}