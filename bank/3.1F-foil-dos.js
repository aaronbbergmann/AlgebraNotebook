// Bank question 3.1F-foil-dos: FOIL a Difference of Squares (Algebra 2, 3.1F, exercise 23). Skill building for Example 3 (3.1.3.S1).
// multiply a sum and a difference, (x − 3)(x + 3) = x² − 9: the middle terms cancel. Amplify 4.3C slide 6. Its problems come from its own pattern string (the Drag Equation).
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-foil-dos"] = {
  id: "3.1F-foil-dos", version: 1, ref: "3.1.3.S1", title: "FOIL a Difference of Squares", section: "3.1", example: 23,
  author: "Aaron Bergmann",
  skills: ["FOIL", "difference of squares", "multiplying binomials"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=1,1,1,1,2,3}{b=1..12}{? gcd(a,b)=1}[(x - {b})(x + {b})|(x + {b})(x - {b})|({a}x - {b})({a}x + {b})|({b} - x)({b} + x)|({b} + {a}x)({b} - {a}x)] ; simplify",
  solve: { pat: "3.1F-foil-dos" },
  build: function () { return {}; }
};
