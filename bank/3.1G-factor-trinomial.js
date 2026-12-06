// Bank question 3.1G-factor-trinomial: Factor ax² + bx + c (Algebra 2, 3.1G, lesson 36; added 2026-12-04).
// Made like 3.1D-factoring (x^2 + bx + c with the box), with a leading coefficient: 6x^2 - 13x - 5 = (3x + 1)(2x - 5). Its problems come from the Play Solve
// expression level 14 pattern, as its own pattern string since 2026-12-04, with a·c at most 105 in size (the AC method's product; Play Solve's level 14 is unchanged).
(window.AN_BANK || (window.AN_BANK = {}))["3.1G-factor-trinomial"] = {
  id: "3.1G-factor-trinomial", version: 2, ref: "3.1.4.1", title: "Factor ax² + bx + c", section: "3.1", example: 36,
  author: "Aaron Bergmann",
  skills: ["factoring trinomials", "ac method", "box method"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=1..3}{c=1..3}{b=±1..7}{d=±1..7}{? a*c!=1 && gcd(a,b)=1 && gcd(c,d)=1 && a*d+b*c!=0 && !(a=c && b=d) && abs(a*c*b*d)<=105}[{a*c}x^2 + {a*d+b*c}x + {b*d}|{a*c}x^2 + {a*d+b*c}x + {b*d}|{a*c}x^2 + {a*d+b*c}x + {b*d}|{b*d} + {a*d+b*c}x + {a*c}x^2] ; factor",
  solve: { pat: "3.1G-factor-trinomial" },
  build: function () { return {}; }
};
