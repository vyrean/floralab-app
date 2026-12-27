# FloraLab

Offline-Web-App für Pflanzenpflege und Nährlösungen, Oberfläche auf Deutsch (Standard) und Englisch. Die ganze App steckt in `index.html` (Vanilla JS, localStorage). Aktueller Stand: Version 0.9.1, Schema 11. Antworte auf Deutsch.

## Immer beachten

- Eine HTML-Datei, keine externen Abhängigkeiten. Daneben liegen nur `sw.js`, `manifest.webmanifest` und `icons/` für die Installation als App. Stil und Aufbau beibehalten, Deutsch mit Dezimalkomma, Englisch mit Dezimalpunkt.
- Neue Oberflächentexte auf Deutsch in `tr(...)` bzw. tr`…` schreiben (im festen HTML `data-tr` / `data-tr-label`) und die Übersetzung in `EN` eintragen. Fehlt sie, erscheint der deutsche Text. Eigene Eingaben, alte Einträge und Beispieldaten werden nicht übersetzt.
- Allgemeine Zielprofile stehen fest in `GENERAL_PROFILES` (Ca:Mg etwa 3:1). `calc.profileId` ist leer, wenn eine Pflanze gewählt ist.
- Der Ziel-EC ist die Obergrenze (Salzstress vermeiden). Im Zweifel ppm senken, nie den Ziel-EC anheben.
- Je Pflanze (seit Schema 11, ohne Angabe aus): `outdoor` (Drinnen/Draußen), `winterNormal` (Winterintervalle gelten nicht), `noRegularFert` (Düngen nur bei Bedarf, nie fällig). `noRegularFert` ist nicht an `outdoor` gebunden. Der Umschalter Alle/Drinnen/Draußen (`state.placeFilter`) wird nicht gespeichert und erscheint nur, wenn es Pflanzen draußen gibt.
- Eigene Daten nie ungefragt ändern. Alte Speicherstände und Backups müssen ladbar bleiben. Migrationen gelten in `loadState` UND `handleImportFile`.
- Neue gespeicherte Felder in Sanitizer, Speichern, Export und Import aufnehmen. Nutzereingaben immer mit `escapeHtml` ausgeben.
- `APP_VERSION` je Version anpassen, `SCHEMA_VERSION` nur bei nötiger Migration erhöhen.
- Nach JEDER Änderung am Script den CSP-Hash im Meta-Tag erneuern: SHA-256 (Base64) über den exakten Text zwischen `<script>` und `</script>`. Sonst startet die App nicht.
- `sw.js` lädt die Seite online immer frisch und braucht bei einer neuen Version keine Änderung. Nur wenn sich Manifest oder Symbole ändern, `CACHE` in `sw.js` umbenennen (`v1` → `v2`). `sw.js` nie einfach löschen, sondern durch eine Fassung ersetzen, die sich abmeldet.

## Testen

Im echten Browser bei 320 px, 390 px und Desktop, hell und dunkel, Deutsch und Englisch: keine Konsolenfehler, kein seitliches Scrollen, Tippflächen mindestens 44 px. Auch Zurück-Taste bei Dialogen, Abgleich zweier Tabs, Backup-Export/-Import und Offline-Start prüfen.

Prüfwerte: Leitungswasser mittel + 50 % Osmose = Ca 32,5 / Mg 7,5 / EC 0,235. Calathea erreicht mit 100 % Leitungswasser rund 58 % Stärke, mit 50 % Osmose rund 98 %.

## Bekannt

- Die Dateivorschau auf dem iPhone führt kein JavaScript aus. Dort bleibt die Ladeanzeige stehen; das ist kein Fehler der App. Auf dem iPhone über eine https-Adresse öffnen.
- Safari auf dem iPhone ist mit Version 0.8 getestet (Installation, Umzug per Backup, Offline-Start). Firefox ist noch nicht getestet.
- Die App liegt auf GitHub Pages unter `/floralab-app/`; dieser Pfad steht als `id` im Manifest. Die installierte iPhone-App hat einen eigenen Speicher, getrennt von Safari. Der Umzug läuft über das Backup.

## Nicht umsetzen

Neuer Solver, verzögerte Suche, Wetterdaten oder Regen, Umbau der Temperaturfelder, Entfernen von style-src 'unsafe-inline', Karbonathärte/Säurekorrektur, gespeicherte Rezepte, Aufteilung in Module.
