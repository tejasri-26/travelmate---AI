interface EmergencyCardProps {
  backupRoute: string;
  advice: string;
}

export default function EmergencyCard({
  backupRoute,
  advice,
}: EmergencyCardProps) {
  return (
    <div className="mt-6 border border-red-700 bg-red-950 p-6 rounded-xl">

      <h2 className="text-2xl font-bold text-red-400 mb-4">
        🚨 Emergency Mode Activated
      </h2>

      <p>
        <strong>Backup Route:</strong> {backupRoute}
      </p>

      <p className="mt-3">
        <strong>Advice:</strong> {advice}
      </p>

    </div>
  );
}