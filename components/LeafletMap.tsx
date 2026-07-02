"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import { useEffect, useState } from "react";

const startIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const endIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface Props {
  source: string;
  destination: string;
  transport: string;
  risk: string;
  score: number;
  backupRoute: string;
  cost: number;
}

function FitBounds({
  points,
}: {
  points: [number, number][];
}) {
  const map = useMap();

  useEffect(() => {
    if (points.length > 1) {
  map.fitBounds(points, {
    padding: [60, 60],
    animate: false,
  });
}
  }, [points, map]);

  return null;
}

export default function LeafletMap({
  source,
  destination,
  transport,
  risk,
  score,
  backupRoute,
  cost,
}: Props) {
  const [route, setRoute] = useState<any>(null);

  useEffect(() => {
    if (
      source.trim().length < 3 ||
      destination.trim().length < 3
    ) {
      return;
    }

    fetch("/api/route-map", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source,
        destination,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success === false) {
          console.log(data.error);
          return;
        }

        setRoute(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [source, destination]);

  if (!route) {
    return (
      <div className="mt-8 bg-slate-900 p-6 rounded-xl">
        <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-8 text-center animate-pulse">

  <h2 className="text-2xl font-bold text-cyan-400">
    🗺 Loading Smart Route...
  </h2>

  <p className="mt-3 text-gray-400">
    Fetching roads from OpenRouteService...
  </p>

</div>
      </div>
    );
  }

  if (
    !route.features ||
    route.features.length === 0
  ) {
    return (
      <div className="mt-8 bg-red-900 p-4 rounded-lg">
        <div className="mt-8 bg-red-900 border border-red-600 rounded-xl p-6">

  <h2 className="text-xl font-bold">
    ⚠ Route Not Found
  </h2>

  <p className="mt-3">

Please check the city names or try another destination.

  </p>

</div>
      </div>
    );
  }

  const coordinates =
    route.features[0].geometry.coordinates;

  const summary =
    route.features[0].properties.summary;

  const distance = (
    summary.distance / 1000
  ).toFixed(1);

  const duration = (
    summary.duration / 3600
  ).toFixed(1);

  const start = coordinates[0];
  const end =
    coordinates[coordinates.length - 1];

  const routePoints = coordinates.map(
    (point: number[]) => [
      point[1],
      point[0],
    ]
  );

  const transportIcon =
    transport === "Flight"
      ? "✈️"
      : transport === "Bus"
      ? "🚌"
      : transport === "Train"
      ? "🚆"
      : "🚗";

  const riskColor =
    risk === "Low"
      ? "text-green-400"
      : risk === "Medium"
      ? "text-yellow-400"
      : "text-red-500";

  const routeColor =
risk==="Low"
?"#16a34a"
:risk==="Medium"
?"#f59e0b"
:"#dc2626";

  return (

    
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4 text-cyan-400">
        🗺 Smart Route Visualization
      </h2>

      <p className="text-gray-400 mb-4">
        AI-generated route with distance, travel time and transport analysis.
      </p>

      <div className="mb-5">

<span className="bg-blue-600 px-5 py-2 rounded-full font-bold">

{transportIcon} {transport}

</span>

</div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mb-4">
        <h2 className="text-xl font-bold text-cyan-400 mb-4">
          📍 Route Information
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

  <div className="bg-slate-800 rounded-xl p-4">
    <p className="text-gray-400">📏 Distance</p>
    <h2 className="text-2xl font-bold">{distance} km</h2>
  </div>

  <div className="bg-slate-800 rounded-xl p-4">
    <p className="text-gray-400">⏱ Time</p>
    <h2 className="text-2xl font-bold">{duration} hrs</h2>
  </div>

  <div className="bg-slate-800 rounded-xl p-4">
    <p className="text-gray-400">🤖 Confidence</p>
    <h2 className="text-2xl font-bold">{score}%</h2>
  </div>

  <div className="bg-slate-800 rounded-xl p-4">
    <p className="text-gray-400">⚠ Risk</p>
    <h2 className={riskColor}>{risk}</h2>
  </div>

  <div className="bg-slate-800 rounded-xl p-4">
    <p className="text-gray-400">🚆 Transport</p>
    <h2>{transport}</h2>
  </div>

  <div className="bg-slate-800 rounded-xl p-4">
  <p className="text-gray-400">
    💰 Estimated Cost
  </p>

  <h2 className="text-2xl font-bold text-green-400">
    ₹{cost}
  </h2>
</div>

<div className="bg-slate-800 rounded-xl p-4">
  <p className="text-gray-400">
    🔄 Backup Route
  </p>

  <h2 className="text-sm font-semibold">
    Available
  </h2>
</div>

</div>
      </div>

      <div className="flex gap-6 mb-4 text-sm bg-slate-800 p-3 rounded-lg">
        <div>
          🟢 <strong>Journey Start</strong>
        </div>

        <div>
          🔴 <strong>Destination</strong>
        </div>

        <div>
          🔵 <strong>AI Recommended Route</strong>
        </div>
      </div>

      <MapContainer
        center={[start[1], start[0]]}
        zoom={7}
        style={{
          height: "500px",
          width: "100%",
          borderRadius: "12px",
        }}
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker
  position={[start[1], start[0]]}
  icon={startIcon}
>
          <Popup>{source}</Popup>
        </Marker>

        <Marker
  position={[end[1], end[0]]}
  icon={endIcon}
>
          <Popup>{destination}</Popup>
        </Marker>

       <Polyline
  positions={routePoints}
  pathOptions={{
    color: routeColor,
    weight: 7,
    opacity: 0.9,
  }}
/>
        <FitBounds points={routePoints} />
      </MapContainer>

      <div className="text-center text-gray-400 text-sm mt-4">
        Powered by{" "}
        <strong className="text-cyan-400">
          OpenStreetMap
        </strong>{" "}
        +{" "}
        <strong className="text-cyan-400">
          OpenRouteService
        </strong>{" "}
        +{" "}
        <strong className="text-cyan-400">
          TravelMate AI
        </strong>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mt-6">

<h2 className="text-xl font-bold text-cyan-400">

🤖 AI Route Decision

</h2>

<ul className="mt-4 space-y-2">

<li>✅ Best Transport: {transport}</li>

<li>✅ Estimated Distance: {distance} km</li>

<li>✅ Estimated Time: {duration} hrs</li>

<li>✅ Success Probability: {score}%</li>

<li>✅ Risk Level: {risk}</li>

<li>✅ Backup Route Ready</li>

</ul>

<p className="mt-4">

TravelMate AI recommends this route because it provides the best balance between travel time, travel cost, safety and success probability.

</p>

</div>
    </div>
  );
}