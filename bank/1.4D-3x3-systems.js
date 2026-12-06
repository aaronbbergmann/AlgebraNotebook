// Bank question 1.4D-3x3-systems: 3x3 Systems (Algebra 2, 1.4).
// Three equations in x, y and z with one solution. Also RevT1 Q7.
(window.AN_BANK || (window.AN_BANK = {}))["1.4D-3x3-systems"] = {
  id: "1.4D-3x3-systems",
  author: "Aaron Bergmann",
  ref: "1.4.2", title: "3x3 Systems",
  section: "1.4",
  skills: ["systems of equations", "elimination", "three variables"],
  tiers: [0, 1, 2],
  modes: ["demo", "sequence", "calculate", "solo"],
  engine: "systems",
  writeRounds: 3,
  showWork: "steps",
  patterns: {"solo": "Submit"},
  version: 3,
  // pattern (the Drag Equation; makes the same kinds of problems as generate() below), e.g. x + 2y - z = 3, 2x - y + 3z = 1, -x + y + z = 2 (1 in 10 each: the third = p row1 + q row2, + d for no solution)
  pattern: "{s=±1..4}{t=±1..4}{u=±1..4}{a1=±1..3}{b1=±1..3}{c1=±1..3}{a2=±1..3}{b2=±1..3}{c2=±1..3}{a3=±1..3}{b3=±1..3}{c3=±1..3}{g1=±1..3}{h1=±1..3}{k1=±1..3}{n1=±1..9}{g2=±1..3}{h2=±1..3}{k2=±1..3}{n2=±1..9}{p=1,2,-1,-2}{q=1,2,-1,-2}{d=±1..5}{? a1*(b2*c3-c2*b3)-b1*(a2*c3-c2*a3)+c1*(a2*b3-b2*a3)!=0 && (a1*b2-a2*b1)*(a1*b3-a3*b1)!=0 && ((a1*c2-a2*c1)*(a1*c3-a3*c1)!=0 || (b1*c2-b2*c1)*(b1*c3-b3*c1)!=0) || a1*(b2*c3-c2*b3)-b1*(a2*c3-c2*a3)+c1*(a2*b3-b2*a3)!=0 && (a1*c2-a2*c1)*(a1*c3-a3*c1)*(b1*c2-b2*c1)*(b1*c3-b3*c1)!=0}{? (p*g1+q*g2)*(p*h1+q*h2)*(p*k1+q*k2)!=0 && (g1*h2-g2*h1!=0 || g1*k2-g2*k1!=0 || h1*k2-h2*k1!=0)}[{a1}x + {b1}y + {c1}z = {a1*s+b1*t+c1*u}, {a2}x + {b2}y + {c2}z = {a2*s+b2*t+c2*u}, {a3}x + {b3}y + {c3}z = {a3*s+b3*t+c3*u}|{a1}x + {b1}y + {c1}z = {a1*s+b1*t+c1*u}, {a2}x + {b2}y + {c2}z = {a2*s+b2*t+c2*u}, {a3}x + {b3}y + {c3}z = {a3*s+b3*t+c3*u}|{a1}x + {b1}y + {c1}z = {a1*s+b1*t+c1*u}, {a2}x + {b2}y + {c2}z = {a2*s+b2*t+c2*u}, {a3}x + {b3}y + {c3}z = {a3*s+b3*t+c3*u}|{a1}x + {b1}y + {c1}z = {a1*s+b1*t+c1*u}, {a2}x + {b2}y + {c2}z = {a2*s+b2*t+c2*u}, {a3}x + {b3}y + {c3}z = {a3*s+b3*t+c3*u}|{a1}x + {b1}y + {c1}z = {a1*s+b1*t+c1*u}, {a2}x + {b2}y + {c2}z = {a2*s+b2*t+c2*u}, {a3}x + {b3}y + {c3}z = {a3*s+b3*t+c3*u}|{a1}x + {b1}y + {c1}z = {a1*s+b1*t+c1*u}, {a2}x + {b2}y + {c2}z = {a2*s+b2*t+c2*u}, {a3}x + {b3}y + {c3}z = {a3*s+b3*t+c3*u}|{a1}x + {b1}y + {c1}z = {a1*s+b1*t+c1*u}, {a2}x + {b2}y + {c2}z = {a2*s+b2*t+c2*u}, {a3}x + {b3}y + {c3}z = {a3*s+b3*t+c3*u}|{a1}x + {b1}y + {c1}z = {a1*s+b1*t+c1*u}, {a2}x + {b2}y + {c2}z = {a2*s+b2*t+c2*u}, {a3}x + {b3}y + {c3}z = {a3*s+b3*t+c3*u}|{g1}x + {h1}y + {k1}z = {n1}, {g2}x + {h2}y + {k2}z = {n2}, {p*g1+q*g2}x + {p*h1+q*h2}y + {p*k1+q*k2}z = {p*n1+q*n2}|{g1}x + {h1}y + {k1}z = {n1}, {g2}x + {h2}y + {k2}z = {n2}, {p*g1+q*g2}x + {p*h1+q*h2}y + {p*k1+q*k2}z = {p*n1+q*n2+d}]",
  build: function () {
    function generate3(demo) {
      for (;;) {
        var sol = [nz(4), nz(4), nz(4)], M = [0, 1, 2].map(function () { return [nz(3), nz(3), nz(3)]; });
        if (!det3(M)) continue;
        var E = M.map(function (r) { return mkEq(r[0], r[1], r[2], r[0] * sol[0] + r[1] * sol[1] + r[2] * sol[2]); });
        var b = bestElim(E);
        if (b && (demo !== 1 || b.cost <= 2)) return E;
      }
    }
    return { generate: generate3 };
  }
};
