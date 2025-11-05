import Link from "next/link";
import { chapters } from "@/data/book";
import ResumeButton from "@/components/ResumeButton";

export default function HomePage() {
  const intro = chapters[0];
  const popular = chapters.slice(1, 5);

  return (
    <div className="space-y-10">
      <section className="text-center py-8 sm:py-12">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
          Build Discipline. Guard Focus. Win Repeatedly.
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          A concise, practical handbook on discipline, focus, rules and the pillars of success.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/chapter/introduction" className="rounded bg-brand text-white px-6 py-3 font-medium hover:bg-brand-dark">Start Reading</Link>
          <ResumeButton />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Table of Contents</h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {chapters.map((c, idx) => (
            <li key={c.slug} className="border border-gray-200 dark:border-gray-800 rounded p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <Link className="block" href={`/chapter/${c.slug}`}>
                <div className="text-sm text-gray-500 mb-1">Chapter {idx + 1}</div>
                <div className="font-medium">{c.title}</div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{c.description}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Highlights</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {popular.map((c) => (
            <Link key={c.slug} href={`/chapter/${c.slug}`} className="block rounded border border-gray-200 dark:border-gray-800 p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <div className="font-medium">{c.title}</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
