interface Props {
  source: string;
  destination: string;
  backupRoute: string;
}

export default function SmartSOSCard({
  source,
  destination,
  backupRoute,
}: Props) {
  return (
    <div className="mt-8 bg-red-950 border border-red-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-red-400 mb-5">
        🚨 Smart Emergency SOS
      </h2>

      <div className="space-y-3">

        <button className="w-full bg-red-600 py-3 rounded-lg">
          📍 Share Live Journey
        </button>

        <button className="w-full bg-blue-600 py-3 rounded-lg">
          📞 Emergency Contact
        </button>

        <button className="w-full bg-green-600 py-3 rounded-lg">
          🚑 Nearby Hospital
        </button>

        <button className="w-full bg-yellow-600 py-3 rounded-lg">
          👮 Nearby Police
        </button>

      </div>

      <div className="mt-6 bg-slate-900 rounded-lg p-4">

        <h3 className="font-bold text-green-400">
          AI Emergency Report
        </h3>

        <p className="mt-2">
          Current Journey:
          <strong> {source}</strong> →
          <strong> {destination}</strong>
        </p>

        <p>
          Backup Route:
          <strong> {backupRoute}</strong>
        </p>

        <p className="mt-3">
          TravelMate AI recommends sharing your
          journey with family members and keeping
          emergency contacts informed.
        </p>

      </div>

    </div>
  );
}