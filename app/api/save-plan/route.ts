import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log("BODY:", body);

    const { data, error } = await supabase
  .from("TravelPlan")
  .insert([
    {
      id: crypto.randomUUID(),

      source: body.source,
      destination: body.destination,
      route: body.route,
      score: body.score,
      cost: body.cost,
      risk: body.risk,
      recommendation: body.recommendation,
    },
  ]);

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("SAVE PLAN ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 }
    );
  }
}