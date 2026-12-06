// Bank question 1.4C-2x2-systems: 2x2 Systems (Algebra 2, 1.4).
// Two equations in x and y with one solution (generateDeg, in the engine, makes the special ones). Also RevT1 Q2 and Q6 Elimination.
(window.AN_BANK || (window.AN_BANK = {}))["1.4C-2x2-systems"] = {
  id: "1.4C-2x2-systems",
  author: "Aaron Bergmann",
  ref: "1.4.S4", title: "2x2 Systems",
  section: "1.4",
  skills: ["systems of equations", "elimination"],
  tiers: [0, 1, 2],
  modes: ["demo", "sequence", "calculate", "solo"],
  engine: "systems",
  writeRounds: 1,
  showWork: "steps",
  patterns: {"solo": "Submit"},
  version: 4,
  // pattern (the Drag Equation; makes the same kinds of problems as generate() below), e.g. 2x - 3y = -4, x + 4y = 9 (1 in 10 infinitely many: 2x + y = 3, 4x + 2y = 6; 1 in 10 no solution: ... = 6 + d)
  pattern: "{x=±1..5}{y=±1..5}{a=±1..4}{b=±1..4}{e=±1..4}{f=±1..4}{g=±1..4}{h=±1..4}{c=±1..9}{k=2,3,-1,-2}{d=±1..5}{? a*f-e*b!=0}[{a}x + {b}y = {a*x+b*y}, {e}x + {f}y = {e*x+f*y}|{a}x + {b}y = {a*x+b*y}, {e}x + {f}y = {e*x+f*y}|{a}x + {b}y = {a*x+b*y}, {e}x + {f}y = {e*x+f*y}|{a}x + {b}y = {a*x+b*y}, {e}x + {f}y = {e*x+f*y}|{a}x + {b}y = {a*x+b*y}, {e}x + {f}y = {e*x+f*y}|{a}x + {b}y = {a*x+b*y}, {e}x + {f}y = {e*x+f*y}|{a}x + {b}y = {a*x+b*y}, {e}x + {f}y = {e*x+f*y}|{a}x + {b}y = {a*x+b*y}, {e}x + {f}y = {e*x+f*y}|{g}x + {h}y = {c}, {g*k}x + {h*k}y = {c*k}|{g}x + {h}y = {c}, {g*k}x + {h*k}y = {c*k+d}]",
  build: function () {
    function generate2(level, demo) {
      var m = level ? 7 : 4, sm = level ? 9 : 5, x, y, a1, b1, a2, b2;
      do {
        x = nz(sm); y = nz(sm); a1 = nz(m); b1 = nz(m); a2 = nz(m); b2 = nz(m);
      } while (a1 * b2 - a2 * b1 === 0 || (level && (Math.abs(b1) === Math.abs(b2) || b1 % b2 === 0 || b2 % b1 === 0)) ||
               (demo === 1 && (Math.abs(a1) === Math.abs(a2) || need(a1, a2) !== 1 || need(b1, b2) !== 2)) ||
               (demo === 2 && (need(a1, a2) !== 2 || need(b1, b2) !== 2)));
      return [[a1, b1], [a2, b2]].map(function (p) { return mkEq(p[0], p[1], 0, p[0] * x + p[1] * y); });
    }
    return { generate: generate2 };
  }
};
