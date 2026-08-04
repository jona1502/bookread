import QRCode from "qrcode";

type QrCodeProps = {
  /** Inhalt des Codes, z. B. eine `exp://`-Adresse. */
  value: string;
  /** Beschreibung für Screenreader — der Code selbst ist für sie wertlos. */
  label: string;
  className?: string;
};

/**
 * Rendert den QR-Code als Inline-SVG auf dem Server. Dadurch braucht die
 * Seite kein Client-JavaScript und der Code ist sofort im HTML enthalten.
 */
export async function QrCode({ value, label, className }: QrCodeProps) {
  const svg = await QRCode.toString(value, {
    type: "svg",
    errorCorrectionLevel: "M",
    // Ruhezone: ohne Rand tun sich manche Kamera-Apps beim Erkennen schwer.
    margin: 2,
    color: { dark: "#17211B", light: "#0000" },
  });

  return (
    <div
      role="img"
      aria-label={label}
      className={className}
      // Der String stammt aus der QR-Bibliothek, nicht aus Nutzereingaben.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
