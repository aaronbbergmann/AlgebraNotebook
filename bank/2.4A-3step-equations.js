// Bank question 2.4A-3step-equations: 3-Step Linear Equations (Algebra 2, 2.4 Example 5).
// Solve a 3-step linear equation: 5(x + 2) - 13 = 7, or (x - 2)/3 + 2 = 10. Used by 2.4A and 2.4B. Returns { L, R }.
(window.AN_BANK || (window.AN_BANK = {}))["2.4A-3step-equations"] = {
  id: "2.4A-3step-equations", version: 4, ref: "2.4.S1", title: "3-Step Linear Equations", section: "2.4", example: 5,
  author: "Aaron Bergmann",
  // pattern (the Drag Equation; makes the same kinds of problems as generate() below), e.g. 5(x + 2) - 13 = 7 (half), (x - 2)/3 + 2 = 10, 2 + (x - 2)/3 = 10, sides swapped 1 in 5
  pattern: "{m=2..6}{b=±1..9}{c=±1..15}{x=±1..9}{a=2..5}{y=±1..9}{e=±1..9}{f=±1..12}{? m*(x+b)+c!=0 && x+b!=0 && a*y-e!=0 && y+f!=0}[{m}(x + {b}) + {c} = {m*(x+b)+c}|{m}(x + {b}) + {c} = {m*(x+b)+c}|{m}(x + {b}) + {c} = {m*(x+b)+c}|{m}(x + {b}) + {c} = {m*(x+b)+c}|{m}(x + {b}) + {c} = {m*(x+b)+c}|{m}(x + {b}) + {c} = {m*(x+b)+c}|{m}(x + {b}) + {c} = {m*(x+b)+c}|{m}(x + {b}) + {c} = {m*(x+b)+c}|{m}(x + {b}) + {c} = {m*(x+b)+c}|{m}(x + {b}) + {c} = {m*(x+b)+c}|(x + {e})/{a} + {f} = {y+f}|(x + {e})/{a} + {f} = {y+f}|(x + {e})/{a} + {f} = {y+f}|(x + {e})/{a} + {f} = {y+f}|(x + {e})/{a} + {f} = {y+f}|(x + {e})/{a} + {f} = {y+f}|{f} + (x + {e})/{a} = {y+f}|{f} + (x + {e})/{a} = {y+f}|{y+f} = (x + {e})/{a} + {f}|{y+f} = {f} + (x + {e})/{a}]",
  skills: ["linear equations", "distributing", "inverse operations"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  build: function () {
    var X = function (a) { return { k: "x", v: "x", n: mk(a) }; }, C = function (c) { return { k: "c", n: mk(c) }; };
    return { generate: function () {
      for (;;) {   // (until a usable equation: the same draws as before, when svMake tried again)
        var g = rnd(2) ? eqOv() : (function () { var a = 2 + rnd(5), b = nz(9), c = nz(15), x = nz(9), d = a * (x + b) + c; if (!d || x + b === 0) return null; return { L: [{ k: "g", m: mk(a), items: [X(1), C(b)] }, C(c)], R: [C(d)] }; })();
        if (g) return g;
      }
    } };
  }
};
