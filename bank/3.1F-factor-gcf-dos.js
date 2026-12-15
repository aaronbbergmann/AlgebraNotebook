// Bank question 3.1F-factor-gcf-dos: Factor Completely: GCF, then Difference of Squares (Algebra 2, 3.1F, exercise 37). Supporting skill 3.1.S7.
// Factor a binomial completely, 50x² − 8 = 2(25x² − 4) = 2(5x + 2)(5x − 2): first the greatest common factor with the 1 x 2 factor box (drag the number in front of x
// onto the other term, or drag a term down), then what is left inside the parentheses with the Difference of Squares formula (drag the group up: A² − B² = (A + B)(A − B)).
// Its problems come from its own pattern string (the Drag Equation); Play Solve's expression level 18 (bank/play-solve.js, e17) makes the same kind.
(window.AN_BANK || (window.AN_BANK = {}))["3.1F-factor-gcf-dos"] = {
  id: "3.1F-factor-gcf-dos", version: 1, ref: "3.1.S7", title: "Factor Completely: GCF, then Difference of Squares", section: "3.1", example: 37,
  author: "Aaron Bergmann",
  skills: ["factoring", "greatest common factor", "difference of squares"], tiers: [0], modes: ["demo", "sequence", "calculate", "solo"], engine: "equation", writeRounds: 2, showWork: "steps",
  patterns: { sequence: "Try Another", calculate: "Try Another", solo: "Submit" },
  pattern: "{g=2..6}{a=1,1,2,3,4,5}{b=1..7}{? gcd(a,b)=1 && g*a*a<=150 && g*b*b<=150}{g*a*a}x^2 - {g*b*b} ; factor",
  solve: { pat: "3.1F-factor-gcf-dos" },
  build: function () { return {}; }
};
