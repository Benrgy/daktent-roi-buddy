# Architecture rules
- Keep the new-versus-used tent model as a pure function in `src/lib/tweedehandsDaktent.ts`; isolate its editable examples from both existing calculators to prevent cross-model changes.
- Export the compact Peter Penthouse CTA separately from the spotlight so articles can reuse its link and disclosure without importing promotional prices or claims.
- Keep the rental-versus-purchase calculation as a pure function in `src/lib/hurenOfKopen.ts`, separate from the existing ROI calculator, so the two models do not affect each other.
- Keep the trailer model (licence check and three cost routes) as pure functions in `src/lib/daktentAanhanger.ts`, separate from the other calculators.
- Store attributed rental and purchase example prices in `src/data/prijzen.ts` and import them into the relevant articles, so examples share one source of truth.
- Keep public route SEO, shared FAQ questions/answers and literal static article excerpts in `src/seo/routesMeta.ts`, consumed by the pages, client SEO hook and build-only Vite static-route plugin; validate route-specific canonical and JSON-LD output so browser and crawler FAQ content agree.
- Track calculator interaction and edited price fields separately from numerical inputs, so untouched defaults remain identifiable without changing calculation results.

## Bouwen en publiceren (sinds 02-12-2026)

- De site wordt gehost op GitHub Pages (daktentroicalculator.online); elke push naar
  `main` gaat via `.github/workflows/deploy.yml` live. Niet publiceren via Lovable.
- Lovable synchroniseert twee kanten op met deze repo en beheert `bun.lock`. De workflow
  draait `bun install --frozen-lockfile`, `bun run test` en `bun run build`; draai die
  lokaal vóór elke push. Voeg je een pakket toe, werk dan `bun.lock` bij.
- Statische routes worden als `slug.html` geschreven (niet `slug/index.html`), zodat
  GitHub Pages `/slug` zonder 301 naar `/slug/` serveert en de canonical klopt.

## Rode CI is een blokkade (sinds 02-12-2026)

Aanleiding: op lokaalalgarve faalde de workflow Poort van 26-11 tot 02-12-2026
op 38 pushes achter elkaar door één ontbrekend veld; de eigenaar kreeg bij elke
push een foutmail. Dit geldt voor elke sessie en elke agent in deze repo:

- **Vóór de eerste push in een sessie:** bekijk de laatste run van de
  workflow of pipeline. Staat die op rood, lees dan eerst het log en herstel of
  meld het. Nooit verder pushen op een rode stand.
- **Vóór elke push:** draai de controles die de workflow zelf draait (lint,
  tests, build). Nooit pushen met `--no-verify`.
- **Ná elke push:** wacht op de run en noem de uitslag in het verslag. Rood =
  in dezelfde beurt herstellen; pas daarna publiceren of afronden.
- **Een workflow die niet meer nodig is** meld je aan de eigenaar met het
  voorstel hem uit te zetten; laat hem niet rood doorlopen.
