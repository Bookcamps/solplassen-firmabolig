# Sikkerhetskontroll – Solplassen bedrift

8. desember 2026. Følger nettsideverksted/metoder/SIKKERHET.md. Dette er en avgrenset kode-/konfigurasjonskontroll, ikke penetrasjonstest.

## Omfang og tiltak

- Statisk Vercel-side, ingen egen API-server, database eller innlogging. Formspree mottar kontaktopplysninger fra tilbudsskjema. Sesjonscookies/CSRF for innlogging er ikke aktuelt.
- Eksisterende Google Fonts, samtykkestyrt Meta Pixel og Cloudflare Analytics beholdt. Public pixel-/analytics-ID-er er ikke hemmeligheter. Ingen nye analyseleverandører eller samtykkepåstander.
- Vite oppgradert fra 6.4.5 til 8.4.2; Node 24 dokumentert og TypeScript strict beholdt. Lockfil og ren installasjon kontrollert. Ingen overrides eller runtimepakker lagt til. Begge audit-kjøringer 0 funn.
- Tilpasset CSP begrenser scripts, fonter, bilder, fetch og skjema til eksisterende kilder; ingen unsafe-eval/unsafe-inline for scripts. Inline CSS krever style-src unsafe-inline. Dette er en kildebasert policy, ikke en nonce-/hashbasert streng CSP.
- nosniff, referrer-policy, permissions-policy, HSTS uten subdomener/preload og framing-allowlist for Moderne Løsninger. HTTPS-domene bekreftet av hovedagent før HSTS. Vercel-headerne må kontrolleres igjen etter push.
- Skjema har eksisterende HTML-validering og dobbeltklikkvern. Ny 20-sekunders tidsgrense slipper en fastlåst sendeknapp. Timeout beviser ikke at mottaker avviste/ikke mottok; ingen automatisk retry. Reell servervalidering, leverandørens spamvern og levering er ikke testet uten Formspree-tilgang.
- Retter samtykke-regrant etter revoke, uten synlig UI-endring. LocalStorage inneholder bare samtykkevalg, ikke kontaktopplysninger. Kontaktdata brukes som FormData, ingen HTML-injeksjon. Ingen dynamisk URL fra brukerinput.
- .env/qa/buildfiler ignoreres. Ingen testendepunkt eller private rapporter i dist. Målrettet søk etter privatnøkkel-/tokenmønstre i kilde, skript og dist ga ingen treff; ikke en uttømmende hemmelighetsrevisjon. Preview får noindex; det er ikke tilgangskontroll.

## Bevis og oppfølging

Se KVALITET.md for bestått bygg, audit, HTTP/404, skjermbilder og syntetiske tester. Skjemafeil og suksess ble simulert; ingen melding sendt. Produksjonsheadere, faktisk levering, Formspree-misbruksvern og vedlikeholdsansvar må kontrolleres ved overlevering. Ingen automatisk driftsovervåking er konfigurert.

Kilder kontrollert: [Vite](https://vite.dev/guide/), [OWASP CSP](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html). Versjoner kontrollert mot npm-registret; faktiske installerte versjoner ligger i lockfilen.
