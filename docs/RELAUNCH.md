# Relaunch-Plan peakvitality.de

Stand: 20.11.2026. Diese Datei gilt bis zum Go-live und kann danach gelöscht werden.

**Ausrichtung:** Die gesamte Website richtet sich an genau einen Kunden-Avatar (Unternehmer, Selbstständige und Führungskräfte, 25 bis 45 Jahre). Der Steckbrief steht in `docs/AVATAR.md`. Er muss vollständig sein, bevor die Texte der Startseite entstehen. Alle bestehenden Seiten und URLs bleiben erhalten, sie werden aus Sicht des Avatars geschrieben.

Quelle für alle Inhalte ist die bestehende WordPress-Seite unter https://peakvitality.de. Texte, Bilder, Calendly-Links und Einbettungen können direkt aus dem Live-HTML gelesen werden. Texte werden inhaltlich übernommen und dabei nach den Regeln in `CLAUDE.md` überarbeitet (Du-Ansprache, klarer, kürzer, keine Floskeln). Fakten, Preise und Leistungen nicht verändern, ohne Manuel zu fragen.

## 1. Seitenstruktur

### Hauptseiten (im Menü)

| URL | Seite | Hinweis |
|---|---|---|
| `/` | Startseite | |
| `/leistungen/` | Leistungsübersicht | |
| `/leistungen/training-crossfit/` | Training / CrossFit | |
| `/leistungen/training-crossfit/preise/` | Preise | Nur Ab-Preise wie auf der alten Seite (z. B. Personal Training ab 65 €, CrossFit ab 139 €), keine vollständige Preisliste, immer mit "inkl. MwSt.". Ab-Preise vor dem Einbau von Manuel bestätigen lassen. Die Seite ist die viertstärkste in der Suche (466 Klicks), Inhalt also nicht ausdünnen. |
| `/leistungen/training-crossfit/stundenplan/` | Kursplan Mannheim und Heidelberg | Kursplan kommt aus Wodify. Einbettung aus dem Live-HTML übernehmen. Lädt das Wodify-Widget Inhalte von Wodify-Servern, erst nach Consent laden, sonst Button mit Link zum Kursplan in Wodify |
| `/leistungen/training-crossfit/drop-in/` | Drop-in | |
| `/leistungen/personal-training/` | Personal Training | |
| `/leistungen/physiotherapie/` | Physiotherapie | |
| `/leistungen/regeneration/` | Regeneration (Sauna, Eisbad) | |
| `/leistungen/stoffwechselanalyse/` | Stoffwechselanalyse | |
| `/leistungen/leistungsdiagnostik/` | Leistungsdiagnostik | |
| `/leistungen/ernaehrungsberatung/` | Ernährungsberatung | |
| `/leistungen/standort-mannheim/` | Standort Mannheim | Rebhuhnstr. 17, 68307 Mannheim |
| `/leistungen/standort-heidelberg/` | Standort Heidelberg | Henkel-Teroson-Strasse 30, 69123 Heidelberg. Die URL existiert laut Search Console bereits und ist die fünftstärkste Seite (429 Klicks, Position 2,8). URL exakt beibehalten, bestehenden Inhalt aus dem Live-HTML lesen und ausbauen, neue Fotos von Manuel |
| `https://women.peakvitality.de` | Women's Club | nur externer Link |
| `/wissen/` | Blog-Übersicht | mit Filter nach Kategorie |
| `/team/` | Team | |
| `/karriere/` | Karriere | listet die Jobs |
| `/faq/` | FAQ | |
| `/kontakt/` | Kontakt | Formular an hello@peakvitality.de |
| `/impressum/` | Impressum | Footer |
| `/datenschutz/` | Datenschutz | Footer |

### Neu: Landingpages Stadt plus Leistung

Jede Seite mit eigenem Inhalt, eigenem FAQ-Block und vorausgewähltem Standort im Terminweg. Die Übersichtsseiten unter `/leistungen/` bleiben bestehen und verlinken auf die Stadtseiten.

| URL | Seite |
|---|---|
| `/crossfit-mannheim/` | CrossFit Mannheim, mit Onramp als Einstieg |
| `/crossfit-heidelberg/` | CrossFit Heidelberg, mit Onramp als Einstieg |
| `/physiotherapie-mannheim/` | Physiotherapie Mannheim |
| `/physiotherapie-heidelberg/` | Physiotherapie Heidelberg |
| `/personal-training-mannheim/` | Personal Training Mannheim (zurückgestellt, Manuel, 16.12.) |
| `/personal-training-heidelberg/` | Personal Training Heidelberg (zurückgestellt, Manuel, 16.12.) |

Mannheim und Heidelberg bieten dieselben Leistungen an (von Manuel am 20.11. bestätigt), alle sechs Seiten sind also inhaltlich möglich. Weitere Kombinationen (z. B. Leistungsdiagnostik Mannheim) erst, wenn genug eigener Inhalt da ist.

### Weitere Seiten (nicht im Menü, bleiben erhalten)

| URL | Seite | Hinweis |
|---|---|---|
| `/leistungen/bambini-kids-teens/` | Bambini, Kids, Teens | |
| `/mission-core-values/` | Mission & Core Values | |
| `/wechselaktion/` | Wechselaktion | Aktion ist aktuell (Manuel, 20.11.), Seite bleibt |
| `/newsletter/` | Newsletter-Anmeldung | Zurückgestellt (Manuel, 22.12.), vorerst nicht gebaut. Bis dahin 302 auf `/` in `vercel.json`, beim Bau der Seite entfernen |

### Funnel-Seiten (ohne Menü und Footer, URLs exakt beibehalten)

Diese Seiten werden von Meta Ads, Newslettern und Empfehlungslinks angesteuert. Die URL darf sich nicht ändern. Layout reduziert: kein Hauptmenü, Fokus auf einen Call to Action.

| URL | Zweck |
|---|---|
| `/beratung-uebersicht/` | **Der zentrale Terminweg:** Standort und Interesse wählen, dann passender Calendly-Kalender. Ziel aller "Lass uns sprechen"-Buttons |
| `/beratungsgespraech-fitness/` | Meta Ads Mannheim: Beratungsgespräch buchen |
| `/beratungsgespraech-fitness-heidelberg/` | Meta Ads Heidelberg |
| `/beratungsgespraech-heidelberg/` | Beratungsgespräch Heidelberg |
| `/fitness-check-mannheim/` | Neu: Meta Ads Mannheim, kostenloser Fitness-Check |
| `/empfehlung/` | Empfehlung Mannheim |
| `/empfehlung-heidelberg/` | Empfehlung Heidelberg |
| `/empfehlung-standort/` | Empfehlung: Standortauswahl |
| `/termin-physiotherapie/` | Formular Behandlungstermin, an therapie@peakvitality.de |
| `/danke/`, `/danke-m/`, `/danke-empfehlung/`, `/bestaetigung/` | Danke- und Bestätigungsseiten, `noindex` |

Auf den Beratungs- und Empfehlungsseiten ist auf der alten Seite ein Buchungs-Widget eingebettet (vermutlich Calendly). Die Zuordnung der Kalender steht in `CLAUDE.md` unter Terminbuchung (Stand 20.11.).

### Blog (`/blog/<kategorie>/<slug>/`, URLs beibehalten)

- `/blog/training/effektives-training-mit-den-5-herzfrequenz-zonen/`
- `/blog/physiotherapie/chronischer-schmerz/`
- `/blog/longevity/grosses-blutbild-vom-hausarzt/`
- `/blog/training/hybrid-training/`
- `/blog/training/leistungsdiagnostik/`
- `/blog/ernaehrung/stoffwechselanalyse/`
- `/blog/recovery/vorteile-von-sauna-fuer-performance-und-gesundheit/`
- `/blog/physiotherapie/tendinopathie/`
- `/blog/physiotherapie/rueckenschmerzen-und-training/`
- `/blog/training/was-ist-crossfit/`
- `/blog/training/crossfit-fuer-anfaenger/` (erschienen am 28.10.2026, fehlte bisher im Plan)
- **Neu:** `/blog/ernaehrung/kreatin-guide/` (aus der bisherigen Seite `/newsletter-kreatin-guide/`)
- **Neu:** `/blog/ernaehrung/protein-guide/` (aus der bisherigen Seite `/newsletter-protein-guide/`)

Kategorien: Training, Ernährung, Physiotherapie, Recovery, Longevity.

### Jobs (`/jobs/<slug>/`, URLs beibehalten)

- `/jobs/coach/`
- `/jobs/physio/`

## 2. Weiterleitungen (301, in `vercel.json`)

| Alte URL | Neues Ziel |
|---|---|
| `/functional-fitness-bootcamp/` | `/leistungen/training-crossfit/` |
| `/beratungsgespraech-essity/` | `/beratung-uebersicht/` |
| `/leistungen/training-crossfit/hyrox-training/` | `/leistungen/training-crossfit/` |
| `/leistungen/kooperation-schoenheitsklinik/` | `/leistungen/` |
| `/beratungsgespraech-praeventivmedizin/` | `/beratung-uebersicht/` |
| `/?page_id=44` (Präventivmedizin) | `/leistungen/` |
| `/ergebnisse-und-massnahmen-1-kundenumfrage-2026/` | `/` |
| `/newsletter-kreatin-guide/` | `/blog/ernaehrung/kreatin-guide/` |
| `/newsletter-protein-guide/` | `/blog/ernaehrung/protein-guide/` |
| `/beratungsgespraech/` | `/beratung-uebersicht/` (war auf alter Seite ein toter Link) |
| `/footer/` | `/` |
| `/beratung-standort/` | `/beratung-uebersicht/` (Standortauswahl ist jetzt Teil des Terminwegs) |
| `/category/blog/` | `/wissen/` |
| `/category/blog/<kategorie>/` | `/wissen/` (oder gefilterte Ansicht) |
| `/category/jobs/` | `/karriere/` |

Aus dem Search-Console-Export vom 16.11.2026 ergänzt (URLs mit Klicks oder Impressionen, die bisher fehlten):

| Alte URL | Neues Ziel |
|---|---|
| `/leistungen/medical/` (43 Klicks) | `/` (Entscheidung Manuel, 20.11.) |
| `/leistungen/ernaehrung/` | `/leistungen/ernaehrungsberatung/` |
| `/termin-physiotherapie-mannheim/` | `/termin-physiotherapie/` |
| `/blog/physiotherapie/tendopathie/` | `/blog/physiotherapie/tendinopathie/` |
| `/beratungsgespraech-ernaehrungsberatung/` | `/beratung-uebersicht/?interesse=ernaehrung` (Manuel, 17.12.) |
| `/foundingmember-heidelberg/` | `/leistungen/standort-heidelberg/` (Manuel, 22.12.) |

Weiterleitungen müssen angehängte Parameter durchreichen. Google schickt Besucher aus den Unternehmensprofilen mit `?rwg_token=...` auf `/beratungsgespraech/`, `/beratung-uebersicht/`, `/beratungsgespraech-heidelberg/` und `/termin-physiotherapie/`. Nach dem Go-live mit einer solchen URL testen.

## 3. Bekannte Fehler der alten Seite (nicht übernehmen)

- Auf `/beratung-uebersicht/` führt die Kachel "Personal Training" auf den Calendly-Link der Stoffwechselanalyse, und die Kacheln "Stoffwechselanalyse" und "Leistungsdiagnostik" führen auf die Wodify-Mitgliedschaftsseite. Neue Ziele stehen in `CLAUDE.md` unter Terminbuchung.
- Button auf der Kursplan-Seite verlinkt auf `/beratungsgespraech/`, die nicht existiert.
- Startseite verlinkt Präventivmedizin über `?page_id=44`.
- Viele Unterseiten ohne Meta-Description.
- Der Buchungslink in den Google-Unternehmensprofilen zeigt teils auf `/beratungsgespraech/`, die nicht existiert. Nach dem Go-live in den Profilen auf `/beratung-uebersicht/` ändern.

## 4. Bilder

- Mannheim: Fotos von der alten Seite übernehmen (`/wp-content/uploads/...`), in bester verfügbarer Auflösung, nach `src/assets/images/mannheim/`.
- Heidelberg: neue Fotos liefert Manuel. Ablage in `src/assets/images/heidelberg/`. Bis dahin neutrale Platzhalter mit `TODO`.
- Bildformate (Manuel liefert Mannheim und Heidelberg so vorbereitet), alle als JPG, sRGB, Qualität ca. 85 %:
  - Hero: 3000 × 2000 px (3:2 quer), Motiv mittig, weil auf dem Handy seitlich beschnitten wird
  - Inhaltsbild quer: 2000 × 1500 px (4:3)
  - Inhaltsbild hoch: 1600 × 2000 px (4:5)
  - Team-Porträt: 1200 × 1500 px (4:5), alle mit gleichem Ausschnitt und Hintergrund
  - Social-Vorschaubild (Open Graph): 1200 × 630 px
  Ablage nach Format in Unterordnern (`hero/`, `quer/`, `hoch/`, `team/`), damit klar ist, wofür ein Bild gedacht ist.
- Logo: zwei SVGs von Manuel, P mit Schriftzug und P ohne Schriftzug. Das P ohne Schriftzug dient als Favicon und im Header. Farbe per CSS (`currentColor`) setzen, damit dieselbe Datei weiß und schwarz funktioniert. Dateinamen klein, beschreibend, ohne Umlaute (z. B. `heidelberg-gruppentraining-coach.jpg`). Astro erzeugt WebP/AVIF und alle Größen automatisch.
- Keine Stockfotos ohne Rücksprache.
- Alt-Texte auf Deutsch, beschreibend.

## 5. Ablauf bis zum Go-live

Überarbeitet am 16.11.2026. Grundsätze: technische Risiken zuerst, in der Black-Friday-Woche (23. bis 27.11.) nur Arbeit ohne viel Input von Manuel, und eine klare Trennung zwischen Muss und Kann für den Go-live.

**Muss für den Go-live:** alle bestehenden Seiten und Funnel-Seiten mit gleichen URLs, Terminweg, Formulare, GTM mit Consent, 301-Weiterleitungen, Impressum und Datenschutz.
**Kann nach dem Go-live folgen:** die 6 Stadtseiten, `llms.txt`, erweiterte FAQ-Blöcke. Entscheidung am 4.12., je nach Stand.

1. **Woche 1 (16. bis 22.11.), Grundlage und Risiken:** Astro-Projekt, Vercel verbunden, CI (Farben, Montserrat lokal, Logo), Layouts für normale Seiten und Funnel-Seiten, Header, Footer, Startseite nach Design-Entwurf. Dazu gleich die drei riskanten Technikteile im Kleinen beweisen: GTM mit eRecht24-Consent im Basis-Layout, ein Formular mit echtem Versand und Danke-Seite, `vercel.json` mit allen 301-Weiterleitungen. Manuel vervollständigt zuerst den Avatar-Steckbrief (`docs/AVATAR.md`), weil die Texte der Startseite davon abhängen, klärt die offenen Punkte und sichert die Conversions als Vergleichswert.
2. **Woche 2 (23. bis 29.11.), Black-Friday-Woche:** Seiten, die sich aus der alten Seite ableiten lassen: Funnel-Seiten mit identischen URLs, Danke-Seiten, Blog und Jobs als Markdown, Entwurf für Impressum und Datenschutz. Manuel prüft nur kurz und gibt den Entwurf in die externe rechtliche Prüfung.
3. **Woche 3 (30.11. bis 6.12.), Kernseiten:** Leistungen mit Unterseiten, Preise, Kursplan, Standorte Mannheim und Heidelberg, Team, Kontakt, Karriere, FAQ, Terminweg auf `/beratung-uebersicht/` mit GTM-Events. Seite für Seite freigeben lassen. Am 4.12. Entscheidung über die Kann-Punkte.
4. **Woche 4 (7. bis 13.12.), Absichern:** Kann-Punkte, falls Zeit bleibt. Gesamttest bis 9.12.: alle Formulare, Buchungslinks, Conversion-Tracking, Weiterleitungen, Handy-Ansicht, Lighthouse. Go oder No-go am 10.12. Bei Go die DNS-TTL senken.
5. **Go-live (14.12.):** Domain in Vercel hinzufügen, DNS umstellen (nur Root und `www`, MX und Subdomains unverändert). Danach Sitemap in der Search Console einreichen, Ads-Ziel-URLs und Google-Unternehmensprofile prüfen. Rückweg: DNS zurück auf WordPress, das bis mindestens Ende Januar unverändert weiterläuft. Bei No-go neuer Termin Anfang Januar, nicht in der Weihnachtswoche.

## 6. Conversion-Feedback (12.11.2026)

Rückmeldung eines Conversion-Experten zur alten Seite, mit Manuels Entscheidungen:

| Feedback | Umsetzung |
|---|---|
| Angebot mit Hero-Bild auf der Startseite kommunizieren | Hero-Text bleibt beim USP. Onramp (8 Wochen) wird in "So startest Du" erklärt und ist Einstieg auf den CrossFit-Seiten |
| CTA-Button im Hero | Genau ein CTA: "Lass uns sprechen" |
| Trust mit Bewertungen oben im Hero | "192 Google-Bewertungen" (beide Standorte zusammen, Stand 15.12.) in der Infozeile im Hero |
| Klarer Weg zum Termin | Terminweg auf der eigenen Seite (Standort, Interesse, dann Calendly) |
| SEO auf Stadt plus Leistung | Eigene Landingpages je Stadt (Abschnitt 1) |
| FAQ für KI optimieren | FAQ-Blöcke je Seite, direkte Antworten, `FAQPage`-Schema, `llms.txt` |

Ein Design-Entwurf der Startseite mit diesen Punkten liegt als Design-Artifact bei Manuel und dient als Referenz für Layout und Reihenfolge der Abschnitte.

## 7. Ausgangsstand Search Console (15.11.2025 bis 14.11.2026)

Vergleichswert für die Wochen nach dem Go-live. Quelle: Export von Manuel, Suchtyp Web.

- Gesamt: 11.351 Klicks, 437.510 Impressionen. Letzte 28 Tage (18.10. bis 14.11.2026): 720 Klicks, 20.143 Impressionen.
- Geräte: 72 % der Klicks mobil.
- Stärkste Seiten nach Klicks: Startseite 6.016, Blogartikel Herzfrequenz-Zonen 1.895, Physiotherapie 1.144, Preise 466, Standort Heidelberg 429, Kursplan 333, Leistungsdiagnostik 278, Blogartikel "Was ist CrossFit" 180, Team 132, Blogartikel Tendinopathie 127.
- Diese zehn Seiten bringen rund 97 % der Klicks. Ihre URLs, Titel und Kerninhalte dürfen sich beim Relaunch nicht verschlechtern. Texte dort nur vorsichtig überarbeiten, nichts kürzen, was heute rankt.
- Wichtige Suchanfragen ohne Markennamen: "crossfit mannheim" (Position 4,1), "crossfit heidelberg" (7,9), "physiotherapie mannheim" (5,6), "physiotherapie heidelberg" (5,9), "leistungsdiagnostik mannheim" (4,4), "fitnessstudio heidelberg" (7,5), "physiotherapie mannheim sandhofen" (3,3).
- Achtung bei den Stadtseiten: `/leistungen/physiotherapie/` rankt heute für "physiotherapie mannheim" und "physiotherapie heidelberg". Eine neue Seite `/physiotherapie-mannheim/` darf ihr diese Suchanfragen nicht streitig machen. Vor dem Anlegen der Stadtseiten festlegen, welche Seite für welche Suchanfrage zuständig ist, und intern entsprechend verlinken.

## 8. Offene Punkte (vor Umsetzung mit Manuel klären)

- [ ] Avatar-Steckbrief in `docs/AVATAR.md` vervollständigen (vor den Texten der Startseite)
- [x] Zuordnung Standort × Interesse → Calendly-Link (20.11., siehe `CLAUDE.md`)
- [x] Kontaktformular an hello@peakvitality.de (20.11.)
- [x] Kursplan kommt aus Wodify (20.11.)
- [x] Empfehlungsseiten nutzen die normalen Standort-Kalender (20.11.)
- [x] Buchungsziele für Personal Training, Stoffwechselanalyse, Leistungsdiagnostik: allgemeines Beratungsgespräch des Standorts (20.11.)
- [x] Formularversand per SMTP (20.11.)
- [x] SMTP-Daten in Vercel hinterlegt, Versand beider Formulare getestet (14.12.)
- [ ] Rechtliche Prüfung Formulare (zurückgestellt, Manuel, 14.12.): Datenschutzhinweise unter beiden Formularen, Einwilligungs-Checkbox beim Physio-Formular nötig?, Datenschutzerklärung um Physio-Formular, Vercel und Versand über Google ergänzen, dazu die automatische Eingangsbestätigung an den Absender (seit 22.12., ohne eingegebene Inhalte) und ob sie Pflichtangaben braucht
- [x] Wechselaktion ist aktuell (20.11.)
- [x] Heidelberg bietet dieselben Leistungen wie Mannheim (20.11.)
- [x] Beide Logo-SVGs ins Repo legen (P mit Schriftzug, P ohne Schriftzug) (3.12.)
- [x] Heidelberg-Fotos ins Repo legen (Ordner „Website Bilder 2026/Heidelberg“, im Einsatz auf den Heidelberg-Seiten)
- [x] Styling mit Tailwind CSS (20.11.)
- [x] Domain und DNS liegen bei IONOS (von Manuel am 16.11. bestätigt)
- [ ] Vercel-Tarif und Auftragsverarbeitungsvertrag (AVV) prüfen
- [x] Search-Console-Export gesichert (Abschnitt 7)
- [ ] Vergleichswert: Conversions werden aktuell nicht sauber erfasst. Ersatzweise Calendly-Buchungen pro Woche und Kalender der letzten 8 Wochen festhalten. Nach dem Go-live liefern die GTM-Events und Danke-Seiten erstmals saubere Zahlen.
- [x] Preise: nur Ab-Preise, Onramp-Preis nicht (20.11.)
- [x] Ab-Preise sind bereits inkl. MwSt. (20.11.)
- [x] GTM-Einbindung auf der Website: lädt erst nach Einwilligung, Ablehnung und Widerruf getestet (14.12.)
- [x] GTM-Entwurf in `GTM-WQGNDRG3` angelegt und im Vorschaumodus getestet, **nicht veröffentlicht** (14.12.)
  - "GA4 - Terminweg Events": ein Trigger für alle Events (`^terminweg_`), ohne Physiotherapie
  - "Meta Pixel - PageView" (Pixel `1321723405707756`): nur mit Einwilligung für "Meta Pixel" in CCM19, nicht auf Adressen mit "physio"
  - "Meta Pixel - Termin gebucht (Schedule)": bei `terminweg_gebucht`, mit echter Testbuchung getestet
- [x] CCM19: "Calendly" hat die Script-Loader-Gruppe `calendly` und ist nicht mehr "technisch notwendig". Ablehnung, Einwilligung nur für Calendly und Widerruf lokal getestet (14.12.)
- [x] Echte Testbuchung im GTM-Vorschaumodus: GA4- und Meta-Tag haben bei `terminweg_gebucht` ausgelöst (Manuel, 14.12.). Buchungen im neuen Tab lösen das Event nicht aus
- [ ] Prüfen, ob die Testbuchung in GA4 und im Meta Events Manager angekommen ist
- [ ] Meta Events Manager (Manuel): prüfen, ob die Test-PageViews vom 14.12. angekommen sind
- [x] GA4: benutzerdefinierte Dimensionen für den Terminweg angelegt (Manuel, 14.12.)
- [ ] GA4 (Manuel): `terminweg_gebucht` als Schlüsselereignis markieren
- [ ] Google Ads: Die Conversion "Physio-Formular senden" hängt am alten WordPress-Formular und löst auf der neuen Seite nicht aus. Bis zur rechtlichen Prüfung so lassen. Für Kontaktanfragen bei Bedarf eine eigene Conversion auf `/danke-kontakt/` anlegen
- [ ] Rechtliche Prüfung Tracking (zurückgestellt, Manuel, 14.12.): GA4 sieht auch die Adressen der Physio-Seiten
- [ ] GTM-Entwurf erst zum Go-live veröffentlichen (Manuel), weil die alte Seite denselben Container nutzt
- [x] Fitness-Check Mannheim als `/fitness-check-mannheim/` gebaut (14.12.), Vorlage `https://ma.peakvitality.de/fitness-check` (Lovable)
- [ ] Nach dem Go-live (Manuel): Ziel-URL der Fitness-Check-Anzeigen auf `/fitness-check-mannheim/` umstellen. Die Lovable-Seite bleibt bis dahin online, der DNS-Eintrag für `ma.peakvitality.de` bleibt unverändert
- [x] Ab-Preise bestätigt (Manuel, 15.12.): Mitgliedschaften ab 139 €, Personal Training ab 65 €, 10er-Karte 189 €, Laufzeit 52 Wochen, Familienbonus
- [x] Mitgliedschaften ab 139 € gelten pro 4 Wochen (Manuel, 15.12.)
- [x] `/leistungen/medical/` leitet auf die Startseite (20.11.)
- [x] Blog und Jobs übertragen, dazu `/wissen/` und `/karriere/` (14.12.). Inhalte liegen in `src/content/blog/` und `src/content/jobs/`
- [x] `/foundingmember-heidelberg/` leitet auf `/leistungen/standort-heidelberg/` (Manuel, 22.12.)
- [x] `/beratungsgespraech-ernaehrungsberatung/` leitet auf den Terminweg mit Interesse Ernährung (Manuel, 17.12.)
- [x] Beide Jobs sind noch offen (Manuel, 15.12.)
- [x] Coach-Bewerbungen an hello@peakvitality.de (Manuel, 15.12.)
- [x] Blutbild-Artikel: Präventivmedizinische Beratung wird aktuell nicht angeboten, für 2027 neu geplant (Manuel, 15.12.). Artikel hat einen Hinweis, Inhalt bleibt
- [x] Kreatin- und Protein-Guide frei lesbar, Autor Patrick Stratmann, Titelbilder aus den finalen Fotos (Manuel, 15.12.)
- [ ] Gesundheitsaussagen im Kreatin-Guide (Parkinson, Alzheimer) und im Sauna-Artikel prüfen (Manuel)
- [ ] Drei Grafiken fehlen schon auf der alten Seite: zwei Schmerzskalen, eine CrossFit-Ablaufgrafik. Aufgabe in Notion (Team-Aufgaben, KW 51)
- [x] Physiotherapie aufgeteilt (Manuel, 15.12.): `/physiotherapie-mannheim/` (Daniel, Nico) und `/physiotherapie-heidelberg/` (Lars) sind für die Suchanfragen mit Stadt zuständig. `/leistungen/physiotherapie/` bleibt mit vollem Inhalt als Übersicht und verlinkt auf beide. Nach dem Go-live in der Search Console beobachten, ob die Klicks der Übersicht auf die Stadtseiten übergehen
- [x] FAQ Physiotherapie: Rezept nötig, Kasse und privat, keine Mitgliedschaft nötig (Manuel, 15.12.)
- [ ] Foto der Physio-Praxis Heidelberg (Hero von `/physiotherapie-heidelberg/` zeigt bis dahin den Community-Bereich)
- [x] Zuständigkeit CrossFit (Manuel, 16.12.): `/leistungen/training-crossfit/` heißt "CrossFit Training", ohne Stadt in Titel und H1, und ist für allgemeine Suchanfragen zuständig. "crossfit mannheim" und "crossfit heidelberg" gehören zu `/crossfit-mannheim/` und `/crossfit-heidelberg/`. Die Übersicht verlinkt auf beide, sobald sie gebaut sind
- [x] Personal Training (Manuel, 16.12.): vorerst nur die Übersicht `/leistungen/personal-training/`, keine Stadtseiten. Mannheim und Heidelberg im Text nennen
- [x] Fundamental Class ist Teil des Onramps: in den ersten 8 Wochen begleitend zu den normalen Kursen, dazu Zugang zu den Live Calls (Manuel, 16.12.)
- [x] Gesamttest (22.12.): 58 Seiten geprüft (Titel, Description, H1, Canonical, Sitemap, noindex, interne Links, Alt-Texte), Handy-Ansicht bei 360 und 375 px, Desktop 1280 px, Terminweg alle 10 Kombinationen mit Events, Kalender der Funnel- und Empfehlungsseiten, Formular-Prüfungen und Spamschutz, alle Weiterleitungen und `rwg_token` auf der Vercel-Vorschau. Behoben: Überlauf auf 360 px, fehlende 404-Seite, fehlende `robots.txt`, `/sitemap.xml` leitet auf `/sitemap-index.xml`
- [x] Lighthouse mobil (22.12., lokal, 8 Kernseiten): Performance 90 bis 97, Barrierefreiheit 97, Best Practices 100, SEO 100 (außer `/beratung-uebersicht/`, gewollt noindex). Kontrast Cyan Blau auf Eisblau behoben. Nach dem Go-live mit PageSpeed Insights gegenprüfen
- [ ] CCM19 (Manuel): Links im Cookie-Banner (Türkis auf Weiß, Kontrast 2,06:1) im CCM19-Design dunkler stellen, z. B. Anthrazit. Das ist der einzige verbleibende Abzug bei der Barrierefreiheit
- [x] Standard-Vorschaubild für Open Graph: Training Mannheim, `public/og/` (Manuel, 22.12.)
- [x] Echter Formularversand auf der Vorschau: Kontakt- und Physio-Formular kommen in beiden Postfächern an (Manuel, 22.12.)
