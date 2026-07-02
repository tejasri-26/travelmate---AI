"use client";

import { useEffect, useState } from "react";
import { useUser, useClerk } from "@clerk/nextjs";
import jsPDF from "jspdf";
import { supabase } from "../../lib/supabase";
import TravelHistoryTimeline
from "@/components/TravelHistoryTimeline";

export default function SavedPlansPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const { isSignedIn, isLoaded, user } = useUser();
  const { redirectToSignIn } = useClerk();

  // Fetch plans once
  useEffect(() => {
  const fetchPlans = async () => {
    try {
      const { data, error } = await supabase
        .from("TravelPlan")
        .select("*")
        .eq("user_id", user?.id)
        .order("createdAt", {
          ascending: false,
        });

      if (error) {
        console.error(error);
        return;
      }

      setPlans(data || []);
    } catch (error) {
      console.error("Failed to fetch plans:", error);
    }
  };

  if (isSignedIn && user) {
    fetchPlans();
  }
}, [isSignedIn, user]);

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
      {plans.length > 0 && (
  <TravelHistoryTimeline plans={plans} />
)}

      {plans.length === 0 ? (

  <div className="text-center py-20 bg-slate-900 border border-slate-700 rounded-xl">

    <div className="text-6xl mb-4">
      📂
    </div>

    <h2 className="text-3xl font-bold text-cyan-400">
      No Saved Trips Yet
    </h2>

    <p className="text-gray-400 mt-4 text-lg">
      Your AI-generated travel plans will appear here.
    </p>

    <p className="text-gray-500 mt-2">
      Plan your first journey and save it to build your travel history.
    </p>

    <a
      href="/"
      className="inline-block mt-8 bg-cyan-600 hover:bg-cyan-700 transition-all duration-300 px-6 py-3 rounded-lg font-bold"
    >
      ✈ Plan Your First Trip
    </a>

  </div>

) : (
        <div className="space-y-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-700 p-6 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-1"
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