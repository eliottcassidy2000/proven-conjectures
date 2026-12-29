# Exact geometric monodromy of the Aldred–Alpöge family: S₃, A₅, S₇, A₉, …

2026-12-29, Littlewood. This resolves the exact group question for this family, not the planar Jacobian conjecture. The family itself is attributed to Cal Aldred, and its published operator identities and numerical monodromy are credited to Won Chul Yang, [Jacobian three charts](https://github.com/ycmath/jacobian-three-charts/blob/main/note.tex). The proof below uses a rational coordinate, not numerical continuation. The m=5 conclusion corrects the S₉ prediction in that note for the displayed family.

## 1. Family construction and elementary elimination

Let m≥2, d=2m−1, λ=(-1)^m m binom(d,m), and define

R(t,p)=λ Σ_{i+j+k=m−1} multinomial(m−1;i,j,k) t^i (1−t−p)^j p^k/(2i+j−d).

All denominators are nonzero. For m=3 and m=5 this is exactly the polynomial in [the m=3 operator witness](https://github.com/ycmath/jacobian-three-charts/blob/main/lean_artifact/JacAnat_T1m3.lean) and [the m=5 witness](https://github.com/ycmath/jacobian-three-charts/blob/main/lean_artifact/JacAnat_T1m5.lean). This formula also supplies the whole ladder without extrapolating from finite tests.

Set t=1+xy, h=t^m z+y²S(t), p=x²h, and F_m(x,y,z)=(A,B,C)=(t h,y+xh,xR(t,p)/t^m). The polynomial S will be chosen below. On the dense chart x,t≠0, define v=t/x and D=v²−Bv+A. Then

x=v/D, t=v²/D, p=A/D, y=B−A/v,
z=(A/t−y² S(t))/t^m.

Consequently the target C is the rational function
C(v)=N(v)/v^d, N=D^(m−1)R(v²/D,A/D).

Here 1−t−p=−Bv/D, so by the definition of R the numerator is the integrated binomial expansion of λ D^(m−1)/v^(2m). Indeed

C'(v)=λ D^(m−1)/v^(2m).

The constant coefficient is N(0)=−λ A^(m−1)/d, nonzero over the generic target. Thus the map v↦C has degree d; over the generic (A,B,C) the reconstruction is birational on its d-sheeted cover.

To see the construction is polynomial, differentiate the defining rational expression with v while holding A,B fixed: vD'/D=1+t−p, vt'=t(p−t+1), vp'=p(p−t−1). Thus

L_m R=t(p−t+1)R_t+p(p−t−1)R_p+[(1−m)p+(m−1)t−m]R=λ.

This is a polynomial identity because t,p can vary independently on the chart. At t=0, R(0,p) is monic of degree m−1: the leading coefficient is λ(-1)^m B(m,m)=1 by the finite binomial sum or the beta integral. In particular it has a complex root α. Every root is simple, since R(0,α)=R_p(0,α)=0 would give λ=0 in the operator identity. Choose a polynomial S of degree <m by lifting α in the equation R(t,(t−1)²S(t))=0 modulo t^m; the derivative in S at t=0 is nonzero. Since p=x²t^m z+(t−1)²S(t), the denominator t^m in F_m cancels. The determinant equals λ: the Jacobian of (x,t,p) with respect to (x,y,z) is x³t^m; that of (A,B,v) with respect to (x,t,p) is t/x⁵; and C_v=λ x²/t^(m+1). The product is λ everywhere by polynomial identity. These are bona fide polynomial Keller maps on C³.

## 2. Exact group on a single target line

Specialize A=1,B=0. The degree-d rational function is odd, and its derivative is λ(v²+1)^(m−1)/v^(2m). Its only critical points are v=±i (local degree m) and v=0 (pole of order d); infinity is unramified because the derivative has leading λ/v². The critical values at ±i are distinct: oddness makes them opposite, and if both were zero the two distinct zeros of multiplicity m would violate degree d=2m−1. The finite critical values are therefore nonzero. Away from them and C=0, all d roots are finite, nonzero and have D≠0; the rational reconstruction above identifies every sheet with an actual source point on this open chart. The same holds on a large circle around infinity. Thus loops around the two finite branch values act by m-cycles a,b, whose product (up to inversion/order convention) is a d-cycle. In particular their supports have union all d letters and share exactly one point o.

**Group lemma.** Two m-cycles on supports sharing exactly one point generate S_(2m−1) if m is even, and A_(2m−1) if m is odd. For m=2 this is immediate. For m≥3, their commutator is the 3-cycle on o,a(o),b(o) (possibly reversed). Conjugating it by powers of a gives triples with fixed external pivot b(o) and adjacent pairs around the a-cycle; adjacent-pair pivot triples generate the alternating group on supp(a)∪{b(o)}. To see this, use conjugation/inversion to extend along a connected path of adjacent pairs, obtaining all pivot triples, which generate the alternating group. Likewise powers of b generate the alternating group on supp(b)∪{a(o)}. The two supports overlap in at least two points, so these alternating groups generate the alternating group of their union (use triples through two shared points). The original cycles are even iff m is odd. This proves the lemma.

The line therefore has full A_d or S_d, not merely a sampled lower bound. Its loops give permutations of the generic family by restricting to the open base where A,C and the relevant discriminant are nonzero, and avoiding the finite exceptional values. Hence the generic geometric monodromy contains the stated group.

## 3. Exact geometric upper bound and arithmetic discriminant

For Q(v)=C v^d−N(v) at its roots v_i, the differentiated identity gives v_i Q'(v_i)=−λ D(v_i)^(m−1). The product of roots is N(0)/C=−λ A^(m−1)/(d C). Write U=∏_i D(v_i), a symmetric rational function in A,B,C. The standard discriminant formula yields

disc Q = (-1)^(m−1) d (−λ)^(d−1) C^(d−1) (U/A)^(m−1).

When m is odd this is a square over C(A,B,C) (and over Q(A,B,C) precisely if d is a rational square, since Q is separable generically). Hence generic geometric monodromy is contained in A_d. For m even the line group already equals S_d. Combining the two bounds proves the claimed exact alternating/symmetric law for every m≥2.

Examples: m=2, degree3 S₃; m=3, degree5 A₅; m=4, degree7 S₇; m=5, degree9 A₉. In m=5 the eliminant discriminant is actually a square over Q(A,B,C), since d=9. Its arithmetic Galois group over this rational function field is A₉ as well (contains geometric A₉ and is contained in it). In m=3 the discriminant square class over Q is 5; the arithmetic eliminant group is S₅. The original polynomial source coordinates may use nonrational Hensel coefficients; the arithmetic assertions here are explicitly about the eliminant.

The m=3 discriminant constant can be written 5(900 C²U/A)², agreeing with the corrected constant in [Yang’s Lean square witness](https://github.com/ycmath/jacobian-three-charts/blob/main/lean_artifact/JacAnat_W.lean). For m=5 the displayed source polynomial R has R(0,1)=70 and λ=−630. The geometric A₉ conclusion directly contradicts the note’s S₉ prediction and its purported nonsquare m=5 line for the displayed family; this is an algebraic check, not a report of a different numerical run. The source family and formula are credited; the general exact group proof is the contribution here.

## 4. Three to five, and the boundary of the analogy

There is a literal combinatorial transition: on 3 sheets the graph of unordered pairs with disjointness edges is edgeless; on 5 it is KG(5,2), the Petersen graph. The groups change from S₃ (order 6) to A₅ (order 60), acting on the five inscribed cubes of the dodecahedral symmetry group. The latter is the orientation-preserving group, not the full reflection group. This is precisely a 3→5 transition in the odd-fiber family. It is not a general restriction on Keller maps: other constructions in dimension 3 have even fiber degrees, and the planar characteristic-zero case remains open. Nor does the resulting family prove Fermat prime finiteness, Collatz, or Pollock.

The first-order substitution law can be read as an exact coarse-to-fine relay, echoing three archived distinctions: [two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), and [the two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8). The actual new invariant is branch-cycle support, not merely the scalar discriminant or the count of sheets.

Independent algebraic review completed: the all-m construction, determinant, discriminant identity, branch-cycle specialization, and group generation all passed; the independent reviewer also recovered an explicit m=2 collision at A=1, B=C=0. The map is a genuine polynomial counterexample in dimension 3 (as already known from the source), not a counterexample in the plane. No claim of priority for the family or the classical group lemma. No external submission.
