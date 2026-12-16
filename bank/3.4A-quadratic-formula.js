// Bank question 3.4A-quadratic-formula: Quadratic Formula (Algebra 2, 3.4A, exercise 12).
// the quadratic formula. Its problems come from the Play Solve levels named in solve (the same levels as Play Solve: shared engine code).
(window.AN_BANK || (window.AN_BANK = {}))["3.4A-quadratic-formula"] = {
  id: "3.4A-quadratic-formula", version: 4, method: "qformula", ref: "3.4.1", title: "Quadratic Formula", section: "3.4", example: 12,
  author: "Aaron Bergmann",
  skills: ["quadratic formula"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  // its own pattern string since 2026-12-16: rational answers (g = 1, the discriminant a perfect square), irrational ones with a root that does not simplify (g = 2),
  // and irrational ones whose root simplifies, √24 = 2√6 (g = 3; most often), in standard form or a few steps from it; a = 1 most often, letters for x
  pattern: "{g=1,2,2,3,3,3}{a=1,1,1,2,2,3,4,-1,-2}{b=±1..9}{c=±1..9}{? (b*b-4*a*c)>0 && (g==1 ? sq((b*b-4*a*c)) : !sq((b*b-4*a*c)) && ((b*b-4*a*c)%4==0||(b*b-4*a*c)%9==0||(b*b-4*a*c)%25==0||(b*b-4*a*c)%49==0) == (g==3))}[{a}x^2 + {b}x + {c} = 0|{a}x^2 + {b}x + {c} = 0|{a}x^2 + {b}x + {c} = 0|{a}x^2 + {b}x = {-c}|{a}x^2 = {-b}x + {-c}|{-c} = {a}x^2 + {b}x] ; quadratic formula",
  demoPattern: "{a=1,2}{b=±1..9}{c=±1..9}{? (b*b-4*a*c)>0 && !sq(b*b-4*a*c) && ((b*b-4*a*c)%4==0||(b*b-4*a*c)%9==0)}{a}x^2 + {b}x + {c} = 0 ; quadratic formula",
  letters: true,
  solve: { pat: "3.4A-quadratic-formula" },
  build: function () { return {}; }
};
