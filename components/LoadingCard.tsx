export default function LoadingCard() {
  return (
    <div className="mt-8 bg-slate-900 rounded-xl border border-slate-700 p-10 text-center animate-pulse">

      <h2 className="text-3xl font-bold text-cyan-400">
        🤖 TravelMate AI
      </h2>

      <p className="mt-4 text-gray-400">
        AI is analyzing your journey...
      </p>

      <div className="mt-8 w-full bg-slate-700 h-3 rounded-full overflow-hidden">
        <div className="bg-cyan-400 h-3 w-2/3 animate-pulse rounded-full"></div>
      </div>

    </div>
  );
}