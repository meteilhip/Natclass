# D2 + D3 Design — Unique mechanics per class (D2) and varied rounds per activity (D3)

Owner decisions D2/D3, approved Dec 5, 2026 (recorded in the goal file). This document is
the programme spec. Status column: **BUILT** = shipped in v1.69.0 (branch
`feat/natclass-d1-d2-d3`), **SPEC** = designed here, to be built in later tranches.

Rules that govern every line below:

- **D2**: every class's version of an island is a genuinely different game. The same
  mechanic with new content, numbers or skins counts as the SAME game and is forbidden.
  A "different game" means a different core interaction (tap-select, drag-sort,
  drag-build, trace, speak, listen-and-repeat, time/race, aim-and-launch, memory,
  simulate-and-observe…) **and** a different cognitive task.
- **D3**: inside one activity, the 5 rounds rotate their mechanic (a per-zone round
  plan) — never 5 rounds of the identical mini-game.
- **Learning design** (owner, binding): teach step-by-step assuming zero knowledge,
  visual arrows/demos, slow simulation, exercises until pass, sum-up at the end of
  each island, final game per class, final exam per class. No repetition whatsoever.
- **Fluidity**: transform/opacity animation only, one shared rAF loop per scene where
  possible, hard caps on live objects, works on low-end phones at 390px (and the
  250px test law). Performance regressions are failures.
- Benchmarks are for quality and age-fit only (mechanics, pacing, teaching order) —
  implemented in Natclass's own original way; no copied art, text or characters.
  Anchors: Khan Academy Kids (KAK), Duolingo ABC (DABC), Lingokids (LK), ST Math
  (STM — visual puzzles, animated consequences), DragonBox (DB — drag-manipulate
  algebra), Toca Boca Lab (TBL — experiment simulation), Endless Numbers (EN),
  Mussila (MU — listen/identify music), ScratchJr (SJ — block sequencing),
  Blooket pattern (BL — same skill, rotating game modes).

Classes: MAT (d0), SIL (d1), CP (d2), CE1 (d3), CE2 (d4), CM1 (d5), CM2 (d6).
Bands below: **Y** = MAT+SIL, **M** = CP+CE1, **O** = CE2+CM1+CM2, split further
where the menu already differs per class.

---

## Part 1 — D2 matrix, island by island

### 1. bubbles — Bubble Lagoon (counting, sums)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Pop floating bubbles to count/catch a kind | Keep: tap-pop counting is the right first mechanic (big targets, instant feedback) | KAK tap-and-count | OK |
| M | Same pop mechanic, colours + sums | **Net scoop**: drag a net through the water to scoop ONLY the target kind/colour; wrong catches shake off | EN drag-to-collect | SPEC |
| O (CE2) | Pop sums / mystery number | Keep pop for sums; mystery-number dive stays CE2's algebraic select | DB inverse thinking | OK |
| O (CM1/CM2) | Same pop mechanic, bigger numbers | **Bubble Sorting — drag-sort numbered bubbles into rule tanks (even/odd; CM2 alternates multiples of 3)** | STM sort-by-rule puzzles | **BUILT v1.69** |

### 2. orchard — Momo's Orchard (count, add, multiply, share)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Drag/tap fruit into one basket to count | Keep: drag-to-basket counting | KAK | OK |
| M | Same drag into 2 baskets (add), equal groups (mult) | **Fruit scales**: balance a scale — put fruit on both pans until it levels (addition as balance) | DB balance model | SPEC |
| O | Same drag (share, fractions harvest separate) | **Orchard delivery**: pack crates to fill an order card (mixed operations, carry-over crates of 10) | LK real-world tasks | SPEC |

### 3. river — Fela's River (phonics, syllables, rhymes)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Frog leaps on lily pads to pick the syllable | Keep for MAT/SIL (ABC singing + first leaps) | DABC letter tracing/songs | OK |
| M | Same leap mechanic for blending | **Stepping-stone builder**: drag syllable stones into the river to BUILD the word bridge, then Fela crosses | SJ sequencing | SPEC |
| O | Same leap mechanic, longer words | **Rhyme rapids**: ride the current — steer Fela left/right to catch the rhyming word family before the waterfall | BL mode rotation | SPEC |

### 4. parrot — Coco the Parrot (listening, pronunciation, reading aloud)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Listen & tap (magic ear) | Keep: audio-first identification | LK native audio | OK |
| M | Repeat on the mic, read with Coco | **Echo canyon**: Coco says a word/phrase; the child repeats; the echo visualises loudness/length as a growing wave to match | ELSA-style visual feedback (own way) | SPEC |
| O | Tongue twisters on the mic | **Radio Coco**: record a mini radio show — read a script aloud in parts, hear it played back as one show | LK audiobooks | SPEC |

### 5. music — Music Island (xylophone, songs, melody, rhythm)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Free xylophone, first song | Keep: free play + echo | MU Learn path | OK |
| M | Repeat the melody (Simon) | **Drum machine steps**: build a rhythm by placing beats on a step grid, play it back, fix it | MU Create path | SPEC |
| O | Rhythm reading | **Conductor**: conduct the band — tap the beat on the conductor's pulse; band speeds/slows with you; read the score line while playing | MU notation matching | SPEC |

### 6. chess — Chess Island (pieces and moves)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Tap the squares the pawn/rook can reach | Keep: move-discovery tapping | STM visual puzzles | OK |
| M | Same tap-reach for bishop/knight | **Path drawing**: DRAW the knight's tour path with a finger across the board | — (trace interaction) | SPEC |
| O | Same tap-reach, queen/king mix | **Mini-duels**: 6-piece puzzles vs the robot — capture the flag piece in N moves (AI-measured, per owner rule) | Chess-kids puzzles | SPEC |

### 7. paint — Zara's Studio (colours, shapes, fractions)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Colour the zebra, colour lab | Keep: tap-to-colour + predict-mix lab | TBL predict-observe | OK |
| M | Shapes colouring | **Symmetry mirror**: paint one half; a mirror line reflects it; complete patterns by painting the missing half | KAK pattern play | SPEC |
| O | Fraction colouring | **Fraction bakery**: slice cakes/pizzas by dragging the knife to cut exact fractions, serve orders | DB fraction models | SPEC |

### 8. splash — Science Lab (observe, hypothesis, density, volcano)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Watch & answer | Keep: slow simulation + questions | TBL | OK |
| M | Scientist mode (predict → test) | Keep: predict-observe-explain is already a distinct mechanic | TBL | OK |
| O | Archimedes density lab, volcano reaction | **Build-a-boat**: shape clay boats by dragging, load coins until it sinks — displacement experiment | MEL Science app style | SPEC |

### 9. garden — Botanical Garden (grow, plant doctor, photosynthesis)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Grow it (water/sun steps) | Keep: care-sequence tapping | KAK care play | OK |
| M | Plant doctor (diagnose by symptom) | **Time-lapse gardener**: drag the sun/clouds across a week timeline and watch the plant react day by day | TBL simulation | SPEC |
| O | Photosynthesis lab | **Ecosystem tank**: balance light/water/CO₂ sliders and keep the plant alive 30 virtual days | MEL simulation | SPEC |

### 10. safari — Safari Atlas (Africa geography, 49 countries)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y/M | Tap the named country on the map | Keep for young: locate-and-tap with passport stamps | KAK maps | OK |
| O | Capitals quiz (same tap) | **Puzzle continent**: drag country shapes into the blank continent silhouette (jigsaw geography); capitals become capital-city pin drops | — (jigsaw interaction) | SPEC |

### 11. pets — Pet Corner (care for puppy/kitten/bunny)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| All | Care sequences per pet | Differentiate by pet AGE, not class reskin: Y = feed/wash taps; M = care schedule (order the day's care cards); O = vet clinic (measure, weigh, dose by chart) | LK care play → real-world task | SPEC |

### 12. theatre — Theatre (stories)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Watch/listen story + questions | Keep: story-first | LK audiobooks | OK |
| M | Same | **Puppet stage**: drag characters onto the stage to act the next scene, then the story continues | Toontastic story arcs (own way) | SPEC |
| O | Same | **Choose the ending**: branch the story at decision points; a final "retell it" recording | Toontastic arcs | SPEC |

### 13. builder — Builder Island (house, rocket, bridge, robot, boat, circuit)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Drag pieces to complete the picture | Keep: drag-build silhouettes | SJ | OK |
| M | Same drag-build, harder models | **Measure twice**: measure pieces with a ruler tool before placing (lengths in cm) | DB measurement | SPEC |
| O | Circuit chapter exists | **Circuit lab as the O-game**: wire batteries/bulbs/switches on a free board; the bulb lights only when the loop is right | TBL circuits | SPEC (promote circuit to the main O mechanic) |

### 14. seek — Seek & Find (hidden objects, memory vs robot, logic patterns)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Tap hidden objects in a scene | Keep: visual hunt | KAK | OK |
| M | Memory vs Robot | Keep: memory duel vs AI (owner's AI-measure rule) | BL | OK |
| O | Logic patterns | **Code-breaker**: deduce the hidden pattern from clues (Mastermind-style, numbers/colours) | STM deduction | SPEC |

### 15. griot — Griot Tales (oral tradition, stories & morals)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y/M | Listen & answer | Keep young: listen-first | LK audiobooks | OK |
| O | Same | **Story chain**: each child-tap adds the next story beat from picture cards; the griot narrates the chain back | Toontastic arcs | SPEC |

### 16. words — Word Island (first letter, spelling, bee, word search, duel, prefixes)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | First letter tap | Keep | DABC | OK |
| M | Spell by tapping letters; word search | **Letter tiles drag**: drag letter tiles onto a train/track to build the word in order | Teach-Your-Monster phonics play | SPEC |
| O | Spelling duel vs robot, prefix factory | Keep duel (AI-measured); prefix factory becomes **word surgery**: drag prefixes/suffixes onto root words on an operating table | Spelling-Shed leagues | SPEC (surgery reskin = new interaction: snap-on morphology) |

### 17. puzzle — Puzzle Island (shapes, jigsaws, crossword)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Magic shapes insertion | Keep: shape sorter | KAK | OK |
| M | Picture jigsaws (drag pieces) | Keep: jigsaw is its own mechanic | — | OK |
| O | Crossword junior | **Tangram studio**: build the pictured animal/object from 7 tangram pieces (rotate by drag) | STM spatial puzzles | SPEC |

### 18. create — Creation Studio (free painting, code with Momo, cartoon, pixel-art)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y | Free painting | Keep: open creation | SJ open creation | OK |
| M | Code with Momo (block sequencing) | Keep: block code is distinct | SJ | OK |
| O | Pixel-art coordinates, cartoon maker | **Animate it**: draw 3 frames and play them as a flip-book animation with onion-skin ghost | Toontastic/FlipaClip pattern (own way) | SPEC |

### 19. themes — Theme Park (mixed review chapters)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| All | Mixed quiz chapters | **Board-game tour**: a dice board around the park; each square is a different island's mini-mechanic (the D3 rotation idea at island scale) | BL mode rotation | SPEC |

### 20. mathlab — Math Lab (animated lessons, math duel vs robot)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| All | Lessons + duel | Keep: lessons teach step-by-step (owner rule), duel measures vs AI. Differentiate duel by class: Y/M = number bonds race; O = multi-step problem race with working shown | DB + BL | SPEC (duel variants) |

### 21. market — Market (money, buying/selling)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y/M | Quiz-style chapters | **Shopkeeper**: drag coins/notes to pay exact amounts; the till shows change to check | LK real-world tasks | SPEC |
| O | Same | **My stall**: price items, serve customers, make change, count the day's earnings | Monopoly-Jr money handling | SPEC |

### 22. academy — Academy & Exams (revision, quiz battle)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| All | Revision quizzes + battle | Keep: this island IS the sum-up/exam layer (owner rule). Per-class exam papers already differ; battle stays the AI-measured mode | Reading Eggs end-of-map quizzes | OK |

### 23. marche — How Things Work (rain, water, bread, house, fruit, electricity, money, cars)
| Class | Today | D2 target mechanic | Benchmark | Status |
|---|---|---|---|---|
| Y/M | Watch the process, answer | Keep young: slow process simulation (owner rule) | MEL animated instructions | OK |
| O | Same watch-and-answer | **Order the factory**: drag process steps into the correct order on a conveyor, then run the machine to test the order | SJ sequencing | SPEC |

**Programme size**: 23 islands × ~5–6 genuinely-distinct class builds ≈ 120–135
builds. Tranche 1 (v1.69.0) ships the first: Bubble Sorting (bubbles, CM1/CM2).
Recommended tranche order (highest sameness first): river M/O, words M, safari O,
market Y/M/O, builder O, paint O, garden M/O, theatre M/O, chess O, seek O,
create O, marche O, orchard M/O, music M/O, pets by-age split, puzzle O,
themes board tour, griot O, splash O, words O surgery, mathlab duel variants.

---

## Part 2 — D3 round plans (inside one activity: 5 rounds, rotating mechanic)

Pattern: rounds rotate among 3–4 sub-mechanics of the same learning objective —
an opener (pure form), a discrimination round, a flipped/inverse round, a
compose/create round, a mastery round. Plans per zone (BUILT = v1.69.0):

| Zone / activity | Round plan (R1→R5) | Status |
|---|---|---|
| bubbles / catch | count-only → colour hunt → count (new kind) → **compose a sum** (CP+) → colour hunt mastery | **BUILT** |
| bubbles / sum | sum → sum (bigger) → **mystery number (inverse)** (CE1+) → sum → giant sum | **BUILT** |
| bubbles / missing | mystery + → mystery × (CM2) → two-step mystery → mystery + → mastery mystery | SPEC |
| bubbles / tanks | even/odd → even/odd big → (CM2: ×3) → speed round → mastery mix | BUILT (rule alternation per round at CM2) |
| orchard / count | count → count (new fruit) → count two baskets split → count → count mastery (9+) | SPEC |
| orchard / add | two baskets → two baskets → **one basket: compute the total first** → two baskets (ramp) → two baskets mastery | **BUILT** |
| orchard / mult | equal groups → equal groups → equal groups (more baskets) → **missing factor: total given, find per-basket** → equal groups mastery | **BUILT** |
| orchard / share | share → share → share (unequal trap round: fix an unfair share) → share → mastery | SPEC |
| river / syllabes | leap 1-syllable → leap 2-syllable word → leap with decoy twins (BA/PA) → leap whole word read-aloud → mastery word | SPEC |
| river / blend | blend C+V → blend 2 syllables → blend with silent-letter trap (FR) → speed blend → mastery | SPEC |
| words / spell | tap letters in order → drag tiles → first-letter missing → last-letter missing → whole word from memory | SPEC |
| seek / cherche | find 1 kind → find 2 kinds → find by silhouette → find by description (audio) → mastery (more decoys) | SPEC (5th-round harder variant already exists) |
| music / melody | echo 3 notes → echo 4 → echo with rhythm → echo 5 → compose-then-echo | SPEC |
| safari / lands | find country (named) → find country (capital clue) → find neighbour of X → find by flag → mastery region sweep | SPEC |
| academy / revision | mixed quiz rotates question FORMATS each round: tap answer → true/false → order items → type/drag answer → boss question | SPEC |
| All other zones | Apply the same 5-beat pattern (pure → discriminate → inverse/flip → compose → mastery) when their D2 tranche is built | SPEC |

Engine note: the shared `Rounds` engine (gems/stars/ramp) is unchanged; plans are
implemented per zone inside each builder's `nextRound()`, keyed on `Rounds.idx`,
exactly as shipped for bubbles and orchard in v1.69.0. When a round flips mechanic,
the builder must clear the previous round's board furniture (badges/equations) —
the bubbles implementation in v1.69.0 is the reference.
