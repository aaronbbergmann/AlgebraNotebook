// Bank question 3.1G-solve-zero: Solve ax² + bx + c = 0 by Setting Equal to Zero (Algebra 2, 3.1G, exercise 34). 3.1.3.4's counterpart for a leading coefficient other than 1.
// a quadratic equation that is neither factored nor set equal to zero, 6x^2 - 7x = 3, 6x^2 = 7x + 3, 2x^2 + 5 = 11x: set it equal to zero, factor (the AC method), then split
// (Zero Product Property). Its problems come from its own pattern string (the Drag Equation), the same trinomials as 3.1G-factor-ac.
(window.AN_BANK || (window.AN_BANK = {}))["3.1G-solve-zero"] = {
  id: "3.1G-solve-zero", version: 3, ref: "3.1.4.3", title: "Solve ax² + bx + c = 0 by Setting Equal to Zero", section: "3.1", example: 34,
  author: "Aaron Bergmann",
  method: "factoring",   // ("Solve for x by factoring"; no Quadratic Formula button)
  skills: ["standard form", "factoring trinomials", "ac method", "zero product property"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=1..3}{c=1..3}{b=±1..7}{d=±1..7}{k=2..9}{? a*c!=1 && gcd(a,b)=1 && gcd(c,d)=1 && a*d+b*c!=0 && !(a=c && b=d) && abs(a*c*b*d)<=105}[{a*c}x^2 + {a*d+b*c}x = {-b*d}|{a*c}x^2 = {-(a*d+b*c)}x + {-b*d}|{a*c}x^2 + {b*d} = {-(a*d+b*c)}x|{a*c}x^2 + {a*d+b*c}x + {k} = {k-b*d}|{-b*d} = {a*c}x^2 + {a*d+b*c}x] ; factor",
  solve: { pat: "3.1G-solve-zero" },
  build: function () { return {}; }
};
