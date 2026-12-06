// Bank question 1.4B-one-variable: One Variable (Algebra 2, 1.4).
// a x + k = c, k before or after the x. Play Solve (its copy) draws from its own levels instead.
(window.AN_BANK || (window.AN_BANK = {}))["1.4B-one-variable"] = {
  id: "1.4B-one-variable",
  author: "Aaron Bergmann",
  ref: "1.4.S2", title: "One Variable",
  section: "1.4",
  skills: ["two-step equations", "inverse operations"],
  tiers: [0, 1, 2],
  modes: ["demo", "sequence", "calculate", "solo"],
  engine: "systems",
  writeRounds: 1,
  showWork: "steps",
  patterns: {"solo": "Submit"},
  version: 4,
  // pattern (the Drag Equation; makes the same kinds of problems as generate() below), e.g. 2x + 5 = 13, 5 - 3x = 20, 2x + (-6) = 4 (k after or before the x, or written + (-k))
  pattern: "{s=1,-1}{m=2,2,3,4,5}{x=±1..9}{k=±1..9}[{s*m}x + {k} = {s*m*x+k}|{k} + {s*m}x = {s*m*x+k}|{s*m}x + (-{abs(k)}) = {s*m*x-abs(k)}]",
  build: function () {
    // one variable, two steps: a x + k = c, k before or after the x, sometimes written + (−k)
    function generate1() {
      var a = nz(5), x = nz(9), k = nz(9), form = rnd(3);
      if (Math.abs(a) < 2) a = a < 0 ? -2 : 2;
      if (form === 2 && k > 0) k = -k;
      var q = mkEq(a, 0, 0, a * x + k);
      q.ks = [{ v: form === 1 ? "p" : "s", k: mk(k), pa: form === 2 }];
      return [q];
    }
    return { generate: generate1 };
  }
};
