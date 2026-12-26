# FloraLab

Offline-Web-App für Pflanzenpflege und Nährlösungen, Oberfläche auf Deutsch (Standard) und Englisch. Die ganze App steckt in `index.html` (Vanilla JS, localStorage). Aktueller Stand: Version 0.7, Schema 10. Antworte auf Deutsch.

## Immer beachten

- Eine HTML-Datei, keine externen Abhängigkeiten. Stil und Aufbau beibehalten, Deutsch mit Dezimalkomma, Englisch mit Dezimalpunkt.
- Neue Oberflächentexte auf Deutsch in `tr(...)` bzw. tr`…` schreiben (im festen HTML `data-tr` / `data-tr-label`) und die Übersetzung in `EN` eintragen. Fehlt sie, erscheint der deutsche Text. Eigene Eingaben, alte Einträge und Beispieldaten werden nicht übersetzt.
- Allgemeine Zielprofile stehen fest in `GENERAL_PROFILES` (Ca:Mg etwa 3:1). `calc.profileId` ist leer, wenn eine Pflanze gewählt ist.
- Der Ziel-EC ist die Obergrenze (Salzstress vermeiden). Im Zweifel ppm senken, nie den Ziel-EC anheben.
- Eigene Daten nie ungefragt ändern. Alte Speicherstände und Backups müssen ladbar bleiben. Migrationen gelten in `loadState` UND `handleImportFile`.
- Neue gespeicherte Felder in Sanitizer, Speichern, Export und Import aufnehmen. Nutzereingaben immer mit `escapeHtml` ausgeben.
- `APP_VERSION` je Version anpassen, `SCHEMA_VERSION` nur bei nötiger Migration erhöhen.
- Nach JEDER Änderung am Script den CSP-Hash im Meta-Tag erneuern: SHA-256 (Base64) über den exakten Text zwischen `<script>` und `</script>`. Sonst startet die App nicht.

## Testen

Im echten Browser bei 320 px, 390 px und Desktop, hell und dunkel, Deutsch und Englisch: keine Konsolenfehler, kein seitliches Scrollen, Tippflächen mindestens 44 px. Auch Zurück-Taste bei Dialogen, Abgleich zweier Tabs und Backup-Export/-Import prüfen.

Prüfwerte: Leitungswasser mittel + 50 % Osmose = Ca 32,5 / Mg 7,5 / EC 0,235. Calathea erreicht mit 100 % Leitungswasser rund 58 % Stärke, mit 50 % Osmose rund 98 %.

## Bekannt

- Die Dateivorschau auf dem iPhone führt kein JavaScript aus. Dort bleibt die Ladeanzeige stehen; das ist kein Fehler der App. Auf dem iPhone über eine https-Adresse öffnen.
- Safari und Firefox sind noch nicht getestet.
- Für ein Web-App-Paket ist im Script die Anmeldung von `sw.js` vorbereitet (`data-pwa` am html-Element). `sw.js`, Manifest und Symbole fehlen noch.

## Nicht umsetzen

Neuer Solver, verzögerte Suche, Umbau der Temperaturfelder, Entfernen von style-src 'unsafe-inline', Karbonathärte/Säurekorrektur, gespeicherte Rezepte, Aufteilung in Module.
