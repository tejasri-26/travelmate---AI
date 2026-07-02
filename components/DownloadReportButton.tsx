"use client";

import jsPDF from "jspdf";

interface Props {
  source: string;
  destination: string;
  transport: string;
  cost: number;
  score: number;
  risk: string;
  recommendation: string;
}

export default function DownloadReportButton({
  source,
  destination,
  transport,
  cost,
  score,
  risk,
  recommendation,
}: Props) {

  const download = () => {

    const pdf = new jsPDF();

    pdf.setFontSize(22);
    pdf.text("TravelMate AI",20,20);

    pdf.setFontSize(14);

    pdf.text(`Journey: ${source} → ${destination}`,20,40);

    pdf.text(`Transport: ${transport}`,20,55);

    pdf.text(`Estimated Cost: ₹${cost}`,20,70);

    pdf.text(`AI Confidence: ${score}%`,20,85);

    pdf.text(`Risk Level: ${risk}`,20,100);

    pdf.text("AI Recommendation:",20,120);

    pdf.text(recommendation,20,135,{
      maxWidth:170,
    });

    pdf.save("TravelMate-AI-Report.pdf");
  };

  return (

    <button
      onClick={download}
      className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-bold"
    >

      📄 Download AI Report

    </button>

  );

}