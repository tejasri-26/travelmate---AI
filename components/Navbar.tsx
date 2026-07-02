"use client";
import ThemeToggle from "./ThemeToggle";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";

export default function Navbar() {
  const { isSignedIn } = useUser();

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h2 className="text-2xl font-extrabold text-cyan-400">
  ✈ TravelMate AI
</h2>

        <div className="flex gap-6">
          <a href="/">Home</a>
          <a href="/planner">Planner</a>
          <a href="/emergency">Emergency Dashboard</a>
          <a href="/saved-plans">Saved Plans</a>
          <a href="/admin">Analytics</a>
          <a href="/offline-pack">Offline Pack</a>
          <a href="/about">About</a>
        </div>

        <div className="flex gap-4 items-center">

  <ThemeToggle />

  {!isSignedIn ? (
    <>
      <SignInButton mode="modal">
        <button className="bg-blue-600 px-4 py-2 rounded-lg">
          Sign In
        </button>
      </SignInButton>

      <SignUpButton mode="modal">
        <button className="bg-green-600 px-4 py-2 rounded-lg">
          Sign Up
        </button>
      </SignUpButton>
    </>
  ) : (
    <UserButton />
  )}

</div>

      
      </div>
    </nav>
  );
}