import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { AccountShell } from "@/components/account-shell";
import { Notice, SignInForm } from "@/components/account-forms";
import { getCurrentUser, safeNext } from "@/lib/server/session";
import { getDictionary, hasLocale } from "../../dictionaries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/anmelden">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);
  return { title: c.account.signIn.title, robots: { index: false } };
}

export default async function Page({
  params,
  searchParams,
}: PageProps<"/[lang]/anmelden">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);
  const { next, notice } = await searchParams;
  const target = safeNext(Array.isArray(next) ? next[0] : next, `/${lang}/bibliothek`);

  if (await getCurrentUser()) redirect(target);

  return (
    <AccountShell c={c} lang={lang} title={c.account.signIn.title} intro={c.account.signIn.intro}>
      {notice === "signed-out-all" && (
        <div className="mb-6">
          <Notice body={c.account.signIn.signedOutAll} />
        </div>
      )}
      <SignInForm a={c.account} lang={lang} next={target === `/${lang}/bibliothek` ? undefined : target} />
    </AccountShell>
  );
}
