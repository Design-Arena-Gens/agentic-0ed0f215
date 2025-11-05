"use client";
import { useEffect, useState } from "react";

export default function ChapterClient({ slug }: { slug: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    localStorage.setItem("last_read_slug", slug);
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed left-0 right-0 top-[57px] h-1 bg-transparent z-20">
      <div className="h-full bg-brand" style={{ width: `${progress}%` }} />
    </div>
  );
}
