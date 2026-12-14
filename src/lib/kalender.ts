// Eingebetteter Calendly-Kalender für Terminweg und Funnel-Seiten.
// Markup und Consent-Freigabe: src/components/Kalender.astro
export type Melde = (event: string, mehr?: Record<string, unknown>) => void;

const w = window as unknown as { calendlyErlaubt?: boolean };

/** Calendly-Link mit den Kampagnen-Parametern (utm_*) der aktuellen Seite. */
export function mitKampagne(basis: string, utmContent?: string): string {
  const url = new URL(basis);
  new URLSearchParams(location.search).forEach((wert, name) => {
    if (name.startsWith('utm_')) url.searchParams.set(name, wert);
  });
  if (utmContent && !url.searchParams.has('utm_content')) url.searchParams.set('utm_content', utmContent);
  return url.href;
}

/** Bindet den Kalender an das Markup. Vor der Einwilligung bleibt der Link sichtbar. */
export function verbindeKalender(box: HTMLElement, melde: Melde) {
  const halter = box.querySelector<HTMLElement>('[data-kalender]')!;
  const links = box.querySelectorAll<HTMLAnchorElement>('[data-kalender-extern]');
  let adresse = '';
  let titel = '';

  function zeige() {
    const eingebettet = !!w.calendlyErlaubt;
    box.querySelector('[data-kalender-link]')!.classList.toggle('hidden', eingebettet);
    box.querySelector('[data-kalender-ausweich]')!.classList.toggle('hidden', !eingebettet);
    if (!eingebettet) return;
    const url = new URL(adresse);
    url.searchParams.set('embed_domain', location.hostname);
    url.searchParams.set('embed_type', 'Inline');
    // Calendly zeigt im Kopf 45 Minuten (inkl. Puffer), auf der Website steht immer 30
    url.searchParams.set('hide_event_type_details', '1');
    url.searchParams.set('primary_color', '0dc2c2');
    url.searchParams.set('text_color', '353c40');
    if (halter.querySelector('iframe')?.src === url.href) return;
    const rahmen = document.createElement('iframe');
    rahmen.src = url.href;
    rahmen.title = titel;
    rahmen.className = 'h-[1000px] w-full border border-lichtgrau';
    halter.replaceChildren(rahmen);
  }

  links.forEach((a) => a.addEventListener('click', () => melde('terminweg_kalender_extern')));
  addEventListener('calendly-erlaubt', () => {
    if (adresse) zeige();
  });

  // Rückmeldungen aus dem eingebetteten Kalender: Höhe und abgeschlossene Buchung
  addEventListener('message', (e) => {
    if (e.origin !== 'https://calendly.com') return;
    const rahmen = halter.querySelector('iframe');
    if (!rahmen || e.source !== rahmen.contentWindow) return;
    if (e.data?.event === 'calendly.page_height') {
      const hoehe = parseInt(e.data.payload?.height, 10);
      if (hoehe > 300) rahmen.style.height = `${hoehe}px`;
    }
    if (e.data?.event === 'calendly.event_scheduled') melde('terminweg_gebucht');
  });

  return (neueAdresse: string, neuerTitel: string) => {
    adresse = neueAdresse;
    titel = neuerTitel;
    links.forEach((a) => (a.href = adresse));
    zeige();
  };
}
