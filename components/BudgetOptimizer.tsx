interface Props {
  budget: number;
  cost: number;
  transport: string;
}

export default function BudgetOptimizer({
  budget,
  cost,
  transport,
}: Props) {

  const saved = budget - cost;

  const percent =
    Math.max(
      0,
      Math.round((saved / budget) * 100)
    );

  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-green-400 mb-5">
        💰 Smart Budget Optimizer
      </h2>

      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-slate-800 rounded-xl p-5">
          <p className="text-gray-400">
            Budget
          </p>

          <h2 className="text-3xl font-bold">
            ₹{budget}
          </h2>
        </div>

        <div className="bg-slate-800 rounded-xl p-5">
          <p className="text-gray-400">
            Recommended Cost
          </p>

          <h2 className="text-3xl font-bold">
            ₹{cost}
          </h2>
        </div>

        <div className="bg-green-900 rounded-xl p-5">

          <p>You Save</p>

          <h2 className="text-3xl font-bold">
            ₹{saved}
          </h2>

        </div>

      </div>

      <div className="mt-6 bg-slate-800 rounded-lg p-5">

        <h3 className="font-bold text-green-400">
          🤖 AI Budget Advice
        </h3>

        <p className="mt-3">

          By selecting

          <strong> {transport}</strong>

          you save

          <strong> {percent}%</strong>

          of your total travel budget while
          maintaining a high travel success score.

        </p>

      </div>

    </div>
  );
}