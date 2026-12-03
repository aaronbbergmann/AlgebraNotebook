// Bank question 3.1G-factor-ac: Solve ax² + bx + c = 0 by Factoring (Algebra 2, 3.1G, exercise 9; "Factor ax² + bx + c" before 2026-12-03).
// ax^2 + bx + c = 0 (never already factored): factor one side ("ac"), then split (Zero Product Property). The set-equal-to-zero and factored-form kinds are their own
// questions (3.1G-solve-zero, 3.1G-solve-factored-form). Its problems come from the Play Solve levels named in solve (the same levels as Play Solve: shared engine code).
(window.AN_BANK || (window.AN_BANK = {}))["3.1G-factor-ac"] = {
  id: "3.1G-factor-ac", version: 4, ref: "3.1.4.1", title: "Solve ax\u00b2 + bx + c = 0 by Factoring", section: "3.1", example: 9,
  aka: ["Factor ax² + bx + c", "Factor ax^2 + bx + c"],   // (its names before 2026-12-03: Class Progress matches stars saved under them)
  method: "factoring",   // ("Solve for x by factoring"; no Quadratic Formula button)
  skills: ["factoring trinomials", "ac method", "zero product property"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  solve: { eq: [function (r) { return r.grp === 4; }] },
  build: function () { return {}; }
};
