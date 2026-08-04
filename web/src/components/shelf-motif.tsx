/**
 * Angedeutete Buchrücken auf einem Regalbrett, als unterer Abschluss der
 * dunklen Sektionen. Rein dekorativ und bewusst schwach gezeichnet — das
 * Motiv soll den Namen aufgreifen, nicht um Aufmerksamkeit kämpfen.
 */

/** Breite, Höhe und Deckkraft je Rücken — von Hand gesetzt statt zufällig. */
const spines = [
  [10, 62, 0.16],
  [6, 78, 0.1],
  [14, 54, 0.2],
  [8, 88, 0.13],
  [11, 68, 0.09],
  [7, 46, 0.18],
  [16, 82, 0.11],
  [9, 58, 0.15],
  [12, 94, 0.08],
  [6, 70, 0.19],
  [13, 50, 0.12],
  [8, 76, 0.16],
  [10, 64, 0.09],
  [15, 86, 0.14],
  [7, 56, 0.11],
  [11, 72, 0.17],
  [9, 44, 0.1],
  [14, 80, 0.13],
  [6, 60, 0.18],
  [12, 90, 0.09],
  [8, 52, 0.15],
  [10, 74, 0.12],
  [13, 66, 0.1],
  [7, 84, 0.16],
] as const;

export function ShelfMotif() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 select-none"
    >
      <div className="flex items-end justify-center gap-[5px] overflow-hidden px-6">
        {spines.map(([width, height, opacity], index) => (
          <span
            key={index}
            style={{
              width: `${width}px`,
              height: `${height}px`,
              opacity,
            }}
            className="shrink-0 rounded-t-[2px] bg-paper"
          />
        ))}
      </div>
      <div className="h-px w-full bg-paper/20" />
    </div>
  );
}
