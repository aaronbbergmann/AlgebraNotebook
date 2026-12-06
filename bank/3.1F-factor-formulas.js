// Bank question 3.1F-factor-formulas: Memorize and Recognize Factoring Formulas (Algebra 2, 3.1F, exercise 33). Supporting skill 3.1.S4.
// An Amplify/Desmos-style card sort in four pages, Sequence mode only (no Demo, Calculate or Write). Each page: find the pairs among six cards (three pairs); nothing is
// marked wrong. One card of each pair starts in a pile of its own (pages 1 and 2: the polynomials; page 3: the expressions; page 4: the names), so a page is three
// drags of the other cards; when every pair is right the instructions read Correct! and a plum Next button turns the page. A new instance picks a new B (2 to 9) and a new letter
// (x, y, z, m, n, q) for pages 1 and 3.
//   1. Find the Pairs: x² − 9 and (x + 3)(x − 3); x² + 6x + 9 and (x + 3)²; x² − 6x + 9 and (x − 3)².
//   2. Find the Pairs: A² − B² and (A + B)(A − B); A² + 2AB + B² and (A + B)²; A² − 2AB + B² and (A − B)².
//   3. Pair each expression with the rule that applies: A² − B² = (A + B)(A − B) and x² − 9; …
//   4. Find the Pairs: A² − B² = (A + B)(A − B) and Difference of Squares; … Perfect Square Trinomial (Addition); … Perfect Square Trinomial (Subtraction).
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-factor-formulas"] = {
  id: "3.1F-factor-formulas", version: 4, ref: "3.1.S4", title: "Memorize and Recognize Factoring Formulas", section: "3.1", example: 33,
  author: "Aaron Bergmann",
  skills: ["difference of squares", "perfect square trinomials", "formulas", "choosing a method"], tiers: [0], modes: ["sequence"], engine: "word", writeRounds: 0, showWork: "steps",
  patterns: {},
  build: function () {
    function sh(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    var I = function (c) { return "<i>" + c + "</i>"; }, A = I("A"), B = I("B");
    var RULE = [A + "² − " + B + "² = (" + A + " + " + B + ")(" + A + " − " + B + ")", A + "² + 2" + A + B + " + " + B + "² = (" + A + " + " + B + ")²", A + "² − 2" + A + B + " + " + B + "² = (" + A + " − " + B + ")²"];
    var POLY = [A + "² − " + B + "²", A + "² + 2" + A + B + " + " + B + "²", A + "² − 2" + A + B + " + " + B + "²"];
    var FAC = ["(" + A + " + " + B + ")(" + A + " − " + B + ")", "(" + A + " + " + B + ")²", "(" + A + " − " + B + ")²"];
    var NAME = ["Difference of Squares", "Perfect Square Trinomial (Addition)", "Perfect Square Trinomial (Subtraction)"];
    function nums() { var b = 2 + rnd(8), v = I("xyzmnq".charAt(rnd(6))); return { poly: [v + "² − " + b * b, v + "² + " + 2 * b + v + " + " + b * b, v + "² − " + 2 * b + v + " + " + b * b], fac: ["(" + v + " + " + b + ")(" + v + " − " + b + ")", "(" + v + " + " + b + ")²", "(" + v + " − " + b + ")²"] }; }
    function page(intro, left, right, mL, mR, side) {   // three pairs: left[i] with right[i] (groups a, b, c); the side-th card of each pair starts in a pile of its own (pre)
      var cards = {}, n = {}; "abc".split("").forEach(function (g, i) { n[g] = 2; cards[g + "0"] = { h: left[i], m: mL ? 1 : 0 }; cards[g + "1"] = { h: right[i], m: mR ? 1 : 0 }; });
      return { intro: intro, cards: cards, n: n, pre: sh(["a" + side, "b" + side, "c" + side]), order: sh(["a", "b", "c"].map(function (g) { return g + (1 - side); })) };
    }
    function gen() {
      var p1 = nums(), p3 = nums();
      var pages = [page("Find the Pairs", p1.poly, p1.fac, 1, 1, 0), page("Find the Pairs", POLY, FAC, 1, 1, 0), page("Pair each expression with the rule that applies", RULE, p3.poly, 1, 1, 1), page("Find the Pairs", RULE, NAME, 1, 0, 1)];
      return { kind: 30, cs: { pages: pages, pg: 0, cards: pages[0].cards, n: pages[0].n, order: pages[0].order, pairs: true, intro: "Find the Pairs", outro: "All four pages done." },
        head: "Memorize and Recognize Factoring Formulas", pic: "", story: "Find the Pairs", fig: function () { return ""; }, steps: [{ id: "cs" }],
        ex: "Difference of Squares: A² − B² = (A + B)(A − B). Perfect Square Trinomials: A² + 2AB + B² = (A + B)² and A² − 2AB + B² = (A − B)²." };
    }
    return { generate: gen };
  }
};
