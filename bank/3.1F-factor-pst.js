// Bank question 3.1F-factor-pst: Factor a Perfect Square Trinomial (Algebra 2, 3.1F, exercise 29). Skill building for Example 3 (3.1.3.S7).
// reverse FOIL (that is, factor) a perfect square trinomial, x² + 6x + 9 = (x + 3)². Amplify 4.3C slide 12. Its problems come from its own pattern string (the Drag Equation).
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-factor-pst"] = {
  id: "3.1F-factor-pst", version: 1, ref: "3.1.3.S7", title: "Factor a Perfect Square Trinomial", section: "3.1", example: 29,
  author: "Aaron Bergmann",
  skills: ["factoring", "perfect square trinomials"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=1,1,1,2,3,4}{b=1..9}{s=±1..1}{? gcd(a,b)=1}[{a*a}x^2 + {s*2*a*b}x + {b*b}|{a*a}x^2 + {s*2*a*b}x + {b*b}|{b*b} + {s*2*a*b}x + {a*a}x^2] ; factor",
  solve: { pat: "3.1F-factor-pst" },
  build: function () { return {}; }
};
