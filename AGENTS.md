# Solplassen bedrift

- Les README.md, PROSJEKT.md, STATUS.md, KVALITET.md og SIKKERHET.md før endringer. Følg nettsideverkstedets metoder/STATISK-LANDINGSSIDE.md og avgrensede leseliste.
- Bevar eksisterende design, norske tekster og én offentlig side. Nye fakta, priser, sider eller designendringer må være bestilt.
- Eksisterende stack er statisk HTML/CSS og TypeScript strict med Vite. Ingen automatisk React-/Tailwind-migrering.
- Node 24; bruk npm ci, npm run lint, npm run build og npm run check:seo. Kontroller skjult nettleser ved 390/768/1440 px og Formspree-flyten med testmottaker eller avskåret nettverk, aldri ekte kundeinnsendinger.
- Bevar lokale endringer, ignorer qa/.env og publiser ikke hemmeligheter. Verifiser Bookcamps-repo og hostingprosjekt før autorisert push.
