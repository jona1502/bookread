import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal-page";
import { getDictionary, hasLocale } from "../dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/agb">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);
  return { title: c.legal.agb.title };
}

export default async function AgbPage({ params }: PageProps<"/[lang]/agb">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);

  return <LegalPage c={c} lang={lang} section={c.legal.agb} />;
}
