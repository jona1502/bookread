import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal-page";
import { getDictionary, hasLocale } from "../dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/impressum">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);
  return { title: c.legal.impressum.title };
}

export default async function ImpressumPage({
  params,
}: PageProps<"/[lang]/impressum">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);

  return <LegalPage c={c} lang={lang} section={c.legal.impressum} />;
}
