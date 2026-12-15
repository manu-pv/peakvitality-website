# peakvitality.de – Projektregeln für Claude Code

Neue Website von Peak Vitality (CrossFit Box & Longevity Center, Standorte Mannheim und Heidelberg). Sie ersetzt die bisherige WordPress-Seite. Inhalte pflegt nur Manuel (Gesellschafter und CMO), und zwar über Claude Code. Es gibt kein CMS.

Der aktuelle Relaunch-Plan mit Seitenliste, Weiterleitungen und offenen Punkten steht in:
@docs/RELAUNCH.md

## Zusammenarbeit mit Manuel

- Kommunikation auf Deutsch, direkt und auf Augenhöhe, ohne Floskeln.
- Vor größeren Schritten (neue Abhängigkeit, Strukturänderung, Löschen von Dateien, mehrere Seiten auf einmal) kurz den Plan nennen und auf Freigabe warten.
- Kleine, nachvollziehbare Commits mit deutscher Commit-Message.
- Arbeiten auf Feature-Branches. `main` ist die Live-Seite, sobald die Domain umgestellt ist. Vercel baut für jeden Branch eine Preview-URL, die Manuel prüft.
- Wenn eine Information fehlt (Preis, Öffnungszeit, Ansprechpartner, Link, Bild), nichts erfinden. Ein sichtbares `TODO:` setzen und Manuel fragen. Im Zweifel sagen: "Das weiß ich nicht."

## Stack

- Astro (aktuelle stabile Version), statische Ausgabe, gehostet auf Vercel
- Für Formulare: Astro-Endpoint als Vercel Function (Adapter `@astrojs/vercel`), alle übrigen Seiten bleiben statisch vorgerendert
- Inhalte: Seiten als `.astro`, Blogartikel und Jobs als Markdown in Content Collections (`src/content/blog/`, `src/content/jobs/`)
- Stammdaten (Menü, Standorte, Öffnungszeiten, Social Links, Buchungslinks) zentral in einer Datei, z. B. `src/data/site.ts`
- Bilder über `astro:assets` (automatisch WebP/AVIF, responsive Größen, Lazy Loading)
- Keine schweren Frameworks oder UI-Bibliotheken ohne Rücksprache. Reines CSS oder Tailwind, bitte vorher mit Manuel festlegen.
- `trailingSlash: 'always'`, weil alle alten WordPress-URLs mit Slash enden

## Corporate Identity

Farben (nur diese, ergänzt durch Schwarz und Weiß):

| Name | Hex | Verwendung |
|---|---|---|
| Türkis | `#0DC2C2` | Hauptakzent, Buttons, Highlights |
| Anthrazitgrau | `#353C40` | Text, dunkle Flächen |
| Lichtgrau | `#C5C7C4` | Linien, Sekundärtext auf Dunkel |
| Cyan Blau | `#457B9D` | dunklere Variante von Türkis |
| Eisblau | `#E0FBFC` | weichere Variante von Türkis, helle Flächen |

- Schrift: ausschließlich **Montserrat**, auch für Titel. Bebas Neue, Anton und "PV Regular" werden auf der Website nicht verwendet.
- Montserrat lokal einbinden (z. B. `@fontsource/montserrat`). Keine Google Fonts vom Google-Server laden (DSGVO).
- Logo: weißes "P" auf schwarzem Grund ist der Standard. Alternativ der Schriftzug "Peak Vitality" oder das weiße "P" auf farbigem Grund. Die SVG-Datei liefert Manuel.
- Design: an der alten Seite orientiert (dunkle Flächen, Türkis als Akzent), aber moderner, mit großzügigem Weißraum, klarer Typografie und starken Fotos. Mobile first, die meisten Besucher kommen über Meta Ads auf dem Handy.

## Texte und Sprache

- Deutsch, immer "Du" mit großem D (Du, Dich, Dein). Nie "Euer" oder "Euch".
- Ton: ehrlich, direkt, auf Augenhöhe, mit gesundem Humor. Hochprofessionell, kein Marketing-Blabla.
- Keine dramatischen Gedankenstrich-Konstruktionen wie "Nicht irgendwann – jetzt."
- Ob und welche Preise auf der Website stehen, ist noch nicht entschieden. Keine Preise einbauen oder von der alten Seite übernehmen, bevor Manuel das freigibt. Wenn Preise, dann immer inkl. MwSt. und mit dem Zusatz "inkl. MwSt."
- Erlaubte Emojis, wenn überhaupt: 🩵 ✅ 💪 🔥 🚀 ⚠️
- Zielgruppe: genau ein Kunden-Avatar, siehe Abschnitt "Kunden-Avatar".
- USP: Wissenschaft, Training und Medizin an einem Ort. CrossFit, Physiotherapie, Ernährung, Regeneration (Sauna, Eisbad), Stoffwechselanalyse und Leistungsdiagnostik unter einem Dach.

## Kunden-Avatar

Die gesamte Website richtet sich an genau einen Kunden-Avatar. Der Steckbrief steht in:
@docs/AVATAR.md

- Jede Seite spricht diesen einen Menschen an: Texte, Überschriften, Beispiele, FAQ-Fragen, Bildauswahl und Kundenstimmen.
- Vor jedem neuen Text prüfen: Würde der Avatar sich hier wiedererkennen? Welches seiner Probleme löst diese Seite, und was ist sein nächster Schritt?
- Keine zweite Zielgruppe ansprechen. Keine Formulierungen wie "egal ob Einsteiger oder Profi" oder "für jeden das Richtige". Die frühere Persona B (Neustarter) wird auf der Website nicht mehr eigens angesprochen.
- Bestehende Seiten und URLs bleiben trotzdem alle erhalten (z. B. Physiotherapie, Bambini/Kids/Teens, Blogartikel). Sie werden aus Sicht des Avatars geschrieben, aber nicht gestrichen und inhaltlich nicht ausgedünnt, weil sie in der Suche ranken (siehe `docs/RELAUNCH.md`, Abschnitt 7).
- Fehlt im Steckbrief eine Angabe, nichts dazuerfinden. `TODO:` setzen und Manuel fragen.

## Conversion-Regeln

- **Einheitlicher CTA auf der ganzen Website: "Lass uns sprechen".** Er führt immer zum Terminweg (siehe Terminbuchung). Keine anderen CTA-Texte wie "Termin buchen" oder "Beratungsgespräch buchen".
- **Im Hero jeder Seite genau ein CTA.** Kein zweiter Button daneben.
- **Das Beratungsgespräch ist immer kostenlos.** Das darf und soll überall so drinstehen: "Kostenloses Beratungsgespräch · 30 Minuten". Es findet immer vor Ort statt, deshalb steht kein "vor Ort" oder "per Video" dabei (Entscheidung Manuel, 11.12.2026). In Calendly sind 45 Minuten hinterlegt, weil der Puffer eingerechnet ist. Auf der Website steht immer 30 Minuten.
- **Einstiegsangebot: Onramp, das 8-Wochen-Programm.** Neue Mitglieder lernen dort mit ihrem Coach die Fundamentals, begleitend zum normalen CrossFit-Gruppentraining. Das Onramp ist das Angebot im Hero der CrossFit-Seiten (auf der Startseite steht es in "So startest Du", siehe unten). Der Preis des Onramps steht nicht auf der Website (Entscheidung Manuel, 20.11.2026).
- **Bewertungen im Hero**, in der Infozeile unter dem CTA, als Gesamtzahl beider Standorte: "192 Google-Bewertungen" (Mannheim 132, Heidelberg 60, Stand 15.12.2026), mit fünf Sternen als Grafik. Nicht "5-Sterne-Bewertungen" schreiben, der Schnitt liegt nicht bei 5,0. Zahlen zentral in den Stammdaten pflegen, nicht im Fließtext verstreuen.
- **Hero-Text der Startseite:** H1 "Gesundheit und Performance. An einem Ort." ("An einem Ort." in eigener Zeile und in Türkis). Kein Markenname im Hero. Darüber nur die Zeile "CrossFit Box & Longevity Center" (11.12.2026), darunter der USP-Satz. Seitentitel der Startseite: "CrossFit & Longevity in Mannheim und Heidelberg | Peak Vitality". Das Onramp wird auf der Startseite in "So startest Du" erklärt, nicht im Hero.

## SEO und Technik

- Jede Seite braucht einen eigenen `<title>` und eine Meta-Description (max. ca. 155 Zeichen), Canonical, Open-Graph-Tags.
- Sitemap automatisch erzeugen (`@astrojs/sitemap`). Danke-, Bestätigungs- und reine Funnel-Seiten auf `noindex` und aus der Sitemap nehmen.
- Strukturierte Daten (JSON-LD) für beide Standorte als `LocalBusiness` bzw. `ExerciseGym` mit Adresse, Öffnungszeiten und Bewertung (`aggregateRating`) des jeweiligen Standorts.
- **Lokales SEO auf Stadt plus Leistung:** Für die Kernleistungen gibt es je Stadt eine eigene Landingpage (Liste in `docs/RELAUNCH.md`). Stadt in URL, `<title>`, H1, Meta-Description und im ersten Absatz. Jede Stadtseite braucht eigenen Inhalt (Standortfotos, Coaches vor Ort, Kurszeiten, Anfahrt, eigene FAQ). Keine kopierten Texte mit ausgetauschtem Stadtnamen.
- **FAQ für Suchmaschinen und KI-Assistenten optimieren:**
  - Jede Leistungs- und Stadtseite bekommt einen eigenen FAQ-Block mit 4 bis 8 echten Fragen, die Interessenten stellen.
  - Die Frage als Überschrift, die Antwort beginnt im ersten Satz mit der direkten Antwort, danach Details. Konkrete Fakten (Ort, Dauer, Ablauf, Kosten inkl. MwSt.) statt Werbesprache.
  - FAQ als `FAQPage`-JSON-LD auszeichnen.
  - Eine `llms.txt` im Root mit kurzer Beschreibung von Peak Vitality, beiden Standorten, Leistungen und den wichtigsten URLs.
  - FAQ-Inhalte zentral als Daten pflegen, damit Sammelseite `/faq/` und Seiten-FAQs dieselbe Quelle nutzen.
- Bestehende URLs nie ohne 301-Weiterleitung ändern. Weiterleitungen in `vercel.json` pflegen (echte 301), nicht über Astro-`redirects` (die erzeugen bei statischer Ausgabe nur Meta-Refresh).
- Ziel: Lighthouse 90+ in allen Kategorien, mobil.
- Barrierefreiheit: Alt-Texte, sichtbarer Fokus, ausreichend Kontrast, semantisches HTML.

## Tracking und Datenschutz

- Google Tag Manager bleibt: `GTM-WQGNDRG3`. Darüber laufen die weiteren Tags (u. a. Meta Pixel).
- Consent-Tool: eRecht24 bleibt im Einsatz. GTM und alle Marketing-Tags erst nach Einwilligung laden.
- Keine externen Ressourcen ohne Einwilligung (Google Maps, YouTube, Google-Rezensionen-Widget). Karten und Videos per Klick nachladen oder als Vorschaubild mit Link.
- Impressum und Datenschutz inhaltlich von der alten Seite übernehmen und den neuen Hoster (Vercel) ergänzen. Rechtliche Prüfung macht Manuel extern, Claude Code formuliert keine Rechtsberatung.

## Formulare

- Kontaktformular (Footer und `/kontakt/`): Felder Name, E-Mail, Nachricht. Versand an **hello@peakvitality.de**.
- Physiotherapie-Formular (`/termin-physiotherapie/`): Felder Name, E-Mail, Telefon, Geburtsdatum, Standort (Mannheim/Heidelberg), Wunschtermine (freiwillig). Versand an **therapie@peakvitality.de**.
- Antwortzeit auf Formularanfragen: innerhalb von 24 Stunden (Manuel, 14.12.2026). Steht so auf den Danke-Seiten.
- Umsetzung: Astro-Endpoint auf Vercel, Spam-Schutz per Honeypot und serverseitiger Validierung (statt Rechenaufgabe), Versand per SMTP des bestehenden Mail-Postfachs. Zugangsdaten nur als Vercel-Umgebungsvariablen, nie im Repo. Alternative, falls Manuel das lieber will: Weiterleitung an einen Make-Webhook.
- Nach dem Absenden auf die passende Danke-Seite weiterleiten (wichtig für Conversion-Tracking im GTM).
- SMTP-Zugangsdaten stehen in Vercel als `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` (Namen von Manuel festgelegt, 11.12.2026).
- Danke-Seiten der Formulare: `/danke-kontakt/` und `/danke-physiotherapie/` (beide `noindex`). `/danke/` und `/danke-m/` gehören zur Calendly-Buchung (organisch und Social Ads) und werden für Formulare nicht verwendet.

## Terminbuchung

- Bleibt bei **Calendly**. Buchungslinks zentral in den Stammdaten pflegen, nicht in einzelnen Seiten verstreuen.
- **Ein klarer Terminweg auf der eigenen Website:** Jeder "Lass uns sprechen"-Button führt auf `/beratung-uebersicht/`. Dort zwei kurze Fragen:
  1. Standort: Mannheim oder Heidelberg
  2. Interesse: CrossFit & Onramp, Personal Training, Physiotherapie, Diagnostik, Ernährung

  Danach wird der passende Calendly-Kalender angezeigt. Die Zuordnung liegt als Tabelle in den Stammdaten (Stand 20.11.2026):

  | Interesse | Mannheim | Heidelberg |
  |---|---|---|
  | CrossFit & Onramp, Personal Training, Diagnostik, Ernährung | `https://calendly.com/peak-vitality/30min` | `https://calendly.com/peak-vitality/unverbindliches-beratungsgesprach-heidelberg` |
  | Physiotherapie | Physio-Formular `/termin-physiotherapie/` mit Standort Mannheim | Physio-Formular mit Standort Heidelberg |

  Es gibt pro Standort genau ein Beratungsgespräch. Die Interessen-Frage dient trotzdem der Auswertung (GTM-Event) und kann als Parameter an Calendly übergeben werden, damit das Team weiß, worum es geht. Ist der Standort durch die Seite schon klar (z. B. CrossFit Heidelberg), ist er vorausgewählt.
- Mannheim und Heidelberg bieten dieselben Leistungen an.
- Jede Auswahl als GTM-Event (`dataLayer.push`) erfassen, damit sichtbar wird, wo Interessenten abspringen.
- Die Ads-Funnel-Seiten behalten ihren direkten Calendly-Kalender ohne Vorauswahl, weil der Standort dort schon feststeht. Sie nutzen die eigenen Meta-Kalender, damit Leads aus Meta Ads getrennt erfasst werden:
  - `/beratungsgespraech-fitness/` → `https://calendly.com/peak-vitality/unverbindliches-beratungsgesprach-mannheim-meta`
  - `/beratungsgespraech-fitness-heidelberg/` → `https://calendly.com/peak-vitality/unverbindliches-beratungsgesprach-heidelberg-klon`
  - `/fitness-check-mannheim/` → `https://calendly.com/peak-vitality/fitness-check-mannheim` (kostenloser Fitness-Check, ca. 45 Minuten, nur Mannheim)
  - Die Meta-Kalender nirgends sonst auf der Website verwenden.
- Weiterleitung nach der Buchung, eingestellt in Calendly (Manuel, 14.12.2026): Die beiden normalen Beratungskalender leiten auf `/danke/`, alle Kalender für Meta Ads (Mannheim Meta, Heidelberg Meta, Fitness-Check Mannheim) auf `/danke-m/`.
- Ein gebuchter Termin ist erst nach dem Anruf vom Team bestätigt. Das steht auf `/danke/`, `/danke-m/` und `/danke-empfehlung/` (Manuel, 14.12.2026).
- Calendly-Einbettungen erst nach Consent laden, sonst als Button mit Link.
- Mitgliedschaften und Käufe laufen über die Wodify Online Sales Page, Links dorthin bleiben extern.

## Was nicht angefasst wird

- Subdomains `women.peakvitality.de` (Women's Club) und `lp.peakvitality.de` (Lovable-Landingpages) bleiben getrennt und unverändert. Im Menü wird der Women's Club nur extern verlinkt.
- Domain und DNS liegen bei IONOS. Beim Go-live nur die Einträge für `peakvitality.de` und `www` auf Vercel umstellen. MX-Einträge (E-Mail) und die CNAME-Einträge der Subdomains bleiben unverändert.
