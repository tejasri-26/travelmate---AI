export default function Navbar() {
  return (
    <nav className="border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h2 className="text-xl font-bold">
          TravelMate AI
        </h2>

        <div className="flex gap-6">
          <button>Home</button>
          <button>Planner</button>
          <button>Emergency</button>
        </div>
      </div>
    </nav>
  );
}