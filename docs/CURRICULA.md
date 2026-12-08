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


## 1b. French- and English-speaking Africa and Europe (v1.78)

Each country shows its OWN class names on the class pills, mapped by content to the game bands. African systems start primary at age 6, so the first primary year is band 1 (like Cameroon's SIL / Primary 1). England, Ireland and Malta start formal school earlier, so they are mapped like France (Reception / Senior Infants / Kindergarten 2 = band 1). Systems with a 7- or 8-year primary (Uganda, Tanzania, South Africa, Zambia, Zimbabwe, Botswana, Malawi) fold the last years into band 6 (e.g. "P6–P7", "Std6–8").

| Country | Curriculum framework | Classes (band 0 → 6) | End of primary |
|---|---|---|---|
| 🇨🇮 Côte d’Ivoire | MENA · Programmes éducatifs (APC) | Mat. · CP1 · CP2 · CE1 · CE2 · CM1 · CM2 | CEPE |
| 🇸🇳 Sénégal | MEN · Curriculum de l’éducation de base (CEB) | Mat. · CI · CP · CE1 · CE2 · CM1 · CM2 | CFEE |
| 🇨🇩 RD Congo (Kinshasa) | MEPST · Programme national de l’enseignement primaire | Mat. · 1re · 2e · 3e · 4e · 5e · 6e | ENAFEP |
| 🇨🇬 Congo (Brazzaville) | MEPSA · Programmes de l’enseignement primaire | Mat. · CP1 · CP2 · CE1 · CE2 · CM1 · CM2 | CEPE |
| 🇬🇦 Gabon | MEN · Programmes du primaire (APC) | Mat. · CP1 · CP2 · CE1 · CE2 · CM1 · CM2 | CEP |
| 🇧🇯 Bénin | MEMP · Programmes d’études (APC) | Mat. · CI · CP · CE1 · CE2 · CM1 · CM2 | CEP |
| 🇹🇬 Togo | MEPSTA · Programmes de l’enseignement primaire | Mat. · CP1 · CP2 · CE1 · CE2 · CM1 · CM2 | CEPD |
| 🇧🇫 Burkina Faso | MENAPLN · Curricula de l’enseignement de base | Mat. · CP1 · CP2 · CE1 · CE2 · CM1 · CM2 | CEP |
| 🇬🇳 Guinée | MENA · Programmes de l’enseignement élémentaire | Mat. · CP1 · CP2 · CE1 · CE2 · CM1 · CM2 | CEE |
| 🇳🇪 Niger | MEN · Curriculum de l’enseignement de base | Mat. · CI · CP · CE1 · CE2 · CM1 · CM2 | CFEPD |
| 🇹🇩 Tchad | MENPC · Programmes de l’enseignement primaire | Mat. · CP1 · CP2 · CE1 · CE2 · CM1 · CM2 | CEP |
| 🇳🇬 Nigeria | NERDC · 9-Year Basic Education Curriculum | Nur. · Pry 1 · Pry 2 · Pry 3 · Pry 4 · Pry 5 · Pry 6 | FSLC / Common Entrance |
| 🇬🇭 Ghana | NaCCA · Standards-Based Curriculum (2019) | KG · B1 · B2 · B3 · B4 · B5 · B6 | Évaluation B6 |
| 🇰🇪 Kenya | KICD · Competency-Based Curriculum (CBC) | PP1–PP2 · Gr.1 · Gr.2 · Gr.3 · Gr.4 · Gr.5 · Gr.6 | KPSEA |
| 🇺🇬 Ouganda | NCDC · Primary curriculum | Nur. · P1 · P2 · P3 · P4 · P5 · P6–P7 | PLE |
| 🇹🇿 Tanzanie | TIE · Primary curriculum | Pre-pr. · Std 1 · Std 2 · Std 3 · Std 4 · Std 5 · Std 6–7 | PSLE |
| 🇷🇼 Rwanda | REB · Competence-Based Curriculum | Nur. · P1 · P2 · P3 · P4 · P5 · P6 | PLE |
| 🇿🇦 Afrique du Sud | CAPS · Department of Basic Education | Gr.R · Gr.1 · Gr.2 · Gr.3 · Gr.4 · Gr.5 · Gr.6–7 | Évaluation systémique |
| 🇿🇲 Zambie | CDC · Zambia Education Curriculum Framework | ECE · Gr.1 · Gr.2 · Gr.3 · Gr.4 · Gr.5 · Gr.6–7 | Examen Grade 7 |
| 🇿🇼 Zimbabwe | MoPSE · Competence-Based Curriculum | ECD · Gr.1 · Gr.2 · Gr.3 · Gr.4 · Gr.5 · Gr.6–7 | Examen ZIMSEC Grade 7 |
| 🇲🇼 Malawi | MoE · Primary curriculum | ECD · Std 1 · Std 2 · Std 3 · Std 4 · Std 5 · Std6–8 | PSLCE |
| 🇸🇱 Sierra Leone | MBSSE · Basic Education curriculum | Nur. · Cl.1 · Cl.2 · Cl.3 · Cl.4 · Cl.5 · Cl.6 | NPSE |
| 🇬🇲 Gambie | MoBSE · Basic Education curriculum | ECD · Gr.1 · Gr.2 · Gr.3 · Gr.4 · Gr.5 · Gr.6 | NAT |
| 🇧🇼 Botswana | MoBE · Primary curriculum | Pre-pr. · Std 1 · Std 2 · Std 3 · Std 4 · Std 5 · Std 6–7 | PSLE |
| 🇲🇺 Maurice | NCF · Nine-Year Continuous Basic Education | Pre-pr. · Gr.1 · Gr.2 · Gr.3 · Gr.4 · Gr.5 · Gr.6 | PSAC |
| 🇱🇺 Luxembourg | Plan d’études de l’enseignement fondamental | C1 · C2.1 · C2.2 · C3.1 · C3.2 · C4.1 · C4.2 | Orientation 4.2 |
| 🇬🇧 Royaume-Uni (Angleterre) | National Curriculum in England (2014) | Nursery · Recep. · Y1 · Y2 · Y3 · Y4 · Y5–6 | SATs KS2 |
| 🇮🇪 Irlande | Primary Curriculum Framework (NCCA, 2023) | Jr Inf. · Sr Inf. · 1st · 2nd · 3rd · 4th · 5th–6th | Tests standardisés 6th |
| 🇲🇹 Malte | Learning Outcomes Framework (MEYR) | KG1 · KG2 · Yr1 · Yr2 · Yr3 · Yr4 · Yr5–6 | Benchmark fin du primaire |

The CURR gate checks a sample of these countries' classes against the maths their framework sets that year (section 2).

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
