# Solplassen bedrift

Eksisterende informasjonsside på https://bedrift.solplassen.no/. Statisk HTML/CSS med TypeScript strict for samtykke og tilbudsskjema; Vite bygger filene. Kundens innhold og design er bevart.

Bruk Node 24 (.nvmrc) og `npm ci`. `npm run dev` starter utvikling. `npm run lint` bruker TypeScript-kompilatorens kontroller for ubrukte variabler/parametere og utilsiktet switch-fallthrough, i tillegg til strict. Dette er ikke en ESLint-kjøring. `npm run build` typekontrollerer og bygger; `npm run preview` serverer dist på 127.0.0.1:3222 med ekte lokale 404-er og de tiltenkte sikkerhetsheaderne. `npm run check:seo -- http://127.0.0.1:3222` kontrollerer rå HTML/HTTP. Uten URL sjekker kommandoen byggefiler.

`scripts/site-config.mjs` angir bekreftet domene og lokale kontrollheadere. `vercel.json` setter produksjonsheaderne; endringer må holdes like og kontrolleres på faktisk hosting. Vercel bruker statisk dist uten SPA-fallback. Preview-bygg (`VERCEL_ENV=preview` eller `SITE_NOINDEX=true`) får noindex og tom sitemap; kjør SEO-kontrollen med `--preview`. Bygg på nytt uten flagget før produksjon. Noindex beskytter ikke fortrolig innhold.

`build-meta.mjs` skriver sitemap/robots og kopierer det eksisterende delingsbildet til URL-en som metadata allerede bruker. `vite.config.ts` bevarer opprinnelig inline-CSS uten minifisering for identisk UI.

Formspree er eksisterende skjemamottaker. Google Fonts, samtykkestyrt Meta Pixel og Cloudflare Analytics er bevart. Lokale tester må avskjære skjema/analytics; reell mottakskontroll krever avtalt test. Se KVALITET.md og SIKKERHET.md for bevis og begrensninger.
