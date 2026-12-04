// Bank question 3.1G-factor-trinomial: Factor ax² + bx + c (Algebra 2, 3.1G, lesson 36; added 2026-12-04).
// Made like 3.1D-factoring (x^2 + bx + c with the box), with a leading coefficient: 6x^2 - 13x - 5 = (3x + 1)(2x - 5). Its problems come from the Play Solve
// expression level named in solve (level 14, the same as Play Solve: shared engine code).
(window.AN_BANK || (window.AN_BANK = {}))["3.1G-factor-trinomial"] = {
  id: "3.1G-factor-trinomial", version: 1, ref: "3.1.4.1", title: "Factor ax² + bx + c", section: "3.1", example: 36,
  skills: ["factoring trinomials", "ac method", "box method"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  solve: { ex: [14] },
  build: function () { return {}; }
};
