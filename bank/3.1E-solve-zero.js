// Bank question 3.1E-solve-zero: Solve by Setting Equal to Zero (Algebra 2, 3.1E, exercise 22).
// a quadratic equation that is neither factored nor set equal to zero, x^2 - 3x = 10, x^2 = 5x + 14, x^2 + 12 = 7x: set it equal to zero, factor, then split
// (Zero Product Property). Split from 3.1E Solve by Factoring. Its problems come from its own pattern string (the Drag Equation).
(window.AN_BANK || (window.AN_BANK = {}))["3.1E-solve-zero"] = {
  id: "3.1E-solve-zero", version: 3, ref: "3.1.3.4", title: "Solve by Setting Equal to Zero", section: "3.1", example: 22,
  author: "Aaron Bergmann",
  method: "factoring",   // ("Solve for x by factoring"; no Quadratic Formula button)
  skills: ["standard form", "factoring", "zero product property"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{r=±1..7}{s=±1..7}{k=2..9}{? r!=s && r+s!=0}[x^2 + {-(r+s)}x = {-r*s}|x^2 = {r+s}x + {-r*s}|x^2 + {r*s} = {r+s}x|x^2 + {-(r+s)}x + {k} = {k-r*s}|{-r*s} = x^2 + {-(r+s)}x] ; factor",
  solve: { pat: "3.1E-solve-zero" },
  build: function () { return {}; }
};
