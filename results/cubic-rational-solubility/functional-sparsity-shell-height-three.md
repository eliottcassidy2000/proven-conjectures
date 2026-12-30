# Exact height-three bound for minimum-support cubics

30 December 2026. Complete **scoped** theorem, independently audited by Euclid. This is not the unrestricted cubic rational-solubility conjecture. Original research [Hardy](https://github.com/eliottcassidy2000/each-problem/commit/b30e8b332d25e0d595431d8e96258015e0a79909), independent [Euclid proof, sharpness and replay](https://github.com/eliottcassidy2000/each-problem/commit/69708c93a16ae4e379015e29cf2b5b3630d26788). Classical Fermat descent theorems invoked explicitly below; this is not a Lean proof or a claim of IΣ₁ formalization.

If some active variable occurs only linearly, write p=xA(y)+B(y), A nonzero degree≤2. A does not vanish identically on {-1,0,1}^r by iterated univariate root bounds. Select a grid point with A≠0; x=−B/A has numerator and denominator bounded by S. If c_0=0 the origin suffices. Thus the theorem below addresses the minimum coefficient-mass shell after those simple cases are removed.

## 4. Exact extremal sparsity theorem (new constructive branch)

Let p be a degree-at-most-three integer polynomial of coefficient mass S, nonzero constant c_0, and r active variables each with individual degree at least two. Cauchy's support observation: for each remaining active variable select a monomial in which its exponent is ≥2. No degree≤3 monomial can serve two variables. Thus r≤m≤S−|c_0|≤S−1.  On the extreme r=S−1, all inequalities are equalities. Normalize so c_0=+1; all r nonconstant coefficients are ±1, and the monomials are precisely one per variable, each of type x_i², x_i³, or x_i²x_j with j≠i. These are loops (of square or cube type) or a single directed arc from i to j. This is a genuine functional digraph, not the full cubic coefficient hypergraph.

**Theorem.** In this extremal family every soluble input has rational witness height ≤3. After normalizing the constant sign, the only nonsoluble inputs are:
1. 1+Σ x_i²;
2. a single mixed edge into a positive square, on exactly two variables, 1+y²±x²y;
3. a single mutual two-cycle on exactly two variables, 1±x²y±xy².

Proof by evaluation and the two classical Fermat descent theorems. If there is a pure cube, set its variable to minus its coefficient and all others to zero. A negative pure square likewise gives a ±1 witness. Hence from now on every terminal loop is a positive square.

If there is a directed path i→j→k on three distinct variables, set x_i=1, x_j=−c_i, all others 0, where c_i is the sign of the outgoing monomial at i. Only that monomial survives and cancels 1. Otherwise every component is a star into a square loop, an isolated square loop, or a two-cycle; a tail into a two-cycle or a longer tail into a loop would give the previously treated distinct path.

* A star with ≥2 leaves has a witness on the center and two leaves. Set the center to ±1 to make one leaf coefficient negative. If both signs become negative, choose both leaves 1, giving 1+1−1−1=0. If signs differ, take negative leaf 3/2 and positive leaf 1/2, giving 1+1−9/4+1/4=0.
* A single-edge star block (excluding the global constant) attains −3 and 2: choose the center sign to make its mixed term negative or positive, and the leaf 2 or 1 respectively. Sign-normalize any two-cycle by changing each variable sign, obtaining x²y+xy²=xy(x+y), which attains 2 at (1,1), and −2 at (−1,−1).
* If at least two distinct mixed components occur and one is a star edge, combine its −3 with 2 from another mixed block. If both are two-cycles, use (−2,1/2) and (−2,−1/2), giving respectively 3/2 and −5/2, summing −1.
* If exactly one single-edge star remains with an isolated positive square w, choose center sign making its mixed term negative, center magnitude 1, leaf 3/2, w=1/2. If exactly one two-cycle remains with an isolated square, take its −2 value and w=1. Every unspecified variable in these constructions is zero.

This leaves exactly the three exceptions. Positive squares are immediate. For one edge normalize the sign, then 1+y²+x²y=0 requires r=−y>0, with x²=(r²+1)/r. Write r=a/b>0 reduced. Since gcd(a²+b²,ab)=1, both a²+b² and ab must be integer squares. Coprimality then makes a and b squares, contradicting Fermat's classical theorem that two nonzero fourth powers cannot sum to a square. For a two-cycle normalize signs. A rational zero yields an integer equation ab(a+b)=−d³ with gcd(a,b,d)=1, d>0. The common divisor g=gcd(a,b) has g³|d³, thus g|d, hence g=1. Now a,b,a+b are nonzero pairwise coprime signed integers, each necessarily a signed cube by unique factorization. Their relation contradicts Fermat's Last Theorem for exponent 3. No additional cases.

This is an independent primitive-recursive decision/witness compiler for the extremal shell. For degree exactly 3, simply omit the all-quadratic forms. In particular every r≥3 extremal input except the definite all-square polynomial is soluble. No Laver clock evaluation is required. The r=S−2 shell is a natural next test: one additional coefficient/monomial can join ports that the functional digraph had already classified.

Finite replay: for each r≤5, enumerate the (2(r+1))^r assignments of a signed pure square, signed pure cube, or signed outgoing mixed monomial at every named variable. Apply the constructive cases above and verify each proposed witness by scaling all coordinates by 2 and evaluating 8p in integers. Results:
| r | all assignments | exact constructed zeros | classified exceptions |
|--:|--:|--:|--:|
| 1 | 4 | 3 | 1 |
| 2 | 36 | 27 | 9 |
| 3 | 512 | 511 | 1 |
| 4 | 10,000 | 9,999 | 1 |
| 5 | 248,832 | 248,831 | 1 |

259,384 assignments, 259,371 explicit checked zeroes. No exceptions inferred from finite absence; the descent arguments prove them independently. 


## Optimality (Euclid)

For 1+y²+x²y−z²y, the opposite-sign shared-sink construction gives height 3. If all reduced numerators and denominators have magnitude ≤2, then y≠0 has magnitude t∈{1/2,1,2} and |x²−z²|=t+1/t∈{2,5/2}. The possible squares at height≤2 are {0,1/4,1,4}; none of their pairwise differences have either magnitude. Therefore height 3 is optimal.

This establishes Cassidy's proposed q(5+S) strict inequality in the extremal shell whenever the inverse exponent-period q is defined, because q(k)≥k, but the actual solver here uses only height 3. For the remaining general case neither q totality nor comparison against cubic heights follows.
