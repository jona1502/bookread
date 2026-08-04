/*
 * Die Palette teilt sich die App mit der Website: web/src/app/globals.css führt
 * dieselben Töne unter Tailwind-Namen. Wer hier etwas ändert, ändert es dort mit.
 *
 * Textfarben sind gegen ihren üblichen Hintergrund auf WCAG AA geprüft:
 * inkSoft auf background 8.9:1, muted auf background 4.7:1, primary auf
 * primarySoft 5.2:1, amberInk auf amberSoft 5.9:1. amberInk gibt es deshalb
 * zusätzlich zu amber — amber selbst erreicht als Textfarbe nur 4.1:1.
 */
export const colors = {
  background: '#F7F4ED', surface: '#FFFFFF', surfaceMuted: '#F1EEE6',
  ink: '#17211B', inkSoft: '#3C463F', muted: '#667068',
  primary: '#246B4A', primaryPressed: '#1B5238', primarySoft: '#DCECE2',
  border: '#DDE2DC', borderStrong: '#C7D0C6',
  danger: '#B42318', dangerSoft: '#FEE4E2',
  amber: '#9A6700', amberInk: '#7A5200', amberSoft: '#F7EBD2',
  white: '#FFFFFF', black: '#000000',
  /* Der dunkle Grünton der Website, hier für Kameramaske und Schatten. */
  deep: '#102019', overlay: 'rgba(16,32,25,0.62)', scrim: 'rgba(16,32,25,0.28)',
};

/** Ein eigener Ton je Lesestatus — der Status soll ohne Lesen erkennbar sein. */
export const statusTone: Record<string, { background: string; text: string }> = {
  reading: { background: colors.primary, text: colors.white },
  read: { background: colors.primarySoft, text: colors.primary },
  unread: { background: colors.surfaceMuted, text: colors.inkSoft },
  paused: { background: colors.amberSoft, text: colors.amberInk },
};

/*
 * Buchrücken für Bücher ohne Cover, dieselben sechs Töne wie im Website-Mockup.
 * Der Ton kommt aus dem Titel: so sieht die Bibliothek bei jedem Start gleich
 * aus, statt dass jedes coverlose Buch dieselbe Farbe trägt.
 */
const spineTones = [
  ['#3D5A45', '#223529'], ['#9A6700', '#5E3F0B'], ['#7C5A4A', '#43302A'],
  ['#2F4858', '#1B2C36'], ['#6B4A63', '#3A2836'], ['#8A4A3C', '#4E2820'],
] as const;

export function spineToneFor(seed: string) {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) hash = (hash * 31 + seed.charCodeAt(index)) % 100_000;
  return spineTones[hash % spineTones.length];
}
