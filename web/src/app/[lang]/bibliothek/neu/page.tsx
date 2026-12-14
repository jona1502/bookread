import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddBookFlow } from "@/components/library/add-book-flow";
import { LibraryShell } from "@/components/library/library-shell";
import { libraryText } from "@/content/library";
import { requireUser } from "@/lib/server/session";
import { localePath } from "@/lib/site-config";
import { hasLocale } from "../../dictionaries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/bibliothek/neu">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: libraryText[lang].neu.title, robots: { index: false } };
}

export default async function NewBookPage({
  params,
}: PageProps<"/[lang]/bibliothek/neu">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  await requireUser(lang);
  const t = libraryText[lang];
  return (
    <LibraryShell
      lang={lang}
      title={t.neu.title}
      actions={
        <Link
          href={localePath(lang, "/bibliothek")}
          className="text-sm font-medium text-forest underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          {t.back}
        </Link>
      }
    >
      <p className="mb-6 text-muted">{t.neu.intro}</p>
      <AddBookFlow lang={lang} t={t} />
    </LibraryShell>
  );
}
