# Exact rational witness height H_3(7)=3289

30 December 2026. This is a completed fixed-mass theorem integrating the finite classifications and independent arithmetic reviews; it is not the general primitive-recursive cubic rational-solubility conjecture.

**Theorem.** Let F be an integral polynomial in arbitrarily many (finitely many) variables, total degree at most three and coefficient L1 mass at most seven, with like terms collected. If F has an affine rational zero then it has one of height at most 3289, where height is the maximum of the absolute reduced numerator and positive reduced denominator of each coordinate. The bound is sharp. Thus H_3(7)=3289.

## Exhaustive reduction to finite support

The [reviewed mass-six theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e8f598eb54b073ba4a33d74e8f4d887eab87f44) gives H_3(6)=63. For exact mass seven:

1. If the constant vanishes, the origin is a zero. A nonzero constant polynomial is insoluble. Otherwise normalize the constant C to be positive by negating if necessary, and assign zero to unused variables.
2. If any active variable occurs only linearly, write F=xG(y)+B(y), G≠0. The degree of G is at most two. A polynomial of individual degree at most two that vanishes throughout {-1,0,1}^r is zero, by iterated univariate root bounds. Thus specialize y in that grid where G(y)≠0, and take x=−B(y)/G(y). Both coefficient banks are nonempty (B contains C); they partition the mass of seven, so both evaluations have magnitude at most six. This gives an actual rational zero of height at most six, independently of arity.
3. With one active variable, the rational-root theorem bounds reduced numerator and denominator by six (nonzero constant and leading term each leave at least one mass unit for the other).
4. Otherwise every active variable is marked by a monomial in which it has exponent at least two. At degree ≤3 one monomial cannot mark two variables. Hence there are r distinct marking monomials and 2≤r≤7−C≤6. There is no remaining degree-one case.

The following disjoint table includes every possible residual support:

| Marked active variables | Total degree | Positive C | Height bound | Certificate |
|---:|---:|---:|---:|---|
|2|2|1–5|5|[Quadratic classification and replay](https://github.com/eliottcassidy2000/each-problem/commit/b39f5cb241a166b14da6bbf07011c033f96f30f1), [independent binary quadratic proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/9b69cce9b5fa017592d1c34b360f62f250e19528)|
|2|3|1–5|3289|[Rational-infinity branch](https://github.com/eliottcassidy2000/proven-conjectures/commit/a696a07fbcc5fa6add460c0cd7b7cca1e354a045) and [no-infinity branch](https://github.com/eliottcassidy2000/proven-conjectures/commit/4a4e3a6374ecd7d337189b2e022ae6684fc7e4b4)|
|3|2 or 3|1–4|30|[Complete ternary theorem](https://github.com/eliottcassidy2000/each-problem/commit/f4b84fb3cac709d48c6594f1764d04b8fb221ad5), [replay](https://github.com/eliottcassidy2000/each-problem/commit/3c529be2bdf3c7336a373061686b82b2e85e21bc), [independent review](https://github.com/eliottcassidy2000/each-problem/commit/044df64876a50e1c01fa3ccc684f47b4a3a4717f)|
|4|2 or 3|1–3|7|[Complete four-variable theorem](https://github.com/eliottcassidy2000/each-problem/commit/a22e6c992b200d44fdbb2d14585d1de265f6bf1b), [replay](https://github.com/eliottcassidy2000/each-problem/commit/e81c7576e50bde595a5487dcdddd2e6d677880c1), [independent audit](https://github.com/eliottcassidy2000/each-problem/commit/d03aaa2cc06de1b9f9d2106f5d57a5a6fde746b6)|
|5|2 or 3|1|4|[Cauchy surplus-one theorem and replay](https://github.com/eliottcassidy2000/each-problem/commit/3c81d860337fbe1dedcbee0312c502b2ca71efb0)|
|5|2 or 3|2|2|[Cauchy saturated constant-two theorem and replay](https://github.com/eliottcassidy2000/each-problem/commit/5cfc596d9775bea9e389a66b5534a5840a2c8a49)|
|6|2 or 3|1|3|[Reviewed all-rank minimum-support theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079)|

## Residual support checks

**Binary quadratics.** Both squared coefficients nonzero, 280 signed-coordinate-permutation classes (1452 normalized named forms). Exact H≤5 grid gives 150 soluble classes (777 named forms). All 130 residual classes have elementary exclusion: 55 strictly positive, 56 primitive mod4, 6 mod8, 2 mod16, 9 mod9, 2 irrational square equations. The 280-class orbit count was independently reproduced in [Sierpinski's audit](https://github.com/eliottcassidy2000/each-problem/commit/044df64876a50e1c01fa3ccc684f47b4a3a4717f). Completing squares, exhaustive primitive projective residue checks, and prime-factor parity prove the negative cases rather than assuming them from a height cutoff.

**Ternary.** 51349 signed-coordinate classes, 1815552 named forms, 1814792 soluble and 760 insoluble. The source contains exact small-grid search, certified late witnesses, strict positivity/modular obstructions and twelve late cubics reduced to previously proved binary exclusions or classical Fermat descents. Independent audit runs the original replay, reproduces the orbit count by Burnside, checks the reductions and independently excludes height ≤29 for the sharp H30 equation 1−2(x³+y³+z³)=0. One witness is (2/5,17/30,19/30).

**Four variables.** 64540 signed-coordinate classes and 12190000 named normalized forms. Exact replay plus explicit late witnesses gives 12189693 soluble; remaining 307 forms are strictly positive quadratics in 16 orbits. The independent audit verifies Burnside counts for all three constants and both degrees, reproduces the complete replay and checks the sharp H7 example by a different exact hash search.

**Five variables.** For C=1 there are six coefficient units after the constant, with five distinct marks, so forming a five-mark selection and adding one arbitrary monomial (including repetition) captures all forms. Repeated monomial indices represent doubled coefficients. Independently running the published code gives 330480 unsigned multisets, 3521 permutation orbits and 19906560 normalized forms: 19871495 height-one witnesses, 34970 additional at height two, 40 additional at height three. The residual 55 named forms consist of 35 strictly positive quadratics and 20 copies of the cubic 1+Σx_i²+x_3x_4x_5, which has witness (1,0,−4,−3,−3) of exact height four. The positive forms use one doubled positive square, a single signed linear term or a single signed cross term; completing squares or |uv|≤(u²+v²)/2 suffices.

For C=2, the five remaining units are exactly the five distinct marks, each x_i² times 1 or a named variable. Independently running the published program gives all 6^5·2^5=248832 normalized forms, 241446 H1 witnesses, 7385 further H2 witnesses, and just the all-positive-square obstruction. No C≥3 hard five-variable case is possible.

**Six variables.** C=1 and exactly six single unit marking terms: the all-rank functional-digraph theorem applies without extrapolating its finite checks. In rank ≥3 only the all-positive-square case is nonsoluble, with every other input explicitly constructed at height ≤3. Two-variable Fermat obstructions from that theorem cannot survive at rank six: the additional mixed components or square loops supply the constructive repair.

## Binary exact-cubic arithmetic and independent review

There are 7789 canonical marked exact-mass-seven cubics in two variables. Their rational projective infinity condition (binary leading cubic) is an exact rational-root test, giving 6533 with and 1256 without a rational infinity point. Closed classes:

| branch | soluble | insoluble |
|---|---:|---:|
| rational infinity | 5387 | 1146 |
| no rational infinity | 913 | 343 |
| total | 6300 | 1489 |

The first branch has 1146 residual smooth charts on 516 distinct minimal elliptic models. A rational infinity point identifies each original cubic over Q with its Jacobian. The source computes both ternary-cubic and binary-quartic invariants, tests actual rational fourth/sixth-power scaling, computes minimal models and exact conductors, proves central L-value nonvanishing with directed rational intervals and explicit tails, and invokes modularity/Kolyvagin to obtain rank zero. Exact Nagell–Lutz candidate enumeration bounds the torsion cardinality by the already known number of rational infinity points on every chart. Thus these residual charts have no affine point. No BSD assumption is necessary.

The second branch closes congruence obstructions and 120 everywhere-locally-soluble but globally-insoluble affine charts, corresponding to forty **signed-coordinate-permutation classes** of homogeneous ternary cubics, not necessarily distinct under all GL_3(Q) transformations. Explicit Fisher descent data account for 21 classes; the remaining 19 use exact minimal models, rigorously certified L-value/derivative information, and geometric exclusion including the two rank-one physical fibers. The [independent arithmetic reviewer](https://github.com/eliottcassidy2000/proven-conjectures/commit/1c6324c9d1b32977c663fd66c0ddce94bbcdf668) replayed both source proofs, independently matched all 516 minimal models/rank/torsion records with primary Cremona allcurves data, verified all 21 literal Fisher rows, and checked the 19 remaining model arguments including the two rank-one exclusions. The [independent Sierpinski review](https://github.com/eliottcassidy2000/each-problem/commit/044df64876a50e1c01fa3ccc684f47b4a3a4717f) additionally recomputed the 7789 class count. Another audit reran the stage-one program and exactly checked all 203 early tangent-exit witnesses using BigInt, independently of floating-point evaluation. The details and branch proof links are consolidated in the [all-arity ledger](https://github.com/eliottcassidy2000/each-problem/commit/b7c35b1e61b654cb967af8b054ed5b052b54aff4).

This completes the upper bound for every possible support, not merely every tested equation.

## Sharpness: exact coordinatewise lower bound

Consider F_c(x,y)=c+(1−x)y²−(5−c)x³, c=2 or 3, both exact mass seven. x=1 is never a zero. For reduced x=a/b, b>0,
D=((5−c)a³−cb³)(b−a)
must be a nonnegative integer square, and |y|=sqrt(D)/|b(b−a)|. This follows by multiplying the expression for y² by the square b²(b−a)²; a rational square root of an integer is an integer. Reduce the resulting numerator and denominator. The [source sharp replay](https://github.com/eliottcassidy2000/proven-conjectures/commit/a696a07fbcc5fa6add460c0cd7b7cca1e354a045), the independent Sierpinski replay, and a separate direct scan all agree that the only unsigned-y solutions through coordinatewise height 3289 are:

- c=2: (291/316,3289/1580),
- c=3: (316/291,3289/1455).

For a standalone independent sharpness replay:
```js
const H=3289;
function gcd(a,b){a=Math.abs(a);while(b){const t=a%b;a=b;b=t}return a}
for(let c=2;c<=3;c++){let hits=[];
for(let b=1;b<=H;b++)for(let a=-H;a<=H;a++){
 if(gcd(a,b)!==1||a===b)continue;
 const D=((5-c)*a**3-c*b**3)*(b-a);if(D<0)continue;
 let k=Math.floor(Math.sqrt(D));
 while((k+1)*(k+1)<=D)k++;while(k*k>D)k--;
 if(k*k!==D)continue;
 const e=b*Math.abs(b-a),g=gcd(k,e);
 const x=k/g,y=e/g;
 if(Math.max(Math.abs(a),b,x,y)<=H)hits.push([a,b,x,y]);
}
const want=c===2?[[291,316,3289,1580]]:[[316,291,3289,1455]];
if(JSON.stringify(hits)!==JSON.stringify(want))throw Error("sharp");
console.log(c,hits);
}
```
The largest intermediate D is bounded in absolute value by 10H^4<2^53, so integer arithmetic is exact and the square-root seed is corrected by exact comparisons. Positive denominators and gcd guards test all possible reduced x. These two positive rational pairs prove existence at height 3289, and absence of any smaller-height pair proves sharpness.

Combining every upper bound with this lower bound yields H_3(7)=3289. A finite-domain decider now follows by arbitrary-arity elementary gates and a bounded rational grid. This proves no primitive-recursive height bound as S varies, no unrestricted rational-zero decision algorithm, and no generalized cubic halting encoding.
