import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  let score = 100;
  let risk = "Low";

  // Budget Analysis
  if (body.budget < 500) {
    score -= 30;
  } else if (body.budget < 1000) {
    score -= 15;
  }

  // Passenger Analysis
  if (body.passengers > 4) {
    score -= 20;
  } else if (body.passengers > 2) {
    score -= 10;
  }

  // Transport Analysis
  if (body.transport === "Flight") {
    score -= 10;
  }

  if (body.transport === "Mixed Route") {
    score -= 5;
  }

  // Urgency Analysis
  if (body.urgency === "Urgent") {
    score -= 10;
  }

  if (body.urgency === "Emergency") {
    score -= 20;
  }

  // Risk Calculation
  if (score >= 80) {
    risk = "Low";
  } else if (score >= 60) {
    risk = "Medium";
  } else {
    risk = "High";
  }

  let recommendation = "";

  if (risk === "Low") {
    recommendation =
      "Travel conditions are favorable. Proceed with the recommended route.";
  } else if (risk === "Medium") {
    recommendation =
      "Keep backup travel options ready and monitor availability.";
  } else {
    recommendation =
      "High-risk journey. Prepare alternative transport and emergency plans.";
  }

  return NextResponse.json({
    success: true,
    message: "Travel request analyzed successfully",

    recommendation: {
      route: `${body.source} → ${body.destination}`,

      score,

      risk,

      recommendation,

      backupRoute:
        `${body.source} → Nearby Hub → ${body.destination}`,

      emergencyAdvice:
        "Carry ID proof, power bank, emergency cash and backup tickets.",
    },
  });
}