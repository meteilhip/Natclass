# CURRICULA.md — Country curriculum mode (v1.74.0)

Natclass plays one game per **class band** (internal `d` = 0…6). In v1.74 the child, parent or
teacher picks a country with the flag pill at the start of the class dock (or ⋯ → *Mon pays*).
The seven pills then show that country's own class names, and each pill opens the band whose
lessons match what that class is taught. The gate `node scripts/curriculum-gate.mjs` (law **CURR**)
checks every row below on every release.

## 1. Class names per country → game band

| Band `d` | Age | Africa (default) | France | Belgium (FWB) | Switzerland (HarmoS) | Italy | Spain | Canada · Québec | Canada · Ontario | United States |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 3–4 | MAT | PS–MS | M1–M2 | 1H | Infanzia | Infantil 3–4 | Maternelle 4 ans | JK | Pre-K |
| 1 | 5 | SIL | GS | M3 | 2H | 5 anni | Infantil 5 | Maternelle 5 ans | SK | K |
| 2 | 6 | CP | CP | P1 | 3H | 1ª | 1º | 1re | Gr.1 | Gr.1 |
| 3 | 7 | CE1 | CE1 | P2 | 4H | 2ª | 2º | 2e | Gr.2 | Gr.2 |
| 4 | 8 | CE2 | CE2 | P3 | 5H | 3ª | 3º | 3e | Gr.3 | Gr.3 |
| 5 | 9 | CM1 | CM1 | P4 | 6H | 4ª | 4º | 4e | Gr.4 | Gr.4 |
| 6 | 10–11 | CM2 | CM2 | P5–P6 | 7H–8H | 5ª | 5º–6º | 5e–6e | Gr.5–6 | Gr.5–6 |

How the mapping was chosen:

- **By content, not by name.** The game's bands were written around the French-style class names
  (CP, CE1…), so France lines up one-to-one. Every other country is placed by matching what its
  class learns to what the band teaches. For example, a US Grade 1 child learns numbers to 120,
  adding and subtracting within 20, and digraphs, which is band 2 (CP).
- **The last band covers the last primary year(s).** Belgium, Spain and both Canadian provinces have
  a 6th primary year. Switzerland's 8H, and the US Grade 6 (often middle school), have one too.
  These years share band 6, whose content (percentages, proportionality, volume, equations) is
  what those years teach.
- **Africa stays the default.** Existing players keep MAT→CM2 and their saved progress. Changing
  country only relabels the classes, so progress is kept.

## 2. What each class must reach (checked by the CURR gate)

| Country | Class | Band | Topics that must be reachable that year | Official anchor |
|---|---|---|---|---|
| France | CE1 | 3 | times tables 2–5 | Cycle 2 programme 2024/2025: CE1 memorises tables 2 to 5 |
| France | CE2 | 4 | tables, division, perimeter, first fractions | Cycle 2/3 programmes; *repères annuels CE2* |
| France | CM1–CM2 | 5–6 | fractions, decimals, area, proportionality, % | Cycle 3 programme; *évaluations repères CM2* |
| United States | Gr.3 | 4 | ×/÷ within 100, perimeter, **area**, **unit fractions** | CCSS 3.OA.7, 3.MD.7–8, 3.NF |
| United States | Gr.4 | 5 | fractions, decimal notation, area | CCSS 4.NF |
| United States | Gr.5–6 | 6 | volume, decimals, ratios/%, equations | CCSS 5.MD, 6.RP, 6.EE |
| Ontario | Gr.4 / Gr.5 | 5 / 6 | facts to 10×10 (Gr.4) and 12×12 (Gr.5) | Ontario Math Curriculum 2020 |
| Québec | 3e / 5e–6e | 4 / 6 | 2nd cycle: tables, division, fractions · 3rd cycle: decimals, % | PFEQ, *Progression des apprentissages* |
| Italy | 2ª / 3ª / 5ª | 3 / 4 / 6 | *tabelline* in 2ª, fractions from 3ª, decimals & % by 5ª | Indicazioni Nazionali; INVALSI grade 5 |
| Spain | 2º / 3º / 4º | 3 / 4 / 5 | tables of 2, 5, 10 in 2º, all tables in 3º, decimals and fractions to 12ths in 4º | RD 157/2022 (LOMLOE); Comunidad de Madrid annexes |
| Belgium | P2 / P5–P6 | 3 / 6 | tables, then decimals, %, volume | FWB *référentiel de mathématiques du tronc commun* |
| Switzerland | 4H / 7H–8H | 3 / 6 | tables, then decimals, %, volume | PER (Romandie) / Lehrplan 21 |

## 3. What v1.74 changed in the content to meet these anchors

The audit found three gaps. All three are fixed:

1. **Area and first fractions came one year too late.** Grade 3 in the US, 3ª in Italy and CE2 in
   France all start area and unit fractions. Both topics now open at band 4, using gentle
   first-step questions only:
   - counting the square tiles of a rug (rows × columns);
   - "1/3 of 12 sweets";
   - "which slice of the same cake is bigger, 1/2 or 1/4?".

   The full questions (triangle area, adding and simplifying fractions) stay at bands 5–6.
2. **Times tables stopped at band 4.** Ontario expects all facts to 10×10 in Grade 4 and to 12×12
   in Grade 5, and France expects tables to be known by CM1/CM2. Tables now continue:
   - band 5: mixed facts to 10×10;
   - band 6: mixed facts to 12×12.
3. **"Mon pays / My country" always asked about Cameroon.** It now asks about the chosen country:
   its continent, its capital, and one landmark (the Seine, the Alps, the Mississippi…).

The end-of-primary mock exam also takes the country's name:

| Country | Exam name |
|---|---|
| Africa | CEP / FSLC |
| France | Repères CM2 |
| Belgium | CEB |
| Switzerland | Épreuves 8H |
| Italy | INVALSI 5ª |
| Spain | Évaluation 6º (FR screen) · Year 6 diagnostic test (EN screen) |
| Québec | Épreuve 6e |
| Ontario | EQAO / OQRE 6e |
| United States | State test |

## 4. Known limits (honest list)

- **Interface languages are French and English only.** Italian and Spanish children play in French
  or English. Spanish is taught on the *World Languages Tour* island; Italian is not taught yet.
- **The geography island is about Africa** (49 countries). European and North-American children
  get their own country in *Mon pays*, but there is no Europe or Americas map game yet.
- **Decimal separator follows the language.** French screens write 2,5 and English screens write 2.5.
  An Italian or Spanish child playing in English therefore sees a decimal point, not the comma
  used at their school.
- **Money is shown as coins, not a currency.** No euro, Swiss franc or dollar symbol appears, so
  nothing is wrong for any country. Price questions just aren't localised to a currency.
- **Within band 6, the two final years are not separated.** The 5th and 6th years share one band
  (for example P5 and P6, or 5e and 6e).
- **Two recent reforms are tracked but not yet reflected.** France's new cycle-3 maths programme,
  and Italy's new *Indicazioni Nazionali* (from 2026/27), roll in year by year. The anchors above use
  what is in force in classrooms in 2026/27.
