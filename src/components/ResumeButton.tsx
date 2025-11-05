"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ResumeButton() {
  const [slug, setSlug] = useState<string | null>(null);
  useEffect(() => {
    setSlug(localStorage.getItem("last_read_slug"));
  }, []);
  if (!slug) return null;
  return (
    <Link href={`/chapter/${slug}`} className="rounded border border-gray-300 dark:border-gray-700 px-6 py-3 font-medium hover:bg-gray-50 dark:hover:bg-gray-800">Continue</Link>
  );
}
