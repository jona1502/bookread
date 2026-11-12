type Props = { searchParams: Promise<{ token?: string }> };
export default async function VerifyEmailLink({ searchParams }: Props) {
  const { token = '' } = await searchParams;
  const deepLink = `bookstate://auth/verify-email?token=${encodeURIComponent(token)}`;
  return <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 px-6 text-center"><h1 className="font-display text-4xl font-semibold">E-Mail-Adresse bestätigen</h1><p className="text-muted">Öffne Bookstate, um deine E-Mail-Adresse zu bestätigen.</p><a className="rounded-full bg-forest px-6 py-3 font-semibold text-white" href={deepLink}>In Bookstate öffnen</a></main>;
}
