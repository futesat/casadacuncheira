# ODD Tasks — content-facts fixes (fact-check corrections)

Feature: `content-facts-fixes` · Project: casadacuncheira · Repo: content-facts
Branch: `futesat/content-facts` (already a feature branch — do NOT branch again)

## Objective

Apply the fact-check corrections to the Casa da Cuncheira site content so no place
description carries false or unverified information.

## Problem

A full fact-check of the site's place descriptions (Praia de Carnota, Monte Pindo, Lira,
Ézaro, Fisterra, Monte Louro, fishing villages, restaurants) against internet sources
found **4 hard corrections** and **3 softening needs**, plus **2 optional enhancements**.
Evidence lives in engram topics `factcheck/content-facts-places`,
`factcheck/content-facts-changes`, `factcheck/content-facts-verify` (project
casadacuncheira).

## Why

Users reading the site must not be given false or unverified facts: route figures that
contradict documented sources, a navigation beacon called a lighthouse, hórreo lengths
in tension with sources, a peak attributed to the wrong municipality, an unverified
"natural pools" claim, and unattributed superlatives.

## Scope

- `src/app/contexts/LanguageContext.tsx` (2348 lines; content blocks in 7 languages:
  es, gl, en, fr, de, it, pt). All claims were located by grep in this file.
- `scripts/prerender.mjs` (583 lines; hardcoded ES prerender/SEO content — hórreo lines
  ~40, ~41, ~69 and a Valdebois line ~103 that needs NO change).
- Text-only edits. No component/CSS changes. No new i18n keys. Preserve string quoting
  (backtick template literals vs single-quoted strings with `\'` escapes).
- Line numbers in this document are anchors from a pre-edit snapshot: **locate claims by
  string content, not line number** (lines shift after edits).

## Constraints

- Update **every language block** where a claim appears (all 7 languages present in the
  file; not every claim exists in every language — update where it exists).
- Neutral professional register per language (the site's copy voice). No Rioplatense
  voseo in site copy. No AI attribution anywhere.
- Do not touch unrelated strings; do not reformat; do not "improve" neighbors.
- Conventional Commits, **one work-unit commit per task (T1–T6)**, no Co-Authored-By.

## Authorized scope

Text content corrections only, per the task list below (evidence-backed; research is
already done — no new research required). Cited sources are in engram and summarized
per task.

## Acceptance criteria

- All 6 tasks applied in every language where the claim appears.
- `scripts/prerender.mjs` hórreo lines corrected (Carnota 34 m/1768/MHA; Lira 36,53 m).
- `npm run typecheck` passes; `npm run test:i18n` passes; `npm run build` passes.
- 6 work-unit commits on `futesat/content-facts`, conventional messages.
- `git diff` review shows only the claim strings changed (no stray diffs).

## Checks (## Verification)

- typecheck: `npm run typecheck`
- i18n parity: `npm run test:i18n`
- build + prerender: `npm run build`
- e2e smoke (optional): `npm run test:e2e:smoke` — skip and record honestly if
  Playwright browsers are not installed.
- If `node_modules` is missing, run `npm ci` first and record it.

## Tasks

### T1 — Monte Pindo: route figures + O Guerreiro as legend  [pindo]

**Route figures** (hard correction — the only orphan hard data). Current site copy:
O Fieiro "unos 4,5 km (ida y vuelta) / 300 m de desnivel / 2–2,5 h"; O Pindo
"más de 600 m de desnivel / 9,5 km totales / 4–4,5 h". Locate via grep `4,5 km`,
`9,5 km`, `desnivel` inside the pindo blocks (all languages).

Replace with ranges + track advisory:
- O Fieiro: "entre 3,5 y 4,5 km según el track, unos 300 m de desnivel y 2–2,5 horas.
  Conviene consultar el track actualizado (Wikiloc o la Xunta de Galicia)."
- O Pindo: "circular larga: entre 9,5 y 16 km según la variante, entre 600 y 950 m de
  desnivel y 3,5–4,5 horas. Nivel media-alto; es imprescindible llevar agua."
  (Keep the existing "sin fuentes de agua / exposición al sol" safety note if present.)

Evidence: El Correo Gallego 30/07/2013 (Fieiro→A Moa = 3,5 km / hora y media);
Mundo Deportivo 26/07/2026 (trail O Pindo = 14–16 km circular / 850–950 m / 3–4,5 h);
La Voz 16/10/2025 (route O Fieiro→A Moa exists, no figures).

**O Guerreiro** (softening → label as legend). Current es (line ~1011):
`…Sus formaciones rocosas esculpidas por el viento y el salitre —como la mítica figura de "O Guerreiro"— han inspirado leyendas milenarias y rituales ancestrales.`
Replace `la mítica figura de "O Guerreiro"` with a legend-labeled phrasing, e.g. es:
`—como la figura de "O Guerreiro" que, según la leyenda local, es un guerrero de granito
que vigila la costa—`. Translate equivalently in the other languages.

Evidence: no source reproduces "O Guerreiro" as a documented figure (srsearch gl:
tumuli / 13th Warrior / Mad Max hits only) → present as local legend, same register as
the "Olimpo Celta".

### T2 — Hórreos: Carnota 34 m (1768, MHA) + Lira 36,53 m (2nd longest)  [lira, carnota_guide, prerender]

**Hórreo de Lira** (line ~1149 es):
`Junto a la iglesia parroquial de Santa María se encuentra el monumental Hórreo de Lira, construido entre 1779 y 1814. Con sus casi 37 metros de longitud y 22 pares de pies de piedra, rivaliza históricamente en tamaño y belleza con el famoso hórreo de Carnota.`
→ es: `…construido entre 1779 y 1814. Con sus 36,53 metros de longitud y 22 pares de
pies de piedra, es el segundo hórreo más largo del mundo, solo superado por el de Araño
(Rianxo), y una de las mayores joyas del hórreo gallego junto al de Carnota.`
(Keep "junto a la iglesia parroquial de Santa María" and the 1779–1814 dates — verified.)

**carnota_guide item 3** (line ~1232 es):
`3. Hórreo de Lira: El gemelo monumental de Carnota, con casi 37 metros de largo sustentado sobre 22 pares de pies de piedra.`
→ `…con 36,53 metros de largo sustentado sobre 22 pares de pies de piedra — el segundo
hórreo más largo del mundo.`

**Hórreo de Carnota** (carnota_guide item 2; es just above ~1232; fr/de/it/gl variants
at ~1268/1279/1290/1301 read `Monumento Nacional/Nationaldenkmal/Monumento nazionale/
Monumento nacional … (34,7 m)`):
→ es: `2. Hórreo de Carnota: Monumento Histórico-Artístico de 34 metros, levantado en
1768 por Gregorio Quintela junto a la iglesia de Santa Comba y su palomar.`
(34,7 → 34 m; Monumento Nacional → Monumento Histórico-Artístico; siglo XVIII → 1768.)

**scripts/prerender.mjs**:
- Line ~40: `<li><strong>Hórreo de Carnota:</strong> Monumento Nacional del siglo XVIII con 34.7 metros de longitud sustentado sobre 22 pares de pies.</li>`
  → `Monumento Histórico-Artístico de 34 metros, levantado en 1768, sustentado sobre 22 pares de pies.`
- Line ~41: `Su hórreo monumental de casi 37 metros y el pueblo marinero tradicional.`
  → `Su hórreo monumental de 36,53 metros — el segundo más largo del mundo — y el pueblo marinero tradicional.`
- Line ~69: `Con casi 37 metros de largo y 22 pares de pies de piedra, rivaliza históricamente en tamaño y belleza con el hórreo de Carnota.`
  → `Con 36,53 metros de largo y 22 pares de pies de piedra, es el segundo hórreo más largo del mundo, solo superado por el de Araño (Rianxo).`

Evidence: La Razón 29/08/2025 (Carnota 34 m, construido 1768 por Gregorio Quintela,
ampliado 1783 +11 pies, 22 pares, 1,90 m ancho); es-wiki Hórreo (Araño/Rianjo 37,05 m =
el más largo de Galicia; hórreo de Carnota = Monumento Histórico-Artístico, "rectoral de
Santa Comba"); El Correo Gallego 25/08/2026 (Lira 36,53 m, segundo más largo del mundo
tras Araño); gl-wiki HORREO-LIRA (1779–1814, 22 pares, estilo fisterrán/noia).

### T3 — Monte Louro: "Faro" → "Baliza"  [louro]

Line ~1322 es: `• Faro de Monte Louro: Una carretera estrecha conduce hasta el faro que
vigila la entrada de la ría, con vistas sobre la ensenada de San Francisco y las islas de
la ría.`
→ es: `• Baliza de Monte Louro: Una carretera estrecha conduce hasta la baliza de Monte
Louro, en Punta Queixal (1862, automatizada en 1949), que vigila la entrada de la ría,
con vistas sobre la ensenada de San Francisco y las islas.`
Line ~1333 gl: `• Faro de Monte Louro: Vistas excepcionais sobre a entrada da ría.`
→ `• Baliza de Monte Louro: Vistas excepcionais sobre a entrada da ría.`
HIGHLIGHTS field `Faro y Ría de Muros` → `Baliza y Ría de Muros` (wherever highlights
exist). Grep every `faro`/`farol`/`phare`/`leuchtturm`/`faro` inside the louro block and
convert the Monte Louro one to "baliza" terminology in each language (gl: baliza; en:
navigation beacon/beacon; fr: balise; de: FeUER/Peilstelle → use "Peilstelle"/"Balise";
it: balizza→"baliza"/"segnale"; pt: baliza). Keep it natural per language.

Evidence: es-wiki dedicated article "Baliza del Monte Louro" (cabo de Punta Queixal,
gestionada por la autoridad portuaria de Villagarcía de Arosa, puesta en marcha
15/07/1862, torre hexagonal de granito + casa del guardián, automatizada 1949);
es-wiki Monte Louro ("En la ladera sur del monte se encuentra la baliza del Monte Louro").
Note: OSM tags it "lighthouse" (source of the confusion), but the dedicated source says
baliza.

### T4 — Villages: A Garita attribution + As Furnas softening  [villages]

**A Garita** (line ~1672 es): `• Porto do Son: Pueblo marinero enmarcado entre calas
secretas, con el emblemático mirador de A Garita vigilando el horizonte oceánico.`
Problem: Nominatim places peak A Garita in **Ribeira** (Barbanza, 42.5424,-8.9968), NOT
Porto do Son, and "mirador de A Garita" is unconfirmed (El Correo Gallego "Miradores
famosos de O Barbanza" 03/09/2025 has 0 Garita hits).
Rule: if the same list already has its own Monte Tahúme bullet (Tahúme IS a verified
peak in Porto do Son), do NOT duplicate it — replace the Garita clause with a neutral
phrase (es: `con el horizonte oceánico y la Sierra de O Barbanza de telón de fondo`) or
re-attribute A Garita as `la cumbre de A Garita, en la Sierra de O Barbanza`; otherwise
the verified Monte Tahúme may take the slot. Apply the same decision in all 7 languages
(es ~1672, gl ~1684, en ~1700, fr ~1714, de ~1728, it ~1742, pt ~1756).

**As Furnas** (line ~1678 es): `Más al norte, las piscinas naturales de As Furnas
esculpidas por el oleaje en la roca viva completan una costa de belleza sobrecogedora.`
Problem: "playa de As Furnas" confirmed (La Voz 19/08/2024) but "piscinas naturales"
unconfirmed.
→ es: `Más al norte, la playa y las calas de As Furnas, esculpidas por el oleaje,
completan una costa de belleza sobrecogedora.` (drop "piscinas naturales … roca viva").
All 7 languages (~1678/1692/1706/1720/1734/1748/1762).

**Pedra da Rá** (lines ~1676/1690/1704/1718/1732/1746/1760): VERIFIED ✓ — do NOT
change (El Correo Gallego 03/09/2025 confirms the mirador and the Ons/Cíes/Sálvora/Os
Fornos view).

Evidence: Nominatim (A Garita peak, Ribeira); CG "Miradores famosos de O Barbanza"
(03/09/2025); La Voz 19/08/2024 (rescate en la playa de As Furnas, Corrubedo).

### T5 — Ézaro: attribute "única cascada" + soften 28% ramp  [ezaro, carnota_guide]

**"Única cascada"** (ezaro SUMMARY/LONGDESC ~line 1400s, carnota_guide item 6, possibly
sunset): the claim is the standard official one → **attribute it once in the ezaro
LONGDESC** (first occurrence): es `…la única cascada de la Península Ibérica donde un
río (el Xallas) se precipita directamente al océano Atlántico, según la Xunta de Galicia
y el Concello de Dumbría.` Leave the short SUMMARY/guide occurrences as-is (teasers).
The 40 m drop stays ✓ (gl-wiki FERVENZA-EZARO: "salta una caída de 40 m").

**Miradoiro ramp** (line ~1413 es): `• Miradoiro do Ézaro: Situado en lo alto de la
montaña (acceso por carretera de 1.8 km con rampas del 28% famosas en la Vuelta a
España). Desde arriba…`
→ es: `• Miradoiro do Ézaro: Situado en lo alto de la montaña, al final de una
carretera de 1,8 km con rampas que superan el 20% en algunos tramos. Desde arriba…`
(drop "famosas en la Vuelta a España" — unconfirmed; keep the rest of the sentence).
All 7 languages (~1413/1421/1429/1437/1442/1447/1452).

Evidence: gl-wiki FERVENZA-EZARO (40 m; último tramo 155 m desnivel); Miradoiro do
Ézaro exists on DP-2308 (CG 10/10/2026, ampliación); 28%/Vuelta unconfirmed; "única
cascada" = official Xunta/Dumbría claim → attribute.

### T6 (optional enhancements) — Landua address + Os Miñarzos wording  [desc, lira]

**Landua** (line ~1982 es; also gl ~1983, fr ~1985, pt ~1988 — check en/de/it):
`Referencia indiscutible de la alta cocina en la zona, galardonado con 1 Sol Repsol y
recomendado en la Guía Michelin. Menú degustación de autor, íntimo y de temporada al pie
del Monte Pindo.`
→ append the address: `…al pie del Monte Pindo, en O Fieiro (Mazaricos).` (equivalent in
each language).

**Os Miñarzos** (line ~1142 es):
`Lira fue pionera en Galicia al impulsar la creación de la Reserva Marina de Interés
Pesquero "Os Miñarzos", un modelo ejemplar de protección marina y pesca responsable.`
→ es: `Lira fue pionera al impulsar la creación de la Reserva Marina de Interés
Pesquero "Os Miñarzos", la primera de estas características de la costa atlántica
peninsular y un modelo ejemplar de cogestión entre la comunidad pesquera y la
conservación.` (all languages where it appears).

Evidence: El Español 18/03/2025 ("Landua (Mazaricos)… 1 Sol Repsol y reconocido por la
Guía Michelin… O Fieiro s/n, 15258"); Adiante Galicia 05/03/2022 (Sol Repsol 2022);
Diario de Santiago 25/07/2026 (conselleira Marta Villaverde: "Os Miñarzos fue la primera
reserva marina de interés pesquero de la costa atlántica peninsular… modelo pionero de
cogestión").

## Route declaration

Route: **delegated direct** (one bounded writer). Triggers fired: preparation (reading
the 2348-line LanguageContext.tsx across 7 languages to prepare writes), writer (2
non-trivial files: LanguageContext.tsx + prerender.mjs), long-session backstop.

## Progress

- [x] T1 — Monte Pindo routes + O Guerreiro (7 languages route figures rewritten as ranges + track advisory; O Guerreiro labeled as legend — es-only claim; typecheck ✅ / test:i18n ✅ 302 keys parity)
- [x] T2 — Hórreos Carnota/Lira (+ prerender.mjs) (Lira 36,53 m/segundo más largo en las 7 longDesc; Carnota 34 m/1768/Gregorio Quintela en es/fr/de/it/pt; gl guide es lista sin cifras; prerender líneas 40/41/69 corregidas; typecheck ✅ / test:i18n ✅)
- [x] T3 — Monte Louro baliza (7 longDesc bullets faro→baliza/balise/Peilstelle/beacon; h3 highlights convertido en los 7 idiomas; extra: carnota_guide item 7 es "faro panorámico"→"baliza panorámica"; typecheck ✅ / test:i18n ✅)
- [x] T4 — Villages: A Garita + As Furnas (las 7 listas ya tenían bullet Monte Tahúme → frase neutra "horizonte oceánico / Sierra de O Barbanza" sin duplicar; As Furnas: piscinas naturales→playa y calas en los 7 idiomas; Pedra da Rá intacta; typecheck ✅ / test:i18n ✅)
- [x] T5 — Ézaro attribution + ramp (atribución "según la Xunta de Galicia y el Concello de Dumbría" añadida una vez en cada ezaro LONGDESC (7 idiomas); rampas 28%/Vuelta → "superan el/los 20%" en los 7 miradoiro bullets, 1,8 km conservado; 40 m intacto; typecheck ✅ / test:i18n ✅)
- [x] T6 — Landua address + Miñarzos wording (dirección "en O Fieiro (Mazaricos)" añadida en los 7 idiomas de gastronomy.landua.desc; Miñarzos: primera de su costa atlántica peninsular + cogestión en es longDesc completo, gl/en condensados; fr/de/it/pt solo nombran la reserva sin el claim completo → sin tocar; typecheck ✅ / test:i18n ✅)
- [x] Final: typecheck + test:i18n + build green; diff review (typecheck ✅ tras T1–T6; test:i18n ✅ 302 keys × 7 idiomas tras cada task; build ✅ exit 0, 14 rutas prerenderizadas)

## Verification evidence

- npm ci: node_modules faltaba → instalado (exit 0).
- typecheck (`npm run typecheck`): exit 0 tras T1, T2, T3, T4, T5 y T6.
- test:i18n (`npm run test:i18n`): "✅ All 302 translation keys have 100% parity across all 7 languages" tras cada task.
- build (`npm run build`): exit 0; "✅ All routes successfully prerendered for static SEO hosting!" (14 rutas).
- Commits: T1 `1ded12d` · T2 `9723334` · T3 `cdbc292` · T4 `9bb426c` · T5 `353b799` · T6 = último commit de la rama (`fix(content): add Landua address and upgrade Os Miñarzos reserve wording`; amendido con esta actualización de evidencia, por lo que su SHA final figura en `git log`, no aquí).
- Desviaciones: O Guerreiro solo existe en es (no forzado al resto); gl carnota_guide es lista sin cifras (T2); carnota_guide item 7 es "faro panorámico"→"baliza panorámica" (extra T3, misma claim de Monte Louro); T4 → frase neutra porque las 7 listas ya tenían bullet Monte Tahúme; Miñarzos claim completo solo en es, condensado en gl/en, fr/de/it/pt solo nombran la reserva; e2e smoke no ejecutado (texto-only, cubierto por build).

## Next step

Slice complete (T1-T6, 6 commits over `eef814f`). RDD off-path: independent verifier running; on return -> gate + close. Final delivery (PR/merge) is the user's decision under ordinary repository policy.

## RDD / review outcome (parent, 2026-12-09)

- Assess slice (base `eef814f`, committed-only): `gentle-ai.review-assessment/v1` -> risk **high**, reason `unassessable` - runtime not eligible for immutable receipt review (opencode v2.4.6, stable 2.x, without the managed V2 plugin relay declaration); review_due **true** (high_risk).
- Preflight STATUS (contract v2, next-transition): refusal `gentle-ai.review-integration.failure/v2` -> code `immutable_review_transport_unsupported`, next_action `stop`.
- Routing: START/STATUS refused -> **RDD off path** -> tier high/unassessable -> writer self-verification + parent spot check (`npm run typecheck` -> EXIT:0) + **independent verifier** (fresh worker).
- Per-task outcome: T1-T6 share the same runtime-level refusal (deterministic, diff-independent). Outcome: **unavailable** -> off-path verification.
- Exit note: `gentle-ai review mode disable --scope clone --cwd <repo>` would silence RDD for this clone (user's decision; never toggled automatically).

## Independent verification (parent, 2026-12-09)

Independent verifier (fresh worker, RDD off-path tier high/unassessable): **overall pass-with-notes**, status success.
- Per-task: T1-T6 all PASS (string-level inspection; every correction landed in all languages where the claim exists; all hunks map 1:1 to task regions; zero strays).
- Checks re-run independently: typecheck exit 0; test:i18n exit 0 (302 keys, 100% parity across 7 languages); build exit 0 (14 routes prerendered).
- Diff hygiene: 3 allowed files only (LanguageContext.tsx, prerender.mjs, this doc); nothing staged; `.atl/*` unstaged pre-existing; 6 conventional commits, no Co-Authored-By.
- Deviations: all 7 writer-claimed deviations confirmed against the code.
- Cosmetic notes (accepted): (a) fr/de/it T2 guide items keep the official designation "Monumento Histórico-Artístico" untranslated (proper name, defensible); (b) this doc carried the post-T6 evidence + RDD additions unstaged until the closing docs commit.

## Follow-up (parent, post-slice)

Cosmetic fix authorized by the user after the old-vs-new inventory: the **fr** guide item 2 (Hórreo de Carnota) kept a Spanish fragment inside the French chain ("levantado en 1768 junto a la iglesia de Santa Comba"; de/it/pt had translated the complement). Corrected to "élevé en 1768 près de l'église Santa Comba" in `src/app/contexts/LanguageContext.tsx`, keeping the official designation "Monumento Histórico-Artístico" untranslated (proper name; verifier cosmetic note (a)). Follow-up commit (referenced by message to avoid circularity): fix(i18n): translate the Spanish fragment in the French Carnota granary guide item.

Follow-up RDD outcome + verification: assess (base `af63289`, committed-only) -> `unassessable` / risk high / review_due true (runtime-level refusal, opencode v2.4.6 without the managed V2 plugin relay declaration) -> STATUS preflight (contract v2) refuses `immutable_review_transport_unsupported` (next_action stop) -> **RDD off-path tier high** -> parent self-verification (`npm run typecheck`: exit 0; `npm run test:i18n`: exit 0, 302 keys 100% parity) + **independent verifier** (fresh read-only worker): **pass, no notes** — string landed exactly once inside the fr block (line 1268), zero residuals of the Spanish fragment outside the legitimate es original (line 1231), commit touches exactly 2 files with no strays, `.atl/*` unstaged, and typecheck / test:i18n / build all exit 0 (direct exit-code capture).

## Delivery (parent, 2026-12-09)

User-authorized delivery. `futesat/content-facts` (fb7ce62, 9 commits over eef814f) fast-forward merged into `develop` in the main worktree (/home/futesat/work/me/casadacuncheira). Gate green on develop: typecheck, test:i18n (302 keys, 7 languages), build (14 routes) - worktree node_modules was incomplete (tsc missing), fixed with npm ci before the gate. `main` fast-forwarded to develop twice (slice, then release). Release 1.0.0: npm version 1.0.0 (package.json + package-lock.json) -> commit 2f33209 "chore(release): 1.0.0" -> annotated tag v1.0.0. Pushed origin: develop, main, futesat/content-facts (new branch), tag v1.0.0. GitHub release v1.0.0 created with the content-accuracy summary. deploy.yml triggers the production deploy + quality gate on push to main.

## E2E stabilization (follow-up 2, parent, 2026-12-10)

Two E2E suite fixes unblocking the production deploy gate. The crawler had been red since its first run on main (18/11) and kept the same shape in the 2026-12-09 release run: pre-existing, not introduced by the content slice.

- **Fix 1 - crawler.spec.ts**: stub the third-party AvaiBook iframe with `page.route('**://www.avaibook.com/**', ...)` fulfilling a 200 empty HTML document before the crawl loop. AvaiBook's WAF answers CI/datacenter runners with 403 + `X-Frame-Options: SAMEORIGIN`, which the console-error check flagged as a site defect ("Crawler detected 1 issue(s) across 16 pages"). The stub cuts the noise at the network layer - the bare 403 console error carries no URL, so a console allowlist could not catch it reliably - while all 7 crawler checks still validate our own routes.
- **Fix 2 - booking.spec.ts**: the floating-button test fired a single synthetic scroll + 500 ms wait, racing the component's mount-time scroll listener on slow WebKit builds (flaky: webkit/mobile-safari initial failures, retry always passed). Replaced with `expect.poll` re-asserting the scroll position and re-firing the event until the button mounts (10 s timeout).

Local verification (orca workspace, chromium only): typecheck RC 0; test:i18n 302 keys 100% parity; build 14 routes prerendered; `npx playwright test tests/e2e/crawler.spec.ts tests/e2e/booking.spec.ts --project=chromium` -> 6/6 passed (crawler 3.0 s, floating-button 2.6 s). WebKit/mobile-safari delegated to the CI gate: the local browser cache lacked the system libs `libevent-2.1-7t64` + `libavif16` (no passwordless sudo); CI installs its own browsers and dependencies.

Delivery cadence: this branch replays onto `develop` (rebase over the release/docs commits `2f33209` / `fa75923`), FF-merges into develop, main synced, single push -> one workflow run -> gate green -> Pages deploy.
