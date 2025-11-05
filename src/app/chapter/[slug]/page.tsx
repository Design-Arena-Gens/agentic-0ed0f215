import { notFound } from "next/navigation";
import { chapters, getChapterBySlug, orderedSlugs } from "@/data/book";
import ChapterNav from "@/components/ChapterNav";
import ChapterClient from "@/components/ChapterClient";

export async function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const chapter = getChapterBySlug(params.slug);
  if (!chapter) return {};
  return {
    title: chapter.title,
    description: chapter.description,
  };
}

export default function ChapterPage({ params }: { params: { slug: string } }) {
  const chapter = getChapterBySlug(params.slug);
  if (!chapter) notFound();

  const idx = orderedSlugs.indexOf(chapter.slug);
  const prev = idx > 0 ? chapters[idx - 1] : undefined;
  const next = idx < chapters.length - 1 ? chapters[idx + 1] : undefined;

  return (
    <article>
      <ChapterClient slug={chapter.slug} />
      <header>
        <div className="text-sm text-gray-500">Chapter {idx + 1}</div>
        <h1 className="text-3xl font-semibold tracking-tight mt-1">{chapter.title}</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">{chapter.description}</p>
      </header>

      <div className="prose prose-slate dark:prose-invert max-w-none">
        {chapter.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {s.bullets && (
              <ul>
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section>
          <h3>Key Takeaways</h3>
          <ul>
            {chapter.takeaways.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      </div>

      <ChapterNav
        prev={prev ? { slug: prev.slug, title: prev.title } : undefined}
        next={next ? { slug: next.slug, title: next.title } : undefined}
      />
    </article>
  );
}
