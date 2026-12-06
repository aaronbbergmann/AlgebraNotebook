// Bank question 3.1F-factor-special: Factor Special Products (Algebra 2, 3.1F, exercise 32). The factoring half of 3.1F Solve with Special Products:
// factor (not solve) an expression that is a difference of squares, a² − b², or a perfect square trinomial, a² ± 2ab + b², with the same formulas
// (drag the x² term up for A² − B² / A² ± 2AB + B²). Its problems come from its own pattern string (the Drag Equation; x² comes first in a difference of squares).
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-factor-special"] = {
  id: "3.1F-factor-special", version: 2, ref: "3.1.S5", title: "Factor Special Products", section: "3.1", example: 32,
  author: "Aaron Bergmann",
  method: "formula",   // (factored with the formulas: no Quadratic Formula button, no button to switch formulas)
  skills: ["factoring", "difference of squares", "perfect square trinomials"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=1,1,1,2,3,4}{b=1..9}{s=±1..1}{? gcd(a,b)=1}[{a*a}x^2 - {b*b}|{a*a}x^2 - {b*b}|-{b*b} + {a*a}x^2|{a*a}x^2 + {s*2*a*b}x + {b*b}|{a*a}x^2 + {s*2*a*b}x + {b*b}|{b*b} + {s*2*a*b}x + {a*a}x^2] ; factor",
  solve: { pat: "3.1F-factor-special" },
  build: function () { return {}; }
};
