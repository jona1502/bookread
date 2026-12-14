import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { AccountShell } from "@/components/account-shell";
import { SignUpForm } from "@/components/account-forms";
import { getCurrentUser, safeNext } from "@/lib/server/session";
import { getDictionary, hasLocale } from "../../dictionaries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/registrieren">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);
  return { title: c.account.signUp.title, robots: { index: false } };
}

export default async function Page({
  params,
  searchParams,
}: PageProps<"/[lang]/registrieren">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);
  const { next } = await searchParams;
  const target = safeNext(Array.isArray(next) ? next[0] : next, `/${lang}/bibliothek`);

  if (await getCurrentUser()) redirect(target);

  return (
    <AccountShell c={c} lang={lang} title={c.account.signUp.title} intro={c.account.signUp.intro}>
      <SignUpForm a={c.account} lang={lang} />
    </AccountShell>
  );
}
