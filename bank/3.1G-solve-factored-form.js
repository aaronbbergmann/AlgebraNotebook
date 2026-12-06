// Bank question 3.1G-solve-factored-form: Solve Factored Form with ax + b factors (Algebra 2, 3.1G, exercise 35). 3.1.3.2's counterpart for a leading coefficient other than 1.
// an equation already factored and set equal to zero, (2x + 1)(3x - 2) = 0, (4x - 3)(x + 5) = 0, x(3x - 4) = 0: drag a factor up or down to split it into two equations
// (Zero Product Property), then solve each (the answers are often fractions). Its problems come from its own pattern string (the Drag Equation).
(window.AN_BANK || (window.AN_BANK = {}))["3.1G-solve-factored-form"] = {
  id: "3.1G-solve-factored-form", version: 3, ref: "3.1.4.4", title: "Solve Factored Form (ax + b)(cx + d) = 0", section: "3.1", example: 35,
  author: "Aaron Bergmann",
  method: "factoring",   // ("Solve for x by factoring"; no Quadratic Formula button)
  skills: ["zero product property", "fractions"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=2..5}{b=±1..7}{c=1..4}{d=±1..7}{? gcd(a,b)=1 && gcd(c,d)=1 && a*d!=b*c && abs(a*c*b*d)<=105}[({a}x + {b})({c}x + {d})|({a}x + {b})({c}x + {d})|({c}x + {d})({a}x + {b})|({b} + {a}x)({c}x + {d})|x({a}x + {b})|({a}x + {b})(x)] = 0",
  solve: { pat: "3.1G-solve-factored-form" },
  build: function () { return {}; }
};
