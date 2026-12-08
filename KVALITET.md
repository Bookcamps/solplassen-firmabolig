# Kvalitetskontroll – 8. desember 2026

Baseline: Bookcamps/solplassen-firmabolig 63f28c0. Node 24.23.0, TypeScript 7.0.2, Vite 8.4.2. Eksisterende statisk HTML leverer allerede tekst og lenker uten JavaScript.

| Kontroll | Resultat |
| --- | --- |
| Ren npm ci, npm run lint, npm run build | Bestått; strict typekontroll inngår i bygg. Lint er kompilatorens noUnused/noFallthrough-kontroller, ikke ESLint. |
| npm audit og npm audit --omit=dev | 0 kjente funn; ikke en full sikkerhetsrevisjon. |
| check:seo på produksjonsfiler og HTTP localhost:3222 | Bestått: én H1, norsk språk, synlig innhold, canonical, beskrivelse, sitemap/robots, alle lokale HTML-ressurser og delingsbilde. Ukjent URL, .env og .git/config gir 404; tiltenkte headere finnes. |
| SITE_NOINDEX=true bygg og check:seo --preview | Bestått: noindex og tom sitemap. Produksjon bygd på nytt etterpå. |
| Skjult Chrome ved 390/768/1440 px | Tre fullsidebilder byte-identiske med baseline, samme tekst og lenker, ingen horisontal overflow eller uventede JS-/konsollfeil. |
| Skjema og samtykke, tre skjermbredder | Ugyldig skjema sender ikke; syntetisk HTTP500 gir eksisterende feilmelding; ny innsending med simulert200 gir eksisterende takk. Meta lastes først etter samtykke, trekkes tilbake og gis på nytt uten dobbel lasting. |
| Visuell inspeksjon | Mobil og desktop inspisert, uendret oppsett og bilder. |

Bevis i ignorert qa/: baseline/, 3221-*.png (før), 3222-*.png (etter), verify.mjs og result.json. Analytics/Meta/Formspree er avskåret og simulert i nettlesertesten; ingen ekte henvendelse eller sporingshendelse sendt. Google Fonts lastes normalt. Vite8 minifiserte opprinnelig inline-CSS og ga små pikselforskjeller; cssMinify:false løste dette uten kilde-CSS-endring. Testoppsettet fikk isolerte nettleserkontekster per skjermbredde for å unngå at samtykke ble gjenbrukt mellom scenarier.

Ikke bekreftet: faktisk Formspree/e-postlevering, fysisk telefon, full manuell tilgjengelighetsrevisjon, Lighthouse/feltmålinger, Search Console og endelig Vercel-oppførsel etter push. Lokale headere og 404 beviser ikke at hostingkonfigurasjonen er tatt i bruk. Ingen nye sider, kundepåstander, bilder eller visuell design er lagt til.

## Hovedagentens produksjonskontroll

Etter push103244d: node scripts/check-seo.mjs https://bedrift.solplassen.no bestod. Lighthouse mobil på offentlig domene:96/97/100/100 (ytelse/tilgjengelighet/beste praksis/SEO), LCP2,6s, CLS0,003. Rapport qa/lighthouse-production.json. Eksisterende fargekontrast og bilderessurser har forbedringspotensial, men det er ikke gjort designendringer. Laboratoriemåling, ikke feltdata. Ekte Formspree-levering er ikke testet.
