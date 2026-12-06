// Bank question 3.1F-match-dos: Match: FOIL a Difference of Squares (Algebra 2, 3.1F, exercise 24). Skill building for Example 3 (3.1.3.S2).
// A card sort like 2.2C Memorizing the Forms (Amplify 4.3C slide 7, "FOIL to find the pairs"): six products of a sum and a difference, (x + 10)(x − 10), (1 + 3x)(1 − 3x),
// and their answers, x² − 100, 1 − 9x², shuffled; the student drags each card onto its partner's pile (piles of two). Calculate: one product at a time, choose its answer.
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-match-dos"] = {
  id: "3.1F-match-dos", version: 2, ref: "3.1.3.S2", title: "Match: FOIL a Difference of Squares", section: "3.1", example: 24,
  author: "Aaron Bergmann",
  skills: ["FOIL", "difference of squares"], tiers: [0], modes: ["demo", "sequence", "calculate"], engine: "word", writeRounds: 0, showWork: "steps",
  patterns: {},
  build: function () {
    function sh(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
    function T(ts) { return ts.map(function (t, i) { var c = t[0], p = t[1], a = Math.abs(c); return (c < 0 ? (i ? " − " : "−") : (i ? " + " : "")) + (a === 1 && p ? "" : a) + (p === 2 ? "<i>x</i>²" : p ? "<i>x</i>" : ""); }).join(""); }
    function P(s) { return s.replace(/<[^>]+>/g, ""); }
    function pair() {   // [the product, its answer]
      var f = [0, 0, 1, 2, 3][rnd(5)], b = 1 + rnd(12), a = 2 + rnd(2); while (gcd(a, b) > 1) b = 1 + rnd(12);
      var u = rnd(2) ? 1 : -1;
      if (f === 0) return ["(" + T([[1, 1], [u * b, 0]]) + ")(" + T([[1, 1], [-u * b, 0]]) + ")", T([[1, 2], [-b * b, 0]])];
      if (f === 1) return ["(" + T([[a, 1], [u * b, 0]]) + ")(" + T([[a, 1], [-u * b, 0]]) + ")", T([[a * a, 2], [-b * b, 0]])];
      if (f === 2) return ["(" + T([[b, 0], [u, 1]]) + ")(" + T([[b, 0], [-u, 1]]) + ")", T([[b * b, 0], [-1, 2]])];
      return ["(" + T([[b, 0], [u * a, 1]]) + ")(" + T([[b, 0], [-u * a, 1]]) + ")", T([[b * b, 0], [-a * a, 2]])];
    }
    function gen() {
      var G = "abcdef", L = [], seen = {}, cards = {}, n = {}, say = {}, qs = [];
      while (L.length < 6) { var p = pair(); if (seen[p[1]]) continue; seen[p[1]] = 1; L.push(p); }
      L.forEach(function (p, i) {
        var g = G.charAt(i); n[g] = 2; cards[g + "0"] = { h: p[0], m: 1 }; cards[g + "1"] = { h: p[1], m: 1 };
        say[g + "0"] = P(p[0]) + " starts a pile."; say[g + "1"] = P(p[0]) + " = " + P(p[1]) + ": first times first, last times last, and the middle terms cancel.";
        var o = sh(G.split("").filter(function (h) { return h !== g; })).slice(0, 3).concat([g]);
        qs.push({ k: "mc", a: g, ask: "FOIL. Which answer goes with this product?", show: "<span class=\"lm\">" + p[0] + "</span>", opts: sh(o).map(function (h) { return { v: h, h: L[G.indexOf(h)][1], m: 1 }; }), say: P(p[0]) + " = " + P(p[1]) + "." });
      });
      return { kind: 30, cs: { cards: cards, n: n, pairs: true, say: say, order: sh(Object.keys(cards)), qs: sh(qs), intro: "FOIL to find the pairs: each product goes with its answer.", outro: "Each product of a sum and a difference is a difference of squares." },
        head: "FOIL to find the pairs", pic: "", story: "FOIL to find the pairs. Drag each card onto its partner.", fig: function () { return ""; }, steps: [{ id: "cs" }],
        ex: "(A + B)(A − B) = A² − AB + AB − B² = A² − B²: the middle terms cancel, so the product of a sum and a difference is a difference of squares." };
    }
    return { generate: gen };
  }
};
