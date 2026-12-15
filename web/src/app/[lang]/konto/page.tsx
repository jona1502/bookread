import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccountShell } from "@/components/account-shell";
import {
  DeleteAccountForm,
  PasswordForm,
  ProfileForm,
  SessionsForm,
} from "@/components/konto/konto-forms";
import { linkClass } from "@/components/account-forms";
import { kontoText } from "@/content/konto";
import { requireUser } from "@/lib/server/session";
import { getDictionary, hasLocale } from "../dictionaries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/konto">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: kontoText[lang].metaTitle, robots: { index: false } };
}

function Section({
  id,
  title,
  danger,
  children,
}: {
  id: string;
  title: string;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-24 rounded-2xl border p-5 ${danger ? "border-danger/40" : "border-line"}`}
    >
      <h2
        id={`${id}-title`}
        className={`font-display text-xl font-semibold ${danger ? "text-danger" : ""}`}
      >
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export default async function AccountPage({
  params,
}: PageProps<"/[lang]/konto">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const user = await requireUser(lang);
  const c = await getDictionary(lang);
  const t = kontoText[lang];

  return (
    <AccountShell
      c={c}
      lang={lang}
      title={t.metaTitle}
      intro={`${t.signedInAs} ${user.email}`}
    >
      <div className="space-y-6">
        <Section id="profil" title={t.profile.title}>
          <ProfileForm t={t} lang={lang} name={user.name} email={user.email} />
        </Section>
        <Section id="passwort" title={t.password.title}>
          <PasswordForm t={t} lang={lang} />
        </Section>
        <Section id="export" title={t.exportData.title}>
          <p className="text-sm text-muted">{t.exportData.body}</p>
          <ul className="flex flex-wrap gap-4 text-sm">
            {(["json", "csv"] as const).map((format) => (
              <li key={format}>
                {/* Datei-Download: bewusst ein normaler Link, kein next/link. */}
                <a
                  href={`/api/export?format=${format}&lang=${lang}`}
                  download
                  className={linkClass}
                >
                  {t.exportData[format]}
                </a>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="sitzungen" title={t.sessions.title}>
          <p className="text-sm text-muted">{t.sessions.body}</p>
          <SessionsForm t={t} lang={lang} />
        </Section>
        <Section id="loeschen" title={t.danger.title} danger>
          <p className="text-sm">{t.danger.body}</p>
          <p className="text-sm text-muted">{t.danger.guestNote}</p>
          <DeleteAccountForm t={t} lang={lang} />
        </Section>
      </div>
    </AccountShell>
  );
}
