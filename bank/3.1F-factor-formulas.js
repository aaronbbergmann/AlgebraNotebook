// Bank question 3.1F-factor-formulas: Memorize and Recognize Factoring Formulas (Algebra 2, 3.1F, exercise 33). Supporting skill 3.1.S4.
// Questions one at a time, in random order, with "Circle Back" (a miss shows the answer and the question comes back after the others), as in the Big Idea questions:
// the three factoring formulas, A² − B² = (A + B)(A − B), A² + 2AB + B² = (A + B)², A² − 2AB + B² = (A − B)² (capital A and B), each with one side given and the other to fill in.
// Sequence mode only (chosen from four, or from the three formulas); no Demo or Calculate
// (6 questions: typed with the equation keyboard in Calculate, chosen from four in Demo and Sequence), then which formula factors or solves a given
// expression or equation (6 questions: one expression and one equation for each formula, the three formulas as the choices).
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-factor-formulas"] = {
  id: "3.1F-factor-formulas", version: 2, ref: "3.1.S4", title: "Memorize and Recognize Factoring Formulas", section: "3.1", example: 33,
  skills: ["difference of squares", "perfect square trinomials", "formulas", "choosing a method"], tiers: [0], modes: ["sequence"], engine: "word", writeRounds: 0, showWork: "steps",
  patterns: {},
  build: function () {
    function sh(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
    var I = function (c) { return "<i>" + c + "</i>"; }, A = I("A"), B = I("B"), X = I("x");
    var BIN = /^\(-?[ab][+-][ab]\)(\^2|\(-?[ab][+-][ab]\))$/, POLY = /^[^()]+$/;   // (factored: a binomial squared or two binomials multiplied; multiplied out: no parentheses)
    var KEYS = ["a", "b", "2", "(", ")", "+", "−", "²"];
    // the three formulas: [name, multiplied-out side, factored side, plain text of each, the value of each side]
    var F = [
      { v: "d", name: "Difference of Squares", poly: A + "² − " + B + "²", fac: "(" + A + " + " + B + ")(" + A + " − " + B + ")", pp: "A² − B²", pf: "(A + B)(A − B)", fn: function (v) { return v.a * v.a - v.b * v.b; } },
      { v: "p", name: "Perfect Square Trinomial (addition)", poly: A + "² + 2" + A + B + " + " + B + "²", fac: "(" + A + " + " + B + ")²", pp: "A² + 2AB + B²", pf: "(A + B)²", fn: function (v) { return (v.a + v.b) * (v.a + v.b); } },
      { v: "m", name: "Perfect Square Trinomial (subtraction)", poly: A + "² − 2" + A + B + " + " + B + "²", fac: "(" + A + " − " + B + ")²", pp: "A² − 2AB + B²", pf: "(A − B)²", fn: function (v) { return (v.a - v.b) * (v.a - v.b); } }
    ];
    var WRONGF = ["(" + A + " − " + B + ")(" + B + " − " + A + ")", "(" + A + " + " + B + ")(" + A + " − " + B + ")", "(" + A + " + " + B + ")²", "(" + A + " − " + B + ")²"];
    var WRONGP = [A + "² + " + B + "²", A + "² − " + B + "²", A + "² + 2" + A + B + " + " + B + "²", A + "² − 2" + A + B + " + " + B + "²", A + "² + 2" + A + B + " − " + B + "²"];
    function four(right, pool) { var w = sh(pool.filter(function (h) { return h !== right; })).slice(0, 3); return sh([{ v: "r", h: right, m: 1 }].concat(w.map(function (h, i) { return { v: "w" + i, h: h, m: 1 }; }))); }
    function T(c, p, first) { var a = Math.abs(c); return (c < 0 ? (first ? "−" : " − ") : (first ? "" : " + ")) + (a === 1 && p ? "" : a) + (p === 2 ? X + "²" : p ? X : ""); }
    function ab() { for (;;) { var a = [1, 1, 2, 3, 4][rnd(5)], b = 1 + rnd(9); if (gcd(a, b) === 1) return [a, b]; } }
    function gen() {
      var qs = [];
      F.forEach(function (f) {   // fill in the blank: each formula, given one side, the other
        qs.push({ k: "form", a: "r", ask: "Fill in the blank: the <b>" + f.name + "</b> formula.", show: "<span class=\"lm\">" + f.poly + " = ____</span>",
          ans: f.fac, plain: f.pf, vars: "ab", fn: f.fn, shape: BIN, keys: KEYS, ph: "the other side", say: f.pp + " = " + f.pf + ".", opts: four(f.fac, WRONGF) });
        qs.push({ k: "form", a: "r", ask: "Fill in the blank: the <b>" + f.name + "</b> formula.", show: "<span class=\"lm\">____ = " + f.fac + "</span>",
          ans: f.poly, plain: f.pp, vars: "ab", fn: f.fn, shape: POLY, keys: KEYS, ph: "the other side", say: f.pp + " = " + f.pf + ".", opts: four(f.poly, WRONGP) });
      });
      var OPTS = F.map(function (f) { return { v: f.v, h: f.poly + " = " + f.fac, m: 1 }; });
      F.forEach(function (f, i) {   // recognize: one expression and one equation for each formula
        [0, 1].forEach(function (eq) {
          var s = ab(), a = s[0], b = s[1], t = i === 0 ? (rnd(4) ? T(a * a, 2, 1) + T(-b * b, 0) : T(-b * b, 0, 1) + T(a * a, 2)) : T(a * a, 2, 1) + T((i === 1 ? 2 : -2) * a * b, 1) + T(b * b, 0);
          var how = i === 0 ? (a === 1 ? "x" : a + "x") + " and " + b + " squared, one minus the other" : "(" + (a === 1 ? "x" : a + "x") + ")² and " + b + "², with " + (i === 1 ? "+" : "−") + "2·" + (a === 1 ? "x" : a + "x") + "·" + b + " in the middle";
          var P = (t + (eq ? " = 0" : "")).replace(/<[^>]+>/g, "");
          qs.push({ k: "mc", a: f.v, ask: eq ? "Which formula would you use to solve this equation?" : "Which formula would you use to factor this expression?",
            show: "<span class=\"lm\">" + t + (eq ? " = 0" : "") + "</span>", opts: OPTS, say: P + ": " + how + ", so the " + f.name + " formula, " + f.pp + " = " + f.pf + "." });
        });
      });
      return { kind: 30, cs: { cards: {}, n: {}, order: [], qOnly: true, qs: sh(qs), intro: "Memorize the three factoring formulas, then recognize when to use each one.",
          outro: "A² − B² = (A + B)(A − B); A² + 2AB + B² = (A + B)²; A² − 2AB + B² = (A − B)²." },
        head: "Memorize and Recognize Factoring Formulas", pic: "", story: "Memorize the three factoring formulas, then recognize when to use each one.", fig: function () { return ""; }, steps: [{ id: "cs" }],
        ex: "Difference of Squares: A² − B² = (A + B)(A − B). Perfect Square Trinomials: A² + 2AB + B² = (A + B)² and A² − 2AB + B² = (A − B)²." };
    }
    return { generate: gen };
  }
};
