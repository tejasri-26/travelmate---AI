"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {

  const { theme, setTheme } =
    useTheme();

  return (

    <button
      onClick={() =>
        setTheme(
          theme === "dark"
            ? "light"
            : "dark"
        )
      }
      className="bg-slate-800 px-4 py-2 rounded-lg"
    >

      {theme === "dark"
        ? "☀ Light"
        : "🌙 Dark"}

    </button>

  );

}