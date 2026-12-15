# App-Store-Screenshots

## Größen

- iPhone 6.9" (Pflicht-Set): **1320 x 2868 px**, PNG, **ohne Alpha-Kanal** (RGB).
- Rohaufnahmen (`raw/<lang>/`): ebenfalls 1320 x 2868 px, `lang` = `de` | `en`.
- Ausgabe (`ios/<locale>/`): `de-DE` und `en-US`.

Dateien je Sprache: `01-library`, `02-scan`, `03-book-detail`, `04-library-filter`, `05-welcome` (`.png`).

## Neu erzeugen

1. Rohscreenshots aufnehmen und nach `store/screenshots/raw/<lang>/<NN>-<name>.png` legen.
2. Komponieren:

   ```sh
   node scripts/screenshots/compose.mjs [rawDir] [outDir]
   ```

   Defaults: `store/screenshots/raw` und `store/screenshots/ios`. Voraussetzung: `/usr/bin/google-chrome-stable` (oder `CHROME_BIN` setzen); `pngjs` kommt aus `node_modules`. Fehlende Rohdateien werden mit Warnung übersprungen.
3. Prüfen: `file store/screenshots/ios/*/*.png` muss `1320 x 2868, 8-bit/color RGB` zeigen (kein RGBA).

Texte, Farben und Geometrie stehen oben in `scripts/screenshots/compose.mjs`.

## Upload in App Store Connect

- App-Version, Bereich "Bildschirmfotos", Lokalisierung wählen (Deutsch bzw. Englisch (USA)).
- Im Set **6.9"-Display** die Dateien aus `ios/de-DE/` bzw. `ios/en-US/` hochladen, Reihenfolge nach Dateinummer.
- Pro Lokalisierung und Gerätegröße sind 1 bis 10 Screenshots möglich.
- Das 6.5"-Set und kleinere iPhone-Größen werden automatisch aus dem 6.9"-Set skaliert; eigene Uploads sind nicht nötig.
