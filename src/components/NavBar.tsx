"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NavBar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initialDark = saved ? saved === "dark" : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(initialDark);
    document.documentElement.classList.toggle("dark", initialDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className="border-b border-gray-200 dark:border-gray-800 sticky top-0 z-30 bg-white/70 dark:bg-gray-900/70 backdrop-blur">
      <div className="container-page flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded bg-brand text-white grid place-items-center font-bold">S</div>
          <div>
            <div className="font-semibold tracking-tight">Self-Discipline Handbook</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Pillars, Rules, Focus</div>
          </div>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/" className="link">Home</Link>
          <Link href="/chapter/introduction" className="link">Start</Link>
          <button onClick={toggle} className="rounded px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
            {dark ? "Light" : "Dark"} Mode
          </button>
        </nav>
      </div>
    </header>
  );
}
