// Bank question 3.1F-foil-square: FOIL a Perfect Square (Algebra 2, 3.1F, exercise 27). Skill building for Example 3 (3.1.3.S5).
// square a binomial, (x + 3)² = (x + 3)(x + 3) = x² + 6x + 9. Amplify 4.3C slide 10. Its problems come from its own pattern string (the Drag Equation).
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-foil-square"] = {
  id: "3.1F-foil-square", version: 1, ref: "3.1.3.S5", title: "FOIL a Perfect Square", section: "3.1", example: 27,
  author: "Aaron Bergmann",
  skills: ["FOIL", "perfect square trinomials", "multiplying binomials"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=1,1,1,1,2,3}{b=1..10}{s=±1..1}{? gcd(a,b)=1}[({a}x + {s*b})^2|({a}x + {s*b})^2|({b} - {a}x)^2] ; simplify",
  solve: { pat: "3.1F-foil-square" },
  build: function () { return {}; }
};
