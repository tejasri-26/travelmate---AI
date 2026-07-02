interface Props {
  insight: string;
}

export default function AIInsightCard({
  insight,
}: Props) {
  return (
    <div className="mt-8 bg-indigo-950 border border-indigo-700 rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-4">
        🤖 AI Travel Insight
      </h2>

      <p className="text-slate-200 leading-7">
        {insight}
      </p>
    </div>
  );
}