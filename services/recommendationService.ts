import { TravelRequest } from "../types/TravelRequest";

export function generateRecommendation(request: TravelRequest) {
  let route = "";
  let score = 0;
  let risk = "";
  let recommendation = "";

  // Emergency cases
  if (request.urgency === "Emergency") {
    route = "Flight";
    score = 95;
    risk = "Low";
    recommendation =
      "Emergency travel detected. Flight is strongly recommended for fastest travel.";
  }

  // Budget based decisions
  else if (request.budget < 500) {
    route = "Bus";
    score = 60;
    risk = "Medium";
    recommendation =
      "Low budget detected. Bus is the most economical option.";
  }

  else if (request.budget < 2000) {
    route = "Train";
    score = 80;
    risk = "Low";
    recommendation =
      "Train is recommended because it balances comfort and cost.";
  }

  else if (request.budget >= 5000) {
    route = "Flight";
    score = 90;
    risk = "Low";
    recommendation =
      "Your budget supports flight travel for faster arrival.";
  }

  else {
    route = "Mixed Route";
    score = 75;
    risk = "Medium";
    recommendation =
  "Emergency travel detected. Flight is strongly recommended for fastest travel.";
  }

  return {
  route,
  score,
  risk,
  recommendation,
  backupRoute:
    route === "Flight"
      ? "Train + Bus"
      : "Nearby Station + Train",

  emergencyAdvice:
    request.urgency === "Emergency"
      ? "Keep multiple payment methods ready and check nearby stations for additional travel options."
      : "",
};
}