import { VerifyEmailForm } from "@/components/account-forms";
import { getDictionary, hasLocale } from "@/app/[lang]/dictionaries";
import { defaultLocale } from "@/lib/site-config";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ token?: string; lang?: string }> };

export default async function VerifyEmailLink({ searchParams }: Props) {
  const { token = "", lang: rawLang } = await searchParams;
  const lang = rawLang && hasLocale(rawLang) ? rawLang : defaultLocale;
  const a = (await getDictionary(lang)).account;
  const deepLink = `bookstate://auth/verify-email?token=${encodeURIComponent(token)}`;

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-4xl font-semibold">{a.verify.title}</h1>
      <p className="text-muted">
        {token ? a.verify.intro : a.verify.missingToken}
      </p>
      {token && (
        <VerifyEmailForm a={a} lang={lang} token={token} deepLink={deepLink} />
      )}
    </main>
  );
}
