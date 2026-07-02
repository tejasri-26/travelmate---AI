import { NextResponse } from "next/server";

export async function POST(request: Request) {
const body = await request.json();

const routes = [
{
transport: "Train",
cost: 1200,
time: "12 hrs",
risk: "Medium",
score: 82,
},
{
transport: "Bus",
cost: 900,
time: "14 hrs",
risk: "Medium",
score: 75,
},
{
transport: "Flight",
cost: 4500,
time: "2 hrs",
risk: "Low",
score: 95,
},
{
transport: "Mixed Route",
cost: 1800,
time: "8 hrs",
risk: "Low",
score: 88,
},
];

let bestRoute = routes[0];

routes.forEach((route) => {
if (
route.cost <= body.budget &&
route.score > bestRoute.score
) {
bestRoute = route;
}
});

let recommendation = "";

if (body.transport === "Flight") {
recommendation =
"Flight is fastest but more expensive. Keep airport arrival buffer and monitor delays.";
} else if (body.transport === "Train") {
recommendation =
"Train offers best balance between cost and reliability. Consider backup Tatkal options.";
} else if (body.transport === "Bus") {
recommendation =
"Bus is budget friendly but may face traffic delays. Keep extra travel buffer.";
} else if (body.transport === "Mixed Route") {
recommendation =
"Mixed transport reduces travel risk by providing alternative connections.";
} else {
recommendation =
"AI recommends comparing train, bus and flight options before final booking.";
}

if (body.urgency === "Emergency") {
recommendation +=
" Emergency travel detected. Keep backup tickets and emergency contacts ready.";
}

if (body.urgency === "Urgent") {
recommendation +=
" Consider faster transport modes to avoid delays.";
}

if (body.budget < 1000) {
recommendation +=
" Budget is limited. Bus and train routes are recommended.";
}

if (body.budget > 5000) {
recommendation +=
" Budget allows premium travel options including flights.";
}

if (body.passengers > 4) {
recommendation +=
" Group travel detected. Booking together early can reduce costs.";
}

let aiInsight = `
For a budget of ₹${body.budget},
travelling from ${body.source} to ${body.destination},

${bestRoute.transport} is currently the most suitable option.

Expected success probability is ${bestRoute.score}%.

Risk level is ${bestRoute.risk}.

A backup route is recommended in case of ticket unavailability.
`;

return NextResponse.json({
  success: true,
  message: "Travel request analyzed successfully",

  routes,

  recommendation: {
    route: `${body.source} → ${body.destination}`,

    bestTransport: bestRoute.transport,

    score: bestRoute.score,

    risk: bestRoute.risk,

    recommendation,

    aiInsight,

    backupRoute:
      `${body.source} → Nearby Hub → ${body.destination}`,

    emergencyAdvice:
      "Carry ID proof, power bank, emergency cash and backup tickets.",
  },
});
}
