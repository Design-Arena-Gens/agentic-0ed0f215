import Link from "next/link";

export default function ChapterNav({ prev, next }: { prev?: { slug: string; title: string }; next?: { slug: string; title: string } }) {
  return (
    <div className="mt-10 flex items-center justify-between gap-4">
      <div>
        {prev && (
          <Link href={`/chapter/${prev.slug}`} className="link">? {prev.title}</Link>
        )}
      </div>
      <div>
        {next && (
          <Link href={`/chapter/${next.slug}`} className="link">{next.title} ?</Link>
        )}
      </div>
    </div>
  );
}
