"use client";

import { useState } from "react";

export default function AIChat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = async () => {
  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question,
      }),
    });

    const data = await response.json();

    setAnswer(data.answer);
  } catch (error) {
    console.error(error);

    setAnswer(
      "Failed to contact Gemini AI. Please try again."
    );
  }
};

  return (
    <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h2 className="text-2xl font-bold mb-4">
        🤖 TravelMate AI Assistant
      </h2>

      <input
        type="text"
        placeholder="Ask anything..."
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
        className="w-full p-3 rounded-lg bg-slate-800"
      />

      <button
        onClick={askAI}
        className="mt-4 bg-blue-600 px-4 py-2 rounded-lg"
      >
        Ask AI
      </button>

      {answer && (
        <div className="mt-4 p-4 bg-slate-800 rounded-lg">
          {answer}
        </div>
      )}
    </div>
  );
}