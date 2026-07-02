interface Props {
  plans: any[];
}

export default function TravelHistoryTimeline({
  plans,
}: Props) {
  return (
    <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h2 className="text-2xl font-bold mb-6">
        🕒 Travel History Timeline
      </h2>

      <div className="space-y-4">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="border-l-4 border-blue-500 pl-4"
          >
            <p>
              <strong>
                {plan.source} → {plan.destination}
              </strong>
            </p>

            <p>
              Transport: {plan.transport}
            </p>

            <p>
              Score: {plan.score}%
            </p>

            <p>
              Risk: {plan.risk}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}