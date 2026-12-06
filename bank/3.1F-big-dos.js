// Bank question 3.1F-big-dos: Big Idea: Difference of Squares (Algebra 2, 3.1F, exercise 26). Skill building for Example 3 (3.1.3.S4).
// Amplify 4.3C slide 9: "When factoring a difference of squares use the formula A² − B² = ...". Questions one at a time, as in 2.2C Memorizing the Forms' Calculate mode
// ("Circle Back": a miss shows the answer and the question comes back): the formula (typed with the equation keyboard in Calculate; chosen from four in Demo and
// Sequence), what A² − B² is called, and the formula used once, x² − 49.
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-big-dos"] = {
  id: "3.1F-big-dos", version: 2, ref: "3.1.3.S4", title: "Big Idea: Difference of Squares", section: "3.1", example: 26,
  author: "Aaron Bergmann",
  skills: ["difference of squares", "formulas"], tiers: [0], modes: ["demo", "sequence", "calculate"], engine: "word", writeRounds: 0, showWork: "steps",
  patterns: {},
  build: function () {
    function sh(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    var I = function (c) { return "<i>" + c + "</i>"; }, BIN = /^\(-?[ab][+-][ab]\)(\^2|\(-?[ab][+-][ab]\))$/;   // (a binomial squared, or two binomials multiplied)
    function gen() {
      var b = 2 + rnd(10), X = I("x");
      var qs = [
        { k: "form", ask: "<b>Big Idea:</b> When factoring a <b>difference of squares</b>, use the formula", show: "<span class=\"lm\">" + I("A") + "² − " + I("B") + "² =</span>",
          ans: "(" + I("A") + " + " + I("B") + ")(" + I("A") + " − " + I("B") + ")", plain: "(A + B)(A − B)", vars: "ab", caps: true, fn: function (v) { return v.a * v.a - v.b * v.b; }, shape: BIN,
          keys: ["A", "B", "(", ")", "+", "−", "²"], ph: "( )( )", say: "A² − B² = (A + B)(A − B).", a: "r",
          opts: sh([{ v: "r", h: "(" + I("A") + " + " + I("B") + ")(" + I("A") + " − " + I("B") + ")", m: 1 }, { v: "s", h: "(" + I("A") + " − " + I("B") + ")²", m: 1 }, { v: "t", h: "(" + I("A") + " + " + I("B") + ")²", m: 1 }, { v: "u", h: "(" + I("A") + " − " + I("B") + ")(" + I("B") + " − " + I("A") + ")", m: 1 }]) },
        { k: "mc", a: "d", ask: "What is " + I("A") + "² − " + I("B") + "² called?", opts: [{ v: "d", h: "A difference of squares" }, { v: "p", h: "A perfect square trinomial" }, { v: "s", h: "A sum of squares" }], say: "A² − B² is a difference of squares: one square minus another." },
        { k: "mc", a: "r", ask: "Use the formula.", show: "<span class=\"lm\">" + X + "² − " + b * b + " =</span>", say: "x² − " + b * b + " = x² − " + b + "², so a = x and b = " + b + ": (x + " + b + ")(x − " + b + ").",
          opts: sh([{ v: "r", h: "(" + X + " + " + b + ")(" + X + " − " + b + ")", m: 1 }, { v: "s", h: "(" + X + " − " + b + ")²", m: 1 }, { v: "t", h: "(" + X + " + " + b * b + ")(" + X + " − " + b * b + ")", m: 1 }, { v: "u", h: "(" + X + " + " + b + ")²", m: 1 }]) }
      ];
      return { kind: 30, cs: { cards: {}, n: {}, order: [], qOnly: true, qs: qs, intro: "Big Idea: the difference of squares formula.", outro: "A² − B² = (A + B)(A − B)." },
        head: "Big Idea: Difference of Squares", pic: "", story: "Big Idea: When factoring a difference of squares, use the formula.", fig: function () { return ""; }, steps: [{ id: "cs" }],
        ex: "A² − B² = (A + B)(A − B). FOIL it back: A² − AB + AB − B², and the middle terms cancel." };
    }
    return { generate: gen };
  }
};
