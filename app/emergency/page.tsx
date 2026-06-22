export default function EmergencyPage() {
  return (
    <div className="min-h-screen p-8">

      <h1 className="text-4xl font-bold mb-8 text-red-400">
        🚨 Emergency Travel Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Payment Checklist */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h2 className="text-2xl font-semibold mb-4">
            💳 Payment Readiness
          </h2>

          <ul className="space-y-2">
            <li>✅ Keep UPI apps ready</li>
            <li>✅ Keep Debit/Credit card nearby</li>
            <li>✅ Ensure bank balance is sufficient</li>
            <li>✅ Save multiple payment methods</li>
          </ul>
        </div>

        {/* Network Checklist */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h2 className="text-2xl font-semibold mb-4">
            📶 Network Readiness
          </h2>

          <ul className="space-y-2">
            <li>✅ Use stable WiFi if available</li>
            <li>✅ Keep mobile hotspot ready</li>
            <li>✅ Check mobile data balance</li>
            <li>✅ Keep backup SIM card available</li>
          </ul>
        </div>

        {/* Backup Strategy */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h2 className="text-2xl font-semibold mb-4">
            🔄 Backup Strategy
          </h2>

          <ul className="space-y-2">
            <li>✅ Check nearby railway stations</li>
            <li>✅ Check nearby airports</li>
            <li>✅ Prepare alternative travel plans</li>
            <li>✅ Keep emergency contacts ready</li>
          </ul>
        </div>

        {/* Emergency Advice */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h2 className="text-2xl font-semibold mb-4">
            🧠 AI Emergency Advice
          </h2>

          <p>
            During emergency travel, always maintain at least
            one backup route and two payment methods for
            maximum success probability.
          </p>
        </div>
    <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
  <h2 className="text-2xl font-semibold mb-4">
    ⚠️ Travel Risk Analyzer
  </h2>

  <div className="space-y-2">
    <p>Weather Risk: Low</p>
    <p>Network Risk: Medium</p>
    <p>Payment Risk: Low</p>
    <p>Route Availability Risk: Medium</p>
  </div>

  <div className="mt-4">
    <span className="bg-green-600 px-4 py-2 rounded-lg">
      Overall Risk Score: 78/100
    </span>
  </div>
</div>
<div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
  <h2 className="text-2xl font-semibold mb-4">
    🚆 Emergency Route Suggestions
  </h2>

  <ul className="space-y-2">
    <li>Hyderabad → Vijayawada → Chennai</li>
    <li>Hyderabad → Bengaluru → Chennai</li>
    <li>Direct Flight Backup Route</li>
    <li>Bus + Train Mixed Route</li>
  </ul>
</div>
<div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
  <h2 className="text-2xl font-semibold mb-4">
    🤖 AI Emergency Success Score
  </h2>

  <div className="text-5xl font-bold text-green-400">
    87%
  </div>

  <p className="mt-4">
    Based on backup routes, payment readiness,
    network readiness and transport availability.
  </p>
</div>
      </div>
    </div>
  );
}