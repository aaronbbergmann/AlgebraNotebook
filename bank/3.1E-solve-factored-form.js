// Bank question 3.1E-solve-factored-form: Solve Factored Form (Algebra 2, 3.1E, exercise 21).
// an equation already factored and set equal to zero, (x - 7)(x - 2) = 0, x(x + 7) = 0, (x + 2)(x - 3)(x - 5) = 0: the first step drags a factor up or down to split
// it into two equations (Zero Product Property). Split from 3.1E Solve by Factoring. Its problems come from the Play Solve levels named in solve (zp).
(window.AN_BANK || (window.AN_BANK = {}))["3.1E-solve-factored-form"] = {
  id: "3.1E-solve-factored-form", version: 3, ref: "3.1.3.2", title: "Solve Factored Form", section: "3.1", example: 21,
  author: "Aaron Bergmann",
  method: "factoring",   // ("Solve for x by factoring"; no Quadratic Formula button)
  skills: ["zero product property"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  solve: { eq: [function (r) { return r.zp === 1; }, function (r) { return r.zp === 2; }, function (r) { return r.zp === 5; }] },
  build: function () { return {}; }
};
