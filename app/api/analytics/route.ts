import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("TravelPlan")
      .select("*");

    if (error) throw error;

    const totalPlans = data.length;

    const avgScore =
      totalPlans > 0
        ? Math.round(
            data.reduce((sum, plan) => sum + plan.score, 0) /
              totalPlans
          )
        : 0;

    const highRiskTrips = data.filter(
      (plan) => plan.risk === "High"
    ).length;

    const avgCost =
      totalPlans > 0
        ? Math.round(
            data.reduce((sum, plan) => sum + plan.cost, 0) /
              totalPlans
          )
        : 0;

    return NextResponse.json({
      totalPlans,
      avgScore,
      highRiskTrips,
      avgCost,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}