# Mazat · Studio für Spinown

Fertiger Browser-Bau des Charaktereditors **Mazat** und die Bibliothek, die er zum Laden braucht. Kein Quellcode, keine Änderung am Programm – nur das Ergebnis des offiziellen Baus, damit Spinown es ohne Bauschritt ausliefern kann.

## Herkunft

| Was | Wert |
|---|---|
| Projekt | [maravillalabs/mazat](https://github.com/maravillalabs/mazat) |
| Stand | `9b1d42a93d1ac96f98878bb40704cdbf3b2e0862` (v1.4.1) |
| Lizenz | MIT, Copyright © 2026 Maravilla Labs LLC – siehe [LICENSE](LICENSE) |
| Figuren | Laut Projekt dürfen damit erstellte Figuren kommerziell genutzt werden, ohne Gebühr und ohne Namensnennung |

## Wie dieser Bau entstand

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/maravillalabs/mazat.git
cd mazat && git sparse-checkout set --no-cone '/*' '!/public/library'
npm ci
node site/prepare.mjs          # erzeugt site/generated/* (Hinweise, Bilder)
npx vite build site --config site/vite.config.mjs
# Ergebnis: site/dist/studio/  -> hier als studio/ abgelegt
```

Danach wurde nur der Teil der Bibliothek übernommen, den der Editor beim Öffnen einer Vorlage und beim Wechsel zwischen Chibi, Anime und PS2 tatsächlich anfragt (siehe `library-files.txt`, 88 Dateien, rund 36 MB von 1,84 GB). Alles andere bleibt weg.

## Inhalt

| Pfad | Zweck |
|---|---|
| `studio/index.html` | Einstieg des Editors. Erwartet die Bibliothek unter `./library/` |
| `studio/assets/` | Der gebaute Programmcode und die Schriften |
| `studio/library/` | Vorlagen, Rigs, Körper, Haare und Kleidungsstücke, die der Editor lädt |
| `library-files.txt` | Jede übernommene Bibliotheksdatei mit Größe, damit der Ausschnitt nachvollziehbar bleibt |

## Grenzen

- Es ist **kein vollständiger Bestand**: Figuren aus dem großen Bestand, die eine hier fehlende Datei brauchen, laden nicht. Die zwölf Vorlagen und die drei Stile laufen.
- Der VRM-Export schreibt eine Datei im Browser; nichts wird hochgeladen.
- Die Park-Szene aus der Projekt-Demo („Canopy Walk“) ist **nicht** enthalten – ihre Bestandteile stehen unter eigenen Lizenzen.
- Bei einem neuen Stand von Mazat muss dieser Bau neu erzeugt und der Bibliotheksausschnitt neu bestimmt werden.
