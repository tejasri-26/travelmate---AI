import Navbar from "../components/Navbar";
import TravelForm from "../components/TravelForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-24">
        <h1 className="text-5xl font-bold mb-6">
          TravelMate AI
        </h1>

        <p className="text-xl text-slate-300 max-w-3xl">
          Multi-Transport Emergency Travel Copilot that helps
          travelers compare trains, Tatkal options, buses,
          flights, and mixed routes to find the smartest travel
          strategy.
        </p>

        <div className="mt-10">
          <button className="bg-blue-600 px-6 py-3 rounded-lg">
            Start Planning
          </button>
        </div>

        <div className="mt-12">
          <TravelForm />
        </div>
      </section>
    </main>
  );
}