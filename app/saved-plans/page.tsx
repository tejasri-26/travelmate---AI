"use client";

import { useEffect, useState } from "react";
import { useUser, useClerk } from "@clerk/nextjs";
import jsPDF from "jspdf";

export default function SavedPlansPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const { isSignedIn, isLoaded } = useUser();
  const { redirectToSignIn } = useClerk();

  // Fetch plans once
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await fetch("/api/get-plans");
        const result = await response.json();

        if (result.success) {
          setPlans(result.plans);
        }
      } catch (error) {
        console.error("Failed to fetch plans:", error);
      }
    };

    if (isSignedIn) {
      fetchPlans();
    }
  }, [isSignedIn]);

  // Redirect only after Clerk finishes loading
  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      redirectToSignIn();
    }
  }, [isLoaded, isSignedIn, redirectToSignIn]);

  // Wait for Clerk
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // Export PDF
  const exportPDF = (plan: any) => {
    const pdf = new jsPDF();

    pdf.setFontSize(20);
    pdf.text("TravelMate AI Travel Report", 20, 20);

    pdf.setFontSize(12);
    pdf.text(`Route: ${plan.source} to ${plan.destination}`, 20, 40);
    pdf.text(`Travel Route: ${plan.source} to ${plan.destination}`,20,55);
    pdf.text(`Score: ${plan.score}%`, 20, 70);
    pdf.text(`Cost: Rs.${plan.cost}`, 20, 85);
    pdf.text(`Risk: ${plan.risk}`, 20, 100);
    pdf.text(`Recommendation: ${plan.recommendation}`, 20, 115);

    pdf.text(
      `Generated: ${new Date().toLocaleString()}`,
      20,
      130
    );

    pdf.save(
      `TravelMate_${plan.source}_${plan.destination}.pdf`
    );
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8">
        Saved Travel Plans
      </h1>

      {plans.length === 0 ? (
        <p>No saved plans found.</p>
      ) : (
        <div className="space-y-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl"
            >
              <h2 className="text-2xl font-semibold mb-3">
                {plan.source} → {plan.destination}
              </h2>

              <p>
                <strong>Route:</strong> {plan.route}
              </p>

              <p>
                <strong>Score:</strong> {plan.score}%
              </p>

              <p>
                <strong>Cost:</strong> ₹{plan.cost}
              </p>

              <p>
                <strong>Risk:</strong> {plan.risk}
              </p>

              <p className="mb-4">
                <strong>Recommendation:</strong>{" "}
                {plan.recommendation}
              </p>

              <button
                onClick={() => exportPDF(plan)}
                className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Export PDF
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}