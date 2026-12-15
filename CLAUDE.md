# Algebra Notebook — notes for building

## Show work: two formats

Every word problem's **Show work** uses one of two formats. Pick the one that fits each new exercise.

- **GUESS** (Given, Unknown, Equation, Substitute, Solve, then the answer sentence): problems that use a formula and solve an equation.
  - Examples: 1.3 Equation from a Graph, Comparing Linear Equations and Line of Fit; 2.4A Vertex and a Point and Point and x-Intercepts.
  - Set `pb.guess = { G, U, E, S1, S2, A }`. Each part is a list of `[line, when]`. The renderer is `guessHTML(w)`.
- **QWA** (Question, Work, Answer): problems answered from a graph.
  - Question: the question, the data and the unknown.
  - Work: the graph, such as the regression and its curve. Once the question is answered, the answer's point is plotted on this same graph.
  - Answer: the point, and what it means. Don't draw the graph a second time.
  - Example: 2.4B Quadratic Regression.
  - Set `pb.qwa = { Q, W, A }`. Each part is a list of `[line, when]`. The renderer is `qwaHTML(w)`.

For both formats, `when` is one of:
- `null`: always shown.
- A list of step ids: shown once one of those steps is done.
- A function `(x, done)`.

Show work fills in as the work is done, and a finished problem shows all of it.

## The shared engine (since 2026-11-26, Question Bank migration step 2)

The app lives in three files:
- `engine/app.js`: all of the app's code.
- `engine/styles.css`: the app's styles.
- `engine/page.html`: the page shell (head, font block, the page's HTML), with the markers `<!--ENGINE_CSS-->` and `<!--ENGINE_JS-->`.

Make every change in these files, then run `python3 tools/build_pages.py`. It writes every activity page (`1-1a/index.html` … `3-4b/`, `playsolve/`, `playgraph/`, `playdata/`, `revq2/`, `revt1/`) and the root `index.html` (icon paths without `../`). Each page loads `engine/` with a version stamp, so browsers fetch the new code after a change. Never edit a page's `index.html` by hand; `python3 tools/build_pages.py --check` reports any page that is out of date. Commit `engine/` and the rebuilt pages together.

Every activity, 1.1A to 3.4B (with RevT1 and RevQ2), is an assignment now (`P-<abbreviation>`, written into the Assignments tab by the server: `CONVERTED` and `CONVERTED2` in server/Code.gs). New work is made as assignments in the builder (teacher/build/). The activities' folders (`1-1a` … `3-4b`, `revt1`, `revq2`) are redirect pages that the build script writes from tools/redirects.json (each old `?ex=` to the assignment and question that has it now); the engine keeps their definitions (VIEWS, the reviews) for the presets and for copying old progress, and `GONE` keeps them out of the activity menu. The rows below that name these activities still describe the exercises' copies.

Folders that are not activity pages (`1-1`, `1-2`, `2-1`, `2-4`, `1-1play`, `playsolver`, `teacher`) are not built from the engine.

- `bank/`: the question bank. Each converted question is one file, `bank/<id>.js`, that registers its definition in `AN_BANK` (id, version, title, section, Example, skills, tiers, modes, engine, Write rounds, Show work, patterns) and a `build()` returning its generator and scenarios. The engine finds it with `bankQ(id)` / `bankGen(id)`; the build script loads every file in `bank/`. A question used in two activities (2.4A and 3.1C Vertex & Point) is one file. Raise `version` on every content change. `author` is the name of the teacher who wrote the question ("Aaron Bergmann" for every question so far); a new question gets its author's name. Assignments record their author too (server/Code.gs: `author` { n, e } in the Assignments tab's Extra (JSON), set when an assignment is first saved, kept through edits and copies to co-teachers; rows saved before authors were recorded count as `FIRST_AUTHOR`). The builder shows both and its searches find them. Class Progress (teacher/index.html) lists only the assignments the signed-in teacher authored. The builder groups assignments in accordion sections: "My Assignments" (the ones you own, editable), then one section per other teacher, titled with their name, holding the assignments they authored and own (not hidden ones), read only, with "Copy to My Assignments" (server: `othersAssignments`, `copyMine`; the copy keeps its author and starts unposted; the builder then makes it visible and ticks the section being viewed, 2026-12-11). `method: "factoring"` in a bank file titles its equations "Solve for x by factoring" and hides the Quadratic Formula button (the 3.1E questions). `method: "formula"` titles them "Solve for x using a formula" and also hides the button (3.1F Special Products). `method: "square"` titles them "Solve for x by completing the square" and hides the button (3.3A). A bank file with its own `pattern` can also set `demoPattern` (the Demo's simpler kind) and `letters: true` (a random letter instead of x) (3.3A). `writeRounds: 1` in a bank file makes that question need one round of Write wherever it runs (its Write level is then 100%). `ref` is the question's textbook number, shown in the builder: chapter.section.example (1.2.3), or .S<n> for a Supporting Skill of the section (1.4.S1), numbered in the order the section's lessons use them, when no Example fits (.P<n>, a problem in the exercise set, is still allowed). Two or more questions from one Example get a fourth number, in the order the lessons use them (2.2.3.1, 2.2.3.2). A skill-building question that supports one Example gets .S<n> after the Example's number, in the order the lessons use them (3.1.3.S1 to 3.1.3.S9: Amplify 4.3C's slides 6 to 14, which build up to Example 3). A Chapter 3 equation exercise drawn from Play Solve's levels keeps its levels in its bank file's `solve` (the generators stay shared engine code, since Play Solve uses them too).
- Seeds: every problem made by the 2.x / 3.1 word-problem engine has `pb.seed`; `withSeed(seed, fn)` makes the same problem again. All randomness goes through `rnd()` (never `Math.random()` in a generator).
- Converting a question: record problems from fixed seeds first (old code), move it, and check the same seeds give identical problems; only the intended changes may differ.

An assignment in two or more classes has, per class: its due date (`due[class]`), visibility (Extra `hid` { class: bool } over the default `hidden`; server `hidFor`, `hidAll`, `hidForStudent`; `setHidden` with `cls`), its Post-in-Classroom toggle (Extra `postIn` { class: bool } over the default `nopost`), its topic and a Copy link button. The builder shows the class chosen next to the name (`primOf`) and the others under View in other classes (since 2026-12-11).

No file or folder name may start with `_`: GitHub Pages does not publish them (the site then misses the file). `bank/place.js` holds where each bank question runs (read by the engine and the builder, `teacher/build/`, which tools/build_pages.py writes from `engine/build.html`).

Card sorts and Circle Back questions (2.2C Memorizing the Forms' format): a bank question of kind 30 can bring its own deck in its problem's `cs`: `cards` (`<group letter><n>`: `h` html, `m` math font, or `t` + `hd` for a heading card), `n` (cards per group, so per pile), `pairs` (piles of two, laid out smaller), `say` (the Demo's caption for each card), `intro` and `outro`, and `qs`, Calculate's questions one at a time (`mc` with `opts` [{v, h, m}], or `form`, typed with the equation keyboard: `vars`, `fn`, `shape`, `plain`, `ans`, `keys`, and `opts` for choosing it outside Calculate). `qOnly: true` has no sort: the questions in every mode (the Big Idea questions). A 3.1 lesson that is a card sort is listed in `CS31` in engine/app.js (Demo 20%, Sequence 50%, Calculate 100%; no Write). 3.1F's matching and Big Idea questions (3.1 lessons 24, 26, 28, 30, 31) and Memorize and Recognize Factoring Formulas (lesson 33) use it. A lesson listed as `"seq"` in `CS31` has Sequence mode only (100%): lesson 33. A deck can also come in pages (`cs.pages`: [{ intro, cards, n, order, pre }], pairs of cards, Amplify/Desmos style): `pre` cards start one to a pile and stay there, any other card goes in any pile, nothing is marked wrong, and when every pair is right the instructions read Correct! and the side panel's plum Next turns the page (the last page right finishes the question) (lesson 33).

Preset assignments (`/a/?id=P-<activity>`) must match their activities: `node tools/check_presets.js` (run it after any change to levels, exercises or bank/place.js). A question added to a preset goes into its VIEWS row, with the row's old list as a fifth entry (stars saved before the change are moved from that order, and check_presets compares it with the export), and into `CONVERTED2` in server/Code.gs; an assignment already saved in the teacher's Sheet is changed in the builder.

Syntax check before a commit: `node --check engine/app.js` (and each changed file in `bank/`).

## The Drag Equation (since 2026-11-28; migration/drag-equation/PLAN.md)

Every solve-by-dragging problem (an equation, an inequality, a system, an expression with no "=") is an instance of one engine, the Drag Equation:
a string. `deParse(string)` reads it (Create's readers), `deText()` writes a problem back, `dePattern(pattern)` makes a random problem from a
pattern string (notation above dePattern in engine/app.js). The rules come from what is on the screen (`deRules`), never from the level or
exercise; optional Instructions after `;` (factor, complete the square, quadratic formula, square root, divide first, standard form, simplify;
in the code, `EXP.goal`) steer only Demo and Hint. Create shows them as an Instructions menu (`DE_INS`), set to the question's own; the question
maker (when it is built) must offer the same menu. Play Solve's levels are pattern strings in bank/play-solve.js; an exercise's are in its bank file (`pattern`). Systems
and word problems hand each equation to the engine (`deSysGo`, `deWpGo`). A change to how equations behave is made once, in the engine.
- New problems are new pattern strings, never new generator code. Check them: `node tools/de_patterns.js` (Play Solve), `node tools/de_bankpatterns.js` (exercises).
- After an engine change: `node tools/de_record.js after.json`, `node tools/de_diff.js migration/drag-equation/before.json after.json -v`, and `node tools/smoke_all.js`.
- Solution Graphed (since 2026-12-06): every finished Drag Equation equation (and the one-variable pane) shows a "Solution Graphed" Show/Hide button, grey until clicked, plum red while a Desmos graph shows y = left side, y = right side and the solution point(s); a finished expression's button reads "Expressions Graphed" and graphs y = beginning and y = end (the end dotted, so they coincide). Inequalities (number lines), systems (graphed on their own: since 2026-12-06 in Desmos, `d3Ds`: 2×2 and Substitution as lines in Desmos 2D, the solution a labeled point, the canvas picture only until Desmos loads or if it cannot; 3×3 keeps its own 3D drawing, never Desmos 3D), letters as coefficients and ± answers get no button. Code: `sgShow`, `sgPane`, `sgParse` (exSay text to Desmos LaTeX and a JS function), `sgDraw` in engine/app.js; `#sgBox` in engine/page.html.
- Deriving the quadratic formula (Play Solve, `EXP.qf`): Demo and Calculate follow the scripted steps (`QFS`); Sequence is free (since 2026-12-12, `qx*` functions next to `qfRender`): its own terms (x^p times a fraction in a, b, c with a monomial denominator, `qr*`), so any valid move in any order works: drag a term across, drag a coefficient across to divide, the = pop-up (typed amounts like 4a, b^2, (b/2a)^2), click + or − to combine over a common denominator, drag the x² term up for the perfect square box (`qxBox`), drag the 2 across for ±√, click the root to simplify √(…/4a²). Done when x is alone and equals the formula for a few a, b, c (`qxCheckDone`).
- Completing the square with a perfect square a (9x² − 24x = 4) that does not divide evenly (`qdEven`): Demo, Hint and Show work keep a and add (b/2)²/a to both sides (`qdStep`), factor (3x − 4)² (`simSq` in Show work), then divide 3x = 4 ± 2√5 by 3 (`eqDivReady` takes √ terms) (since 2026-12-14).
- Vertex form by completing the square (since 2026-12-15; `vfShape`, `vfOn`, `vfStep`, `vfDone`, `vfCheckSolo`): a problem that is y alone = ax² + bx + c (Instructions "vertex form") is rewritten y = a(x − h)² + k in the order of the lesson's table: move c to the y side, divide by a (the y side becomes one fraction, (y − 25)/2, an `ov` group; Calculate asks only the x side), add (b ÷ 2)² to both sides, combine the y side when a = 1, factor the perfect square trinomial (drag x² up: the formula box), move the number, multiply by a (drag the denominator), move the number again. Done at y = a(x − h)² + k (2(x + 6)² is a squared group with a number in front); the message names the vertex. Write takes the vertex form typed (any equal vertex form), with ( ) and ² keys (no √, ± or comma); k may come first, y = −4 + (x − 8)². 3.3B's problems and Play Solve's vf rungs 81, 82 have a vertex with h and k from −10 to 10 (its pattern picks h and k, then c = k + ah²). Dividing by a: a number dragged across divides wherever it is let go (no 2 × 2 box from a number); y alone divided becomes y/4 with a draggable denominator; Calculate asks the numbers in front, 4 ÷ 4 = then 16 ÷ 4 =. Play Solve rungs 81 (a = 1) and 82 (a ≠ 1), before the derivation (83); 3.3B (3.1 lesson 11) uses its own pattern.
- Completing the square helpers (since 2026-12-15; `ctsCtx` says when they apply: vertex form, 3.3A, Play Solve's cs levels): the CTS Helper (`ctsOpen`, `ctsDraw`, `ctsPick`, `ctsInsert`, `#ctsBox`): a =, b = and (b/2)² ÷ a (b/2 a stacked fraction), each filled in Demo and Sequence by dragging a number from its own "Choose and drag" window (`#ctsSide`, `ctsOpts`: a, b, the answer and look-alike numbers; not from the equation), typed in Calculate; opened from the = pop-up (`opPop`'s extra button), the box's constant square, or by dragging x² up before the square is complete (`fmUp`); its number is added to both sides, put in the box, or added and then the formula box opens. The Demo's add step uses it (`step.cts`, `ctsDemoStep`); the Demo then factors by dragging x² up for a moment (the formula box shows) and down into the 2 × 2 box, which it fills (`cbDemo`); with ± on one side it moves the number and divides first, x = −4 ± 2√2, and clicks ± last (Show work too). The 2 × 2 box (`cbStart`, `cbDown`, `cbPlace`, `cbConst`, `#cbBox`): drag x² down; x² and the number on one diagonal, the x term dragged in and split into equal halves (a wheel of pairs that add to b, `cbPairs`; in Calculate just "b ÷ 2 =", which fills both boxes); the outside factors are clicked (typed in Calculate) once their row or column has a term; the corner is clicked (typed in Calculate); then a plum "Add k to both sides of the equation" button (`cbAdd`) and a plum "Factor" button (`cbFactor`) replace the trinomial with (Ax + B)²; the box stays until a click outside it. No instructions in the box, only feedback; in Calculate a right typed entry is taken at once, its box shows the value (no "?"), and the cursor moves on to an open factor on the other side, then the corner (`cbNextAsk`; the problem's letter, like w, is read as x, `cbTyped`); a "Clear the square" link (`cbClear`); the side panel's Undo takes back box moves one at a time (`cbSnap`, `cbUndo`; the corner also comes off both sides), then closes the box. Dragging a coefficient (the 4 of 4x²) still divides; only the x² term itself opens the box. In these problems Calculate's formula box skips "Formula?", and no Calculate question ever asks 0 plus or minus a number (`z0` in `eqBuild`).
- Square roots (since 2026-12-15): the exponent of a squared binomial dragged across onto a sum of numbers, (z + 2)² = 14 + 4, gives ±√(14 + 4) (a root term with `rs`, the numbers still to add); clicking the root adds them, ±√18 (Calculate asks "14 + 4 ="). Simplifying √18 in Sequence lists every factor pair of 18 as a button (`radWheel`, no wheel): "Click the pair with a perfect square."
- Dividing a side with a square root and no ±, 3t = √5 + 1, by a number that does not divide every term: the other side becomes one fraction, t = (√5 + 1)/3 (an `ov` group; `eqKind` counts it solved); no typed-equation prompt in Calculate (since 2026-12-15).
- Review questions: progress from another assignment is found by that progress's own `_ord` (question order), so it carries over even when the assignment's record is not on the device or is hidden; Write rounds carry too (`copyBest`).
- `DE_ON` (engine/app.js) is true; false brings back the old engines (until they are deleted, step 7d).

## Copies log

An exercise that lives in more than one place is listed here. A change to one copy is made to every copy. Starting mode is shared between copies; stars are not.

**Always, for every change to an exercise:**
1. Look the exercise up in this table (and in C3SV in the page, for the Chapter 3 equation exercises).
2. Make the same change in every copy. A change to shared engine code (Play Solve's solver, the box method, the quiz engine) reaches every copy once the page copies are synced; a change to one exercise's own generator or settings must be repeated for each copy.
3. Test the change in at least one copy besides the one in the screenshot, and name the copies in the reply to the user.
4. When a new copy is made (an exercise added to a review, a second day, a Playground), add a row here in the same commit.
5. Starting mode is shared automatically when the copies have the same section and exercise number (VIEWS) or are review questions. A copy under a different section or exercise number (2.4 lesson 6 and 3.1 lesson 15) must also be added to `COPYG` in the page, or it will not share its starting mode.

| Exercise | Original | Copies |
|---|---|---|
| Memorizing Parents | 1.1A (act 1.1, lesson 1) | RevT1 Q1 |
| Graphing and Describing Translations | 1.1A (1.1, lesson 2) | RevT1 Q3; Play Graph |
| Estimating a Value from a Graph | 1.1B (1.1, lesson 3) | Play Data |
| Combining Transformations | 1.2C (1.2, lesson 4) | RevT1 Q4 |
| Equation from a Graph | 1.3B (1.3, lesson 1) | RevT1 Q5 |
| Graphing (systems; word problem) | 1.4A (1.4D, lesson 4) | RevT1 Q6 Graphing, Q8 Word Problem |
| One Variable | 1.4B (1.4D, lesson 1) | Play Solve |
| Substitution | 1.4B (1.4D, lesson 2, subx) | RevT1 Q6 Substitution |
| 2x2 Systems (solutions, elimination) | 1.4C (1.4D, lesson 2) | RevT1 Q2, Q6 Elimination |
| 3x3 Systems | 1.4D (1.4D, lesson 3) | RevT1 Q7 |
| Transformations with a and h, k | 2.1A (2.1) | Play Graph |
| Graphing Vertex Form | 2.2A (2.2, lesson 1) | RevQ2 Q3 |
| Graphing Standard Form | 2.2A (2.2, lesson 2) | RevQ2 Q1 |
| Minimum and Maximum Values | 2.2C (2.2, lesson 3) | RevQ2 Q2 |
| Characteristics of a Parabola | 2.2C (2.2, lesson 12) | RevQ2 Q4 |
| Graphing Intercept Form | 2.2C (2.2, lesson 4) | RevQ2 Q5 |
| Comparing Different Forms | 2.2C (2.2, lesson 5) | RevQ2 Q6 |
| 3-Step Equations | 2.4A (2.4, lesson 5) | 2.4B; Play Solve |
| Box Method, Distributing, Square Roots | 2.4A/2.4B (2.4, lessons 6, 8, 7) | Play Solve; 3.1B Simplify Roots, 3.1D Box Method and 3.1A Binomials (3.1, lessons 2, 5 and 15) use the same generators |
| Multiplying Binomials (box method) | 2.4A Box Method (2.4, lesson 6) | 3.1A, 3.1B and 3.1C Binomials (3.1, lesson 15); 3.1D Box Method (3.1, lesson 5). Different section numbers: listed in COPYG in the page |
| Vertex and a Point | 2.4A Vertex & Point (2.4, lesson 1) | 3.1C Vertex & Point (3.1, lesson 18, the same generator c2M241). Different section numbers: listed in COPYG in the page |
| Square Roots: Simplify | 3.1B (3.1, lesson 17) | 3.1C |
| Square Roots (solve, x² = 36, (x + 6)² = 63) | 3.1B (3.1, lesson 3) | Play Solve (sq, sqg levels); 3.1B Square Roots: Simplify (lesson 17) and 3.3A Complete the Square use the same solver steps (± and √, dragging terms, the exponent) |
| Vertex Form by Completing the Square | 3.3B (3.1, lesson 11; bank/3.3B-vertex-form.js, own pattern) | Play Solve vf levels (rungs 81, 82): the same engine moves (vertex form mode); the problems are separate pattern strings |
| Chapter 3 equation exercises (3.1B, 3.1D–G, 3.1D Factoring Out the GCF (3.1 lesson 20), 3.1E Solve Factored Form and Solve by Setting Equal to Zero (lessons 21, 22), 3.1F FOIL and Factor a Difference of Squares and a Perfect Square (lessons 23, 25, 27, 29), 3.1F Factor Special Products (lesson 32), 3.1G Solve by Setting Equal to Zero and Solve Factored Form (lessons 34, 35), 3.1G Factor ax² + bx + c (lesson 36), 3.3A, 3.3B, 3.4A) | Play Solve levels (sq, sqg, zp, grp, fm, cs, qu; expression levels 5, 13, 14) | Each exercise's bank file (`solve`) names its levels; C3SV in engine/app.js maps each 3.1 lesson to them. Not copies since 2026-12-04: all four 3.1G questions (lessons 9, 34, 35, 36) have their own pattern strings with \|a·c\| ≤ 105 (Play Solve's rung 62 and expression level 14 keep the larger products); 3.3A has its own pattern string since 2026-12-14 (irrational answers only, with a = 9 or 16 that does not divide evenly; Play Solve's cs levels unchanged), and only the 3.1G, 3.3A and 3.3B questions (3.1 lessons 9, 10, 11, 34, 35, 36) count every error message toward Try another (`TA_LES`, `taErr` in engine/app.js; for 3.3A and 3.3B the box and the CTS Helper count too) |
