import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccountShell } from "@/components/account-shell";
import { requireUser } from "@/lib/server/session";
import { getDictionary, hasLocale } from "../dictionaries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/bibliothek">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);
  return { title: c.account.placeholder.library.title, robots: { index: false } };
}

export default async function LibraryPage({
  params,
}: PageProps<"/[lang]/bibliothek">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const user = await requireUser(lang);
  const c = await getDictionary(lang);
  const p = c.account.placeholder;

  return (
    <AccountShell c={c} lang={lang} title={p.library.title}>
      <p>
        {p.hello}, {user.name}.
      </p>
      <p className="mt-2 text-muted">{p.library.soon}</p>
    </AccountShell>
  );
}
