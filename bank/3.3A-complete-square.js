// Bank question 3.3A-complete-square: Complete the Square (Algebra 2, 3.3A, exercise 10).
// complete the square. Its problems come from the Play Solve levels named in solve (the same levels as Play Solve: shared engine code).
(window.AN_BANK || (window.AN_BANK = {}))["3.3A-complete-square"] = {
  id: "3.3A-complete-square", version: 6, ref: "3.3.2", title: "Complete the Square", section: "3.3", example: 10,
  author: "Aaron Bergmann",
  skills: ["completing the square"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps", method: "square",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  // its own pattern string since 2026-12-14: only irrational answers (cannot be factored): (x + h)^2 = m with m not a perfect square, in Play Solve's three
  // shapes (x^2 + bx = c, x^2 + bx + c = 0, ax^2 + bx = c), and (2 times in 7) a perfect square a, 9 or 16: (px + q)^2 = m with p not dividing 2q, so the
  // equation cannot be divided evenly by a (9x^2 + 12x = 3: dividing by 9 leaves fractions). Play Solve's cs levels are unchanged.
  pattern: "{h=±1..5}{m=2..24}{a=2..4}{p=3,4}{q=±1..5}{? !sq(m) && gcd(p,2*q)<p}[x^2 + {2*h}x = {m-h*h}|x^2 + {2*h}x = {m-h*h}|x^2 + {2*h}x + {h*h-m} = 0|x^2 + {2*h}x + {h*h-m} = 0|{a}x^2 + {2*a*h}x = {a*(m-h*h)}|{p*p}x^2 + {2*p*q}x = {m-q*q}|{p*p}x^2 + {2*p*q}x + {q*q-m} = 0] ; complete the square",
  demoPattern: "{h=±1..5}{m=2..24}{? !sq(m)}x^2 + {2*h}x = {m-h*h} ; complete the square",   // (the Demo opens on the simplest kind, as before)
  letters: true,   // (a random letter, as before: Solve for t, w, ...)
  solve: { pat: "3.3A-complete-square" },
  build: function () { return {}; }
};
