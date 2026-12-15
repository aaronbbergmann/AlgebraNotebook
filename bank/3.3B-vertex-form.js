// Bank question 3.3B-vertex-form: Vertex Form by Completing the Square (Algebra 2, 3.3 Example 11).
// A Drag Equation question since 2026-12-15 (it was a word problem asking for (b ÷ 2)², h and k): y = ax² + bx + c is rewritten y = a(x − h)² + k by
// dragging, in the order of the lesson's table: isolate x² + bx (move c, divide by a), add (b ÷ 2)² to both sides, factor, isolate y. The same moves as
// Play Solve's vf levels (rungs 81 and 82); the engine's vertex form mode (vfStep, vfDone in engine/app.js) does the work.
(window.AN_BANK || (window.AN_BANK = {}))["3.3B-vertex-form"] = {
  id: "3.3B-vertex-form", version: 4, ref: "3.3.4", title: "Vertex Form by Completing the Square", section: "3.3", example: 11,
  author: "Aaron Bergmann",
  skills: ["completing the square", "vertex form"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 1, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{a=2..5}{h=±1..10}{k=-10..10}{? k+h*h!=0 && k+a*h*h!=0}y = [x^2 + {-2*h}x + {k+h*h}|x^2 + {-2*h}x + {k+h*h}|{a}x^2 + {-2*a*h}x + {k+a*h*h}] ; vertex form",   // (a = 1 two times in three; the vertex (h, k) has h and k from -10 to 10)
  demoPattern: "{h=±1..10}{k=-10..10}{? k+h*h!=0}y = x^2 + {-2*h}x + {k+h*h} ; vertex form",   // (the Demo opens on a = 1)
  solve: { pat: "3.3B-vertex-form" },
  build: function () { return {}; }
};
