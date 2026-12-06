// Bank question 3.1F-factor-dos: Factor a Difference of Squares (Algebra 2, 3.1F, exercise 25). Skill building for Example 3 (3.1.3.S3).
// reverse FOIL (that is, factor) a difference of squares, x² − 9 = (x + 3)(x − 3). Amplify 4.3C slide 8. Its problems come from its own pattern string
// (the Drag Equation; x² comes first, since the Drag Equation does not factor 289 − x²).
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-factor-dos"] = {
  id: "3.1F-factor-dos", version: 1, ref: "3.1.3.S3", title: "Factor a Difference of Squares", section: "3.1", example: 25,
  author: "Aaron Bergmann",
  skills: ["factoring", "difference of squares"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=1,1,1,2,3,4}{b=1..12}{? gcd(a,b)=1}[{a*a}x^2 - {b*b}|{a*a}x^2 - {b*b}|{a*a}x^2 - {b*b}|-{b*b} + {a*a}x^2] ; factor",
  solve: { pat: "3.1F-factor-dos" },
  build: function () { return {}; }
};
