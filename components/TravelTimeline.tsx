interface Props {
  source: string;
  destination: string;
  transport: string;
}

export default function TravelTimeline({
  source,
  destination,
  transport,
}: Props) {
  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        🕒 Smart Travel Timeline
      </h2>

      <div className="space-y-5">

        <div className="flex gap-4">
          <div className="text-2xl">🟢</div>
          <div>
            <h3 className="font-bold">
              Journey Starts
            </h3>
            <p>{source}</p>
          </div>
        </div>

        <div className="border-l-2 border-cyan-500 h-10 ml-3"></div>

        <div className="flex gap-4">
          <div className="text-2xl">
            {transport === "Train"
              ? "🚆"
              : transport === "Bus"
              ? "🚌"
              : transport === "Flight"
              ? "✈️"
              : "🚗"}
          </div>

          <div>
            <h3 className="font-bold">
              Travel
            </h3>

            <p>
              Using {transport}
            </p>
          </div>
        </div>

        <div className="border-l-2 border-cyan-500 h-10 ml-3"></div>

        <div className="flex gap-4">
          <div className="text-2xl">
            🏁
          </div>

          <div>
            <h3 className="font-bold">
              Destination Reached
            </h3>

            <p>{destination}</p>
          </div>
        </div>

      </div>
    </div>
  );
}