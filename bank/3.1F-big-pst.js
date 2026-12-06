// Bank question 3.1F-big-pst: Big Idea: Perfect Square Trinomials (Algebra 2, 3.1F, exercise 30). Skill building for Example 3 (3.1.3.S8).
// Amplify 4.3C slide 13: "When factoring a perfect square trinomial use the formulas A² + 2AB + B² = ... and A² − 2AB + B² = ...". Questions one at a time, as in
// 2.2C Memorizing the Forms' Calculate mode ("Circle Back"): the two formulas (typed in Calculate; chosen from four in Demo and Sequence), what A² + 2AB + B² is
// called, and a formula used once, x² + 6x + 9.
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-big-pst"] = {
  id: "3.1F-big-pst", version: 2, ref: "3.1.3.S8", title: "Big Idea: Perfect Square Trinomials", section: "3.1", example: 30,
  author: "Aaron Bergmann",
  skills: ["perfect square trinomials", "formulas"], tiers: [0], modes: ["demo", "sequence", "calculate"], engine: "word", writeRounds: 0, showWork: "steps",
  patterns: {},
  build: function () {
    function sh(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    var I = function (c) { return "<i>" + c + "</i>"; }, BIN = /^\(-?[ab][+-][ab]\)(\^2|\(-?[ab][+-][ab]\))$/;   // (a binomial squared, or two binomials multiplied)
    var A = I("A"), B = I("B"), X = I("x");
    function opt(v, h) { return { v: v, h: h, m: 1 }; }
    function gen() {
      var b = 2 + rnd(8), s = rnd(2) ? 1 : -1, sg = s > 0 ? " + " : " − ", ns = s > 0 ? " − " : " + ";
      var qs = [
        { k: "form", ask: "<b>Big Idea:</b> When factoring a <b>perfect square trinomial</b>, use the formula", show: "<span class=\"lm\">" + A + "² + 2" + A + B + " + " + B + "² =</span>",
          ans: "(" + A + " + " + B + ")²", plain: "(A + B)²", vars: "ab", caps: true, fn: function (v) { return (v.a + v.b) * (v.a + v.b); }, shape: BIN, keys: ["A", "B", "(", ")", "+", "−", "²"], ph: "( )²", say: "A² + 2AB + B² = (A + B)².", a: "r",
          opts: sh([opt("r", "(" + A + " + " + B + ")²"), opt("s", "(" + A + " − " + B + ")²"), opt("t", "(" + A + " + " + B + ")(" + A + " − " + B + ")"), opt("u", "(" + A + " + 2" + B + ")²")]) },
        { k: "form", ask: "<b>Big Idea:</b> …and", show: "<span class=\"lm\">" + A + "² − 2" + A + B + " + " + B + "² =</span>",
          ans: "(" + A + " − " + B + ")²", plain: "(A − B)²", vars: "ab", caps: true, fn: function (v) { return (v.a - v.b) * (v.a - v.b); }, shape: BIN, keys: ["A", "B", "(", ")", "+", "−", "²"], ph: "( )²", say: "A² − 2AB + B² = (A − B)².", a: "r",
          opts: sh([opt("r", "(" + A + " − " + B + ")²"), opt("s", "(" + A + " + " + B + ")²"), opt("t", "(" + A + " + " + B + ")(" + A + " − " + B + ")"), opt("u", "−(" + A + " + " + B + ")²")]) },
        { k: "mc", a: "p", ask: "What is " + A + "² + 2" + A + B + " + " + B + "² called?", opts: [{ v: "d", h: "A difference of squares" }, { v: "p", h: "A perfect square trinomial" }, { v: "s", h: "A sum of squares" }], say: "A² + 2AB + B² is a perfect square trinomial: three terms that make (A + B)²." },
        { k: "mc", a: "r", ask: "Use the formulas.", show: "<span class=\"lm\">" + X + "²" + sg + 2 * b + X + " + " + b * b + " =</span>", say: "x² " + sg.trim() + " " + 2 * b + "x + " + b * b + ": a = x and b = " + b + ", and 2ab = " + 2 * b + "x, so (x " + sg.trim() + " " + b + ")².",
          opts: sh([opt("r", "(" + X + sg + b + ")²"), opt("s", "(" + X + ns + b + ")²"), opt("t", "(" + X + " + " + b + ")(" + X + " − " + b + ")"), opt("u", "(" + X + sg + 2 * b + ")²")]) }
      ];
      return { kind: 30, cs: { cards: {}, n: {}, order: [], qOnly: true, qs: qs, intro: "Big Idea: the perfect square trinomial formulas.", outro: "A² + 2AB + B² = (A + B)² and A² − 2AB + B² = (A − B)²." },
        head: "Big Idea: Perfect Square Trinomials", pic: "", story: "Big Idea: When factoring a perfect square trinomial, use the formulas.", fig: function () { return ""; }, steps: [{ id: "cs" }],
        ex: "A² + 2AB + B² = (A + B)² and A² − 2AB + B² = (A − B)²: the first and last terms are squares, and the middle term is twice their product." };
    }
    return { generate: gen };
  }
};
