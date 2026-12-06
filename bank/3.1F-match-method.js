// Bank question 3.1F-match-method: Match Each Equation with a Method (Algebra 2, 3.1F, exercise 31). Skill building for Example 3 (3.1.3.S9).
// A card sort like 2.2C Memorizing the Forms (Amplify 4.3C slide 14, "Pair each equation with method of solving"): five methods (Split the middle; Factor out GCF (only);
// Factor GCF first, then split the middle; Difference of Squares (using complex numbers); Perfect Square Trinomial) and one equation for each, 27x² − 48x + 5 = 0,
// 45x² − 5x = 0, 10x² + 25x − 15 = 0, x² + 81 = 0, 16x² + 8x + 1 = 0, made new each time. Calculate: one equation at a time, choose its method.
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-match-method"] = {
  id: "3.1F-match-method", version: 2, ref: "3.1.3.S9", title: "Match Each Equation with a Method", section: "3.1", example: 31,
  author: "Aaron Bergmann",
  skills: ["factoring", "choosing a method", "greatest common factor", "difference of squares", "perfect square trinomials"], tiers: [0], modes: ["demo", "sequence", "calculate"], engine: "word", writeRounds: 0, showWork: "steps",
  patterns: {},
  build: function () {
    function sh(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
    function nz(k) { return (rnd(2) ? 1 : -1) * (1 + rnd(k)); }
    function T(ts) { return ts.filter(function (t) { return t[0]; }).map(function (t, i) { var c = t[0], p = t[1], a = Math.abs(c); return (c < 0 ? (i ? " − " : "−") : (i ? " + " : "")) + (a === 1 && p ? "" : a) + (p === 2 ? "<i>x</i>²" : p ? "<i>x</i>" : ""); }).join(""); }
    function E(A, B, C) { return T([[A, 2], [B, 1], [C, 0]]) + " = 0"; }
    function P(s) { return s.replace(/<[^>]+>/g, ""); }
    function tri(lead1) {   // (px + r)(qx + s) multiplied out, with no common factor and not a perfect square
      for (;;) {
        var p = 1 + rnd(5), q = 1 + rnd(5), r = nz(7), s = nz(7), A = p * q, B = p * s + q * r, C = r * s;
        if ((!lead1 && A < 2) || !B || gcd(p, r) > 1 || gcd(q, s) > 1 || p * s === q * r || gcd(gcd(A, B), C) > 1 || A > 30 || Math.abs(B) > 60) continue;
        return [A, B, C];
      }
    }
    var M = [{ t: "Split the middle", say: "no common factor and not a perfect square, so split the middle (ac method)." },
      { t: "Factor out GCF (only)", say: "there is no constant term: factor out the GCF and both factors are done." },
      { t: "Factor GCF first, then split the middle", say: "every term shares a common factor: factor it out first, then split the middle." },
      { t: "Difference of Squares (using complex numbers)", say: "a sum of two squares: write it as A² − (Bi)² and use the difference of squares." },
      { t: "Perfect Square Trinomial: A² + 2AB + B² = (A + B)²", say: "the first and last terms are squares and the middle term is twice their product." }];
    function gen() {
      var t = tri(false), g = 2 + rnd(8), m = 1 + rnd(9), k = nz(9); while (gcd(m, k) > 1) k = nz(9);
      var h = 2 + rnd(4), u = tri(true), pa = 1 + rnd(4), qa = 1 + rnd(9); while (gcd(pa, qa) > 1) qa = 1 + rnd(9);
      var ps = 1 + rnd(4), rs = nz(9); while (ps === 1 && Math.abs(rs) === 1 || gcd(ps, rs) > 1) rs = nz(9);
      var EQ = [E(t[0], t[1], t[2]), E(g * m, g * k, 0), E(h * u[0], h * u[1], h * u[2]), E(pa * pa, 0, qa * qa), E(ps * ps, 2 * ps * rs, rs * rs)];
      var G = "abcde", cards = {}, n = {}, say = {}, qs = [];
      M.forEach(function (mt, i) {
        var c = G.charAt(i); n[c] = 2; cards[c + "0"] = { t: mt.t, hd: 1 }; cards[c + "1"] = { h: EQ[i], m: 1 };
        say[c + "0"] = "“" + mt.t + "” starts a pile."; say[c + "1"] = P(EQ[i]) + ": " + mt.say;
        qs.push({ k: "mc", a: c, ask: "Which method solves this equation?", show: "<span class=\"lm\">" + EQ[i] + "</span>", opts: G.split("").map(function (v, j) { return { v: v, h: M[j].t }; }), say: P(EQ[i]) + ": " + mt.say });
      });
      return { kind: 30, cs: { cards: cards, n: n, pairs: true, say: say, order: sh(Object.keys(cards)), qs: sh(qs), intro: "Pair each equation with its method of solving.", outro: "Each equation is paired with the method that solves it." },
        head: "Pair each equation with method of solving", pic: "", story: "Pair each equation with its method of solving.", fig: function () { return ""; }, steps: [{ id: "cs" }],
        ex: "Look for a GCF first. With no constant term, the GCF is all you need. A difference of squares (or a sum of squares, with i) and a perfect square trinomial have formulas. Anything else: split the middle." };
    }
    return { generate: gen };
  }
};
