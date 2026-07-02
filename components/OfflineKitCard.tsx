export default function OfflineKitCard() {
  return (
    <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h2 className="text-2xl font-bold mb-4">
        📦 Offline Emergency Kit
      </h2>

      <ul className="space-y-2">
        <li>🔋 Carry Power Bank</li>
        <li>💵 Keep Emergency Cash</li>
        <li>🪪 Carry ID Proof</li>
        <li>📱 Save Offline Maps</li>
        <li>🚆 Keep Backup Route Ready</li>
        <li>📞 Save Emergency Contacts</li>
        <li>🎫 Screenshot Tickets</li>
      </ul>

      <button
        className="mt-6 bg-orange-600 px-4 py-2 rounded-lg"
        onClick={() =>
          alert("Offline Emergency Kit Ready!")
        }
      >
        Download Emergency Kit
      </button>
    </div>
  );
}