// Bank question 3.1D-factor-gcf: Factoring Out the GCF (Algebra 2, 3.1D, exercise 20).
// a linear binomial's greatest common factor, 9x + 3 = 3(3x + 1). Split from 3.1D Factoring (which keeps the trinomials). Its problems come from its own
// pattern string (the Drag Equation); solve names it (and Play Solve's expression level 5, the GCF level, if the Drag Equation is off).
(window.AN_BANK || (window.AN_BANK = {}))["3.1D-factor-gcf"] = {
  id: "3.1D-factor-gcf", version: 1, ref: "3.1.S3", title: "Factoring Out the GCF", section: "3.1", example: 20,
  author: "Aaron Bergmann",
  skills: ["greatest common factor"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{g=2..6}{a=±1..5}{c=±1..5}{? gcd(a,c)=1}[{g*a}x + {g*c}|{g*c} + {g*a}x] ; factor",
  solve: { pat: "3.1D-factor-gcf", ex: [5] },
  build: function () { return {}; }
};
