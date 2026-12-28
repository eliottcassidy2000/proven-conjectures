# Triangular factorials: 1, 6, and 120

**Status:** Complete checked mathematical deduction from the pinned cyclic height theorem of OpenAI's December 14, 2026 Lean development, plus a finite exact modular certificate. Independently reviewed by a second mathematical agent. This is not a new formalization of the full deduction, nor a claim of priority or a new proof of the imported height theorem.

**Prior resolution:** Kika Zen-U Hotta's [December 15, 2026 preprint, Theorem 1.4](https://hexagonmath.org/pdf/2612.02559v1) gives this same classification using the cyclic height result and a stronger finite cutoff of 8000. The following independent simplification replaces its detailed prime multiplicity table with a single coarse linear bound and tests the larger remaining range by modular sieving. Credit for the external result and the height method is retained.

## Theorem

For positive integers n,u,
`n! = u(u+1)/2`
holds exactly for (n,u)=(1,1),(3,3),(5,15). Equivalently the only positive numbers both triangular and factorial are 1,6,120. If 0! is allowed, it repeats the value 1.

## 1. Imported theorem and precise hypotheses

Use the hexagonal case of the formally established cyclic global height inequality at the immutable revision [d8a83e95f2784780115951f4e26343f0de305676](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676). Its exact sources are:

- [Cyclic/Global.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean): definition of Global, inverse stability, prime sum, budget.
- [Cyclic/Local.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Local.lean): active, light and inactive constructors.
- [Cyclic/Cover.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Cover.lean): hexagonal degree 3, flag weights and discriminant.
- [Jets.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean): approximate derivatives on the p-adic algebraic closure, not merely on the base field.
- [Cyclic/Bridge.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Bridge.lean) and [Main.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean): the instantiated proof term is global_of_spectral applied to the proved Spectral.inequality and localBridge. Its type is Global Shape.Local.

The underlying Beal development at that revision has undergone [independent Lean kernel and comparator checks by Andrew Sutherland](https://math.mit.edu/~drew/beal/). The present factorial deduction is a paper-and-integer-computation application of the imported theorem; it is not represented as one of those Lean-checked challenge statements.

Here is the specialized inequality, paraphrased with the parameters needed below. Let α,β be algebraic numbers that are p-adic units under every embedding, and let t=α/β not be 0,1,−1. Suppose every conjugate of t is in R={t,t⁻¹}. Take a primitive cube root of unity w. Then R satisfies the Global inverse-stability condition whether an embedding fixes w or not. Use one pair (α,β), q>1, cap=0. If A≥9 bounds log(|σ(α)|^(2/3)+|σ(β)|^(2/3)) for every complex embedding, and each finite-place gain g_p (finitely supported) is admissible uniformly over embeddings, Global yields

    sum_p g_p log p ≤ A + log(sqrt(3)) + max(0, log 3 + Budget(q)),
    Budget(q)=2 log q + 2(q log q/(q−1)−log(q−1))−4.83.

For clarity, the local active and light conditions used here are these. Put w_p=1 if p=3 and 0 otherwise. The short flag j=0 is near +1, and the long flag j=1 near −1. If v_p(t−(−1)^j)≥s>3w_p/2 and the derivative has valuation ≥s−1 for every allowed jet, put
`D_j=s−(3/2−j)w_p`,
`r_0=q(3/4)^(1/4)`, `r_1=q·12^(−1/4)`.
The light gain is `(1−j)w_p + min(0,D_j−1)`.
For 0≤d≤c≤D_j and d≤D_j−1 the active gain is
`(1−j)w_p + 2( sqrt(r_j d(2c−d))−c )/(q−1)`.
The inactive condition gives gain zero when p≠3 and t and its derivative have valuation at least zero with v(t)=0. These expressions are direct substitutions in the named Lean definitions; no use is made of a stronger conjectural ABC inequality.

## 2. Establishing the hypotheses for a consecutive pair

Assume n≥300000, and let B=u,C=u+1, P=BC=2n!. We also use the reversed ordered pair B,C. Set α=√C+√B, β=√C−√B using choices in the algebraic closure. Then αβ=C−B=±1. Both square roots and hence α,β are algebraic integers. Their product being a unit makes both units at every finite place, so the common local height cap really is zero. They are nonzero, their ratio is not ±1, and changing either square-root sign sends t to its inverse (changing both leaves t fixed). Thus the conjugacy and inverse-stability hypotheses hold.

For every complex embedding the modulus of either α or β is at most 2√max(B,C). For consecutive positive integers max(B,C)≤√(2P), so

    log(|σ(α)|^(2/3)+|σ(β)|^(2/3))
      ≤ (log P)/6+(11/6)log 2.

Take A=(log P)/6+10. It exceeds that bound and 9.

### A local jet calculation, including 2 and 3

Fix a prime p, a normalized valuation v=v_p on the algebraic closure of Q_p and any jet D in the pinned theorem. Its defining addition and multiplication errors have valuations at least min(v(x),v(y)) and v(x)+v(y), respectively.

Define loss L(z)=max(0,v(z)−v(Dz)) for z≠0. The jet rules give D(0)=0, integrality of D(1) and D(−1), and by induction of D(a) for every rational integer a. Applying the product rule and solving it for the derivative of a quotient shows

    L(xy), L(x/y) ≤ max(L(x),L(y)), x,y≠0.

For an integer a≠0 write it as a p-power times a p-adic unit integer. Since D(p) is integral and the derivative of the unit integer is integral, L(a)≤1; for p not dividing a, L(a)=0. From the product rule on z²=a we also get

    L(z)≤L(a)+v(2).

The same loss bound holds for negation, by the addition rule at z and −z. These are inequalities for every jet, on the actual domain in Jets.lean.

If p divides P let m=v_p(P). Exactly one of B,C is divisible by p. Use j=0 if p divides B and j=1 if it divides C. The identities
`t−1=2√B/β` and `t+1=2√C/β`
give the exact matching valuation m/2+v_p(2). Each square-root loss is at most 1+v_p(2); β is a unit, so the addition bound gives the same loss for β. The quotient/product rule now gives the matching difference derivative valuation at least m/2−1. This explicitly handles p=2: its additional numerator valuation compensates the extra square-root derivative loss. Thus the local JBound holds with s=m/2.

For p not dividing P, p is odd and is not 3 for the present n. Both roots are units with integral derivatives, β is a unit with integral derivative, and t and its derivative are integral with t a unit. The inactive gain zero applies uniformly. This also proves finite support.

## 3. A coarse gain bound without the preprint's weight table

Select q=13/4. Define λ_j=(√r_j−1)/(q−1). We have

    λ_0 > 328/1000,   λ_1 > 142/1000,
    (λ_0+λ_1)/2 > 7/30.

These strict rational inequalities follow by raising positive quantities to the eighth power:

    (869/500)^8 < 3·13^4/4^5,
    (2639/2000)^8 < 13^4/(12·4^4).

Both comparisons use integer cross multiplication.

At p≠3 with m=1, the light gain is −1/2. When m≥2, choose c=d=(m−2)/2; these meet the active inequalities since D_j=m/2. Its gain is λ_j(m−2). After swapping B,C, the matching flag switches, and averaging the two *global* inequalities (not selecting a different ordering at each prime) gives mean gain at least

    (7/30)m−3/4.

This holds for m=1 since −1/2≥7/30−3/4, and for m≥2 by 2·7/30<3/4.

At p=3, m≥5, choose c=d=(m−5)/2. Both flag depths and the strict activation threshold allow this choice. Ignoring the nonnegative short-flag bonus, the mean gain is at least (7/30)(m−5)≥(7/30)m−3/4−1/2. Thus the sole extra cost is (1/2)log 3.

For q=13/4, log q<1.4, q/(q−1)<1.5, log(q−1)>0, log 3<1.1. The discriminant plus budget term is consequently <4. Applying the inequality in each order and averaging gives

    (7/30)log P − (3/4)theta(n) − (1/2)log 3
       < (log P)/6 + 14,

where theta(n)=sum_{p≤n}log p, since P=2n! has exactly those primes for n≥2. Rearrangement gives the simple contradiction gate

    (1/15)log P < (3/4)theta(n)+15.             (*)

The elementary logarithm bound log(n!)≥n(log n−1) follows by integrating log x from 1 to n. Use the unconditional classical [Rosser–Schoenfeld 1962, Theorem 9](https://denisevellachemla.eu/Rosser-Schoenfeld-1962.pdf#page=8), theta(x)<1.01624x for x>0. Substituting in (*) forces

    (log n−1)/15 < 0.76218+15/n.

But n≥300000>2^18 and log 2>0.693, so the left side exceeds (18·0.693−1)/15=0.764933..., while the right side is ≤0.76223. The log 2 lower bound is certified by the first three positive terms of its atanh series, 2(1/3+1/81+1/1215)>693/1000. The upper logarithm bounds used above follow by the Taylor lower bounds e^(.7)>2, e^(1.1)>3. Contradiction. This proves that every solution has n<300000.

## 4. Exact finite certificate

A necessary condition for triangularity is that 8n!+1 be an integer square. Test its quadratic residuosity at the following 20 primes, each larger than 300000:

    300007,300017,300023,300043,300073,
    300089,300109,300119,300137,300149,
    300151,300163,300187,300191,300193,
    300221,300229,300233,300239,300247.

Start with every integer 1≤n<300000. After each modulus the surviving counts are:

    149522,74776,37340,18715,9397,
    4626,2343,1167,600,290,
    135,80,50,28,18,
    8,5,4,4,3.

The final set is exactly {1,3,5}. Verify primality by trial division; modular factorials are updated by one multiplication per index; square residue tables include zero. All operations in the supplied JavaScript certificate are exact integers well below 2^53. Finally 1!=1=1·2/2, 3!=6=3·4/2 and 5!=120=15·16/2. Hence the theorem follows.

Run `node verify.js` (no libraries or network). The expected last line is `survivors: 1,3,5`. A failure of a primality check, survivor count, exact slope check or final set fails the run. This is a deterministic finite exclusion, not a heuristic independent-residue probability argument.

## 5. Scope and review receipt

- Imported global theorem: Lean development at the immutable revision linked above; exact definitions and proof term inspected. Sutherland's verification applies to the Beal development, not this downstream factorial application.
- New downstream calculation: the simpler constant-gain bound, n<300000, and the 20-modulus certificate were derived and replayed by Littlewood. The earlier Hotta proof has priority for the classification.
- Independent mathematical review checked the conjugacy condition, unit cap, exact p=2 derivative loss, p=3 depth, uniform support, both-order averaging, rational slope comparisons, archimedean estimate and final cutoff, and agreed the proof is a valid deduction from the pinned theorem. The finite search was separately rerun and is supplied below; no full new Lean formalization or journal review is claimed.
- This settles precisely the triangular-factorial equation using the imported theorem. It is not an elementary proof, not a proof of the height theorem itself, and not an assertion about other factorial shifts or arbitrary perfect powers.

## Archive bridges

[Odd-square abundancy support](https://github.com/eliottcassidy2000/each-problem/commit/8e9dd62569b6a2b1b7404e59c737387a9d01f415), [factorial-offset valuation gate](https://github.com/eliottcassidy2000/each-problem/commit/627e7f8317187033f094f2ee57af11eacf12a4e1), and [prime-power carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675) distinguish prime valuation data, named factor assignment, and absolute height. Here the formal cyclic inequality provides exactly the missing height barrier that local congruences alone cannot supply.
