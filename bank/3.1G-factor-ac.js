// Bank question 3.1G-factor-ac: Solve ax² + bx + c = 0 by Factoring (Algebra 2, 3.1G, exercise 9; "Factor ax² + bx + c" before 2026-12-03).
// ax^2 + bx + c = 0 (never already factored): factor one side ("ac"), then split (Zero Product Property). The set-equal-to-zero and factored-form kinds are their own
// questions (3.1G-solve-zero, 3.1G-solve-factored-form). Its problems come from its own pattern string since 2026-12-04: Play Solve's rung 62 (grp:4) with a·c at most 105 in size (Play Solve unchanged).
(window.AN_BANK || (window.AN_BANK = {}))["3.1G-factor-ac"] = {
  id: "3.1G-factor-ac", version: 6, ref: "3.1.4.2", title: "Solve ax\u00b2 + bx + c = 0 by Factoring", section: "3.1", example: 9,
  author: "Aaron Bergmann",
  aka: ["Factor ax² + bx + c", "Factor ax^2 + bx + c"],   // (its names before 2026-12-03: Class Progress matches stars saved under them)
  method: "factoring",   // ("Solve for x by factoring"; no Quadratic Formula button)
  skills: ["factoring trinomials", "ac method", "zero product property"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=1..3}{c=1..3}{b=±1..7}{d=±1..7}{? a*c!=1 && gcd(a,b)=1 && gcd(c,d)=1 && a*d+b*c!=0 && !(a=c && b=d) && abs(a*c*b*d)<=105}[{a*c}x^2 + {a*d+b*c}x + {b*d}|{a*c}x^2 + {a*d+b*c}x + {b*d}|{a*c}x^2 + {a*d+b*c}x + {b*d}|{b*d} + {a*d+b*c}x + {a*c}x^2] = 0 ; factor",
  solve: { pat: "3.1G-factor-ac" },
  build: function () { return {}; }
};
