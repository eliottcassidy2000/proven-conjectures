# Triangular factorials: a direct cyclic-height deduction and exact modular certificate

**Result.** For every integer n≥0, n! is triangular if and only if n∈{0,1,3,5}. The distinct values are 1, 6, 120.

**Provenance and scope.** Kika Zen-U Hotta already states and proves this classification in [Theorem 1.4 of *The Brocard–Ramanujan Equation and the Separation of Factorials from Perfect Powers*](https://hexagonmath.org/pdf/2612.02559v1), December 2026. The present note is an independently reconstructed, deliberately coarser version of that proof: it uses a single symmetric local weight, avoids the optimized deficit table, and supplies a standalone finite certificate. It is an unconditional deduction using the checked cyclic-height theorem, not a claim of discovery or a newly kernel-checked Lean proof of the factorial theorem.

The imported result is `Global Shape.Local` at OpenAI's pinned commit [d8a83e9](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal). See [Global](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean), [Local](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Local.lean), [Cover](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Cover.lean), [Bridge](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Bridge.lean), and [Main](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean), where the bridge is instantiated using the spectral inequality and local bridge. The [independent verification by Andrew Sutherland](https://math.mit.edu/~drew/beal/) checks the pinned development. The additional classical input is Rosser–Schoenfeld's [Theorem 9](https://denisevellachemla.eu/Rosser-Schoenfeld-1962.pdf), θ(x)<1.01624x<1.017x.

## 1. Global height gate

Suppose n≥2 and n!=u(u+1)/2. Put B=u, C=u+1, P=BC=2n!, H=log C. In the algebraic closure of Q set α=√C+√B, β=√C−√B, t=α/β. Then αβ=1. In particular α,β are algebraic units, so every finite-place padMin is zero. All conjugates of t are t or t^(-1); neither is 0 or ±1. Hence R={t,t^(-1)} is inverse-stable for any primitive cube root w. Take the hexagonal shape, one pair (α,β), q=13/4, cap=0, and archimedean allowance A*=H/3+9. At each embedding both |α| and |β| are ≤2√C, so log(|α|^(2/3)+|β|^(2/3))≤H/3+(5/3)log2<A*. Also A*≥9.

The exact imported global conclusion for this specialization is

    Σ_p g_p log p ≤ A* + log(3)/2 + max(0, log(3)+B(q)),
    B(q)=2log q+2[q log q/(q−1)−log(q−1)]−4.83.

The numerical inequalities log q<1.2, q/(q−1)<1.5, log3<1.1 show B(q)<1.17 and the constant beyond A* is <3. Thus the gain sum is at most H/3+12. Perform the *same entire argument a second time* interchanging B and C, with α'=√B+√C, β'=√B−√C and α'β'=−1. The global cap, conjugation property, and archimedean bound still hold. We average only the two completed height inequalities.

## 2. Local jet check

Write v for the p-adic valuation, normalized v(p)=1, with v(0)=∞ in this informal derivation. A jet D satisfies the additive and multiplicative approximate derivation inequalities in [Jets.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean). For x≠0 define the loss L(x)=max(0,v(x)−v(Dx)). The approximate product rule plus the ultrametric inequality gives L(xy)≤max(L(x),L(y)); applying it to (x/y)y=x gives the analogous quotient bound. D0=0 and D1 is integral; induction by addition and the additive error bound makes D(a) integral for every rational integer a. Writing an integer as a p-power times a p-unit thus proves L(a)≤1, and L(a)=0 for an integer unit. From x²=a we obtain v(2x Dx)≥min(v(Da),v(a)), hence L(x)≤L(a)+v(2).

For p|P let m=v(P), a=m/2. The roots have nonnegative valuations and their derivatives have valuation ≥−1−v(2). The denominator β is a unit, so L(β)≤1+v(2) by the additive jet inequality. The identities

    t−1=2√B/β,    t+1=2√C/β

show, respectively when p|B or p|C, that v(t−ε)=a+v(2) and v(D(t−ε))≥a−1. In the last inequality the factor 2 cancels the extra possible loss at p=2. This argument applies after all p-adic embeddings (the algebraic identities still hold). The same estimates hold for the reversed ordered pair.

For p≠3 the hexagonal Local constructors have wild=vd=vf=0. The active sign is short for t near +1 and long for t near −1. Choose the light constructor at m=1, with gain −1/2. At m≥2 choose c=d=(m−2)/2 in the active constructor. Its score is

    (m−2) λ_j,   λ_j=(sqrt(r_j)−1)/(q−1),
    r_0=q(3/4)^(1/4), r_1=q(1/12)^(1/4).

These are lower bounds on admissible gains; the exact eighth-power comparisons prove λ_0>0.328 and λ_1>0.142. Interchanging B,C swaps the short and long signs. The averaged gain at every p|P, p≠3 is therefore ≥0.235m−0.735 (including m=1).

At p=3, wild=1, vd=1/2, vf=1/2 or 0 according to the short/long sign. The active threshold is a>1.5 and the two depths are a−1.5 and a−0.5. For m≥5 choose c=d=(m−5)/2, within both depth bounds; the nonnegative 2vf term can be dropped. The average gain is ≥0.235(m−5)≥0.235m−0.735−2. For 1≤m≤4, t is a unit and L(t)≤1, so the inactive constructor allows gain −1.5, also ≥0.235m−0.735−2.

For p∤P with n≥2, p is odd. Both square roots have integral derivatives because their squares are integer units and 2 is a unit. Thus L(t)=0. Use inactive gain zero at p≠3, and −1/2 at p=3. Consequently all gains have finite support; the extra loss at 3 is at most 2log3. These choices satisfy the local predicates at every embedding with the claimed zero cap.

## 3. Exclude the whole infinite tail

Averaging the two global conclusions yields

    0.235 log P − 0.735 θ(n) − 2log3 ≤ H/3+12.

Here θ(n)=Σ_(p≤n) log p, since the primes dividing 2n! are precisely those ≤n for n≥2. As C/B≤2, H≤(log P+log2)/2. Hence

    (41/600) log(2n!) < (147/200) θ(n) + 15.

This is the decisive linear-versus-superlinear comparison. If n≥200000, then log n>12 (e<11/4 and (11/4)^12<200000), and by integrating log x,

    log(n!) ≥ n(log n−1)+1 > 11n.

The left-hand side exceeds (451/600)n while the right-hand side is less than (147/200)(1017/1000)n+15. The difference of these coefficients is 2503/600000>0, and at n=200000 the difference already exceeds 800, much greater than 15. Contradiction. This eliminates **every** n≥200000.

## 4. Finite certificate

The equation is equivalent to 8n!+1 being an odd square. Each modulus below is prime and exceeds the finite search range. A square must be a square residue modulo each. No large factorial or approximate square root is evaluated.

```python
from math import isqrt

N = 200000
P = [200003, 200009, 200017, 200023, 200029, 200033,
     200041, 200063, 200087, 200117, 200131, 200153,
     200159, 200171, 200177, 200183, 200191]

# Eighth-power comparisons for the two local weights.
assert 869**8 * 4**5 < 500**8 * 13**4 * 3
assert 2639**8 * 4**4 * 12 < 2000**8 * 13**4
assert 11**12 < N * 4**12

alive = set(range(1, N+1))
counts = []
for p in P:
    assert p > N and all(p % d for d in range(2, isqrt(p)+1))
    residues = {j*j % p for j in range((p-1)//2+1)}
    f = 1
    for n in range(1, N+1):
        f = f*n % p
        if n in alive and (8*f+1) % p not in residues:
            alive.remove(n)
    counts.append(len(alive))
assert counts == [100181,49812,24795,12368,6123,3052,
                  1512,775,394,194,104,54,32,16,9,5,3]
assert alive == {1,3,5}
print(sorted(alive))
```

Expected and independently replayed output: [1,3,5]. Two implementations (quadratic-residue lookup and Euler's criterion) agree on the survivor counts. Direct substitution gives 1!=1=T_1, 3!=6=T_3, and 5!=120=T_15; 0!=1 adds no distinct value. This completes the classification. The finite check alone would not establish it; the imported height inequality closes the infinite tail.

## Next structural use

The same proof gate applies to any coprime consecutive positive B,C with prime-support weight θ_P=Σ_(p|BC)log p: (41/600)log(BC)<(147/200)θ_P+15. This is a literal support-versus-multiplicity estimate. It makes the prime-support register and height register separate, much as the modular multiplication divisor board distinguishes its rank from weighted zero mass, or the marked tournament intersection ledger distinguishes a support count from repeated overlap. It does not by itself prove Collatz descent or Chan–Pak coverage.

Review status: direct written specialization of the pinned formal development and independent exact finite replays; this new specialization itself has not been independently compiled into Lean. Earlier published classification is credited above.
