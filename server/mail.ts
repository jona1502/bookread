type MailKind = 'verify' | 'reset';

export async function sendAuthMail(to: string, token: string, kind: MailKind): Promise<void> {
  const baseUrl = (process.env.PUBLIC_APP_URL || '').replace(/\/$/, '');
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM || 'Bookstate <no-reply@bookstate.muhrindustries.com>';
  if (!baseUrl) throw new Error('PUBLIC_APP_URL is required for authentication emails');
  const path = kind === 'verify' ? '/auth/verify-email' : '/auth/reset-password';
  const url = `${baseUrl}${path}?token=${encodeURIComponent(token)}`;
  if (!apiKey) {
    if (process.env.NODE_ENV === 'production') throw new Error('RESEND_API_KEY is required in production');
    console.info(`[development mail] ${kind}: ${url}`);
    return;
  }
  const subject = kind === 'verify' ? 'E-Mail-Adresse für Bookstate bestätigen' : 'Bookstate-Passwort zurücksetzen';
  const action = kind === 'verify' ? 'E-Mail-Adresse bestätigen' : 'Passwort zurücksetzen';
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST', signal: AbortSignal.timeout(8000),
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject, text: `${action}: ${url}\n\nDer Link ist nur begrenzte Zeit gültig.`, html: `<p>${action}:</p><p><a href="${url}">${action}</a></p><p>Der Link ist nur begrenzte Zeit gültig.</p>` }),
  });
  if (!response.ok) throw new Error(`Resend rejected email with status ${response.status}`);
}
