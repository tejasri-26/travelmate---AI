import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { question } = await request.json();

    const genAI = new GoogleGenerativeAI(
      process.env.GEMINI_API_KEY!
    );

    const model =
      genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

   const prompt = `
You are TravelMate AI.

You are an intelligent emergency travel copilot.

Always answer in this format when possible:

🚆 Recommended Transport
💰 Estimated Cost
⏱ Estimated Time
⚠ Risk Level
🔄 Backup Option
🤖 AI Recommendation

Help users with:
- Trains
- Flights
- Buses
- Tatkal planning
- Route comparison
- Budget travel
- Emergency travel
- Travel risk analysis

Keep answers concise, practical, and travel-focused.

User Question:
${question}
`;

    const result =
      await model.generateContent(prompt);

    const answer =
      result.response.text();

    return NextResponse.json({
      answer,
    });
  } catch (error: any) {
  console.error("GEMINI ERROR:", error);

  return NextResponse.json(
    {
      answer: `ERROR: ${error?.message}`,
    },
    { status: 500 }
  );
}
}