// Bank question 3.1E-solve-factoring: Solve by Factoring (Algebra 2, 3.1E, exercise 7).
// x^2 + bx + c = 0 (never already factored): factor one side, then split (Zero Product Property). The factored form and the set-equal-to-zero kind are
// their own questions (3.1E-solve-factored-form, 3.1E-solve-zero). Its problems come from the Play Solve levels named in solve (the same levels as Play Solve: shared engine code).
(window.AN_BANK || (window.AN_BANK = {}))["3.1E-solve-factoring"] = {
  id: "3.1E-solve-factoring", version: 6, ref: "3.1.3.3", title: "Solve x\u00b2 + bx + c = 0 by Factoring", section: "3.1", example: 7,
  author: "Aaron Bergmann",
  aka: ["Solve by Factoring"],   // (its name before 2026-11-30: Class Progress matches stars saved under it)
  method: "factoring",   // ("Solve for x by factoring"; no Quadratic Formula button)
  skills: ["zero product property", "factoring"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  solve: { eq: [function (r) { return r.grp === 3; }] },
  build: function () { return {}; }
};
