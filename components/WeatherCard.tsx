interface Props {
  source: string;
}

export default function WeatherCard({
  source,
}: Props) {
  const weather =
    Math.random() > 0.5
      ? "Sunny"
      : "Heavy Rain";

  const risk =
    weather === "Sunny"
      ? "Low"
      : "High";

  return (
    <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h2 className="text-2xl font-bold mb-4">
        🌦 Weather Intelligence
      </h2>

      <p>
        <strong>City:</strong> {source}
      </p>

      <p>
        <strong>Condition:</strong> {weather}
      </p>

      <p>
        <strong>Weather Risk:</strong> {risk}
      </p>
    </div>
  );
}