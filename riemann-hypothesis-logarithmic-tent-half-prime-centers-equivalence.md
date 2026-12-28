# Reviewed conditional equivalence — Riemann Hypothesis and eventual prime-only log-tent positivity

**Scope:** rigorous equivalence of a concrete arithmetic inequality to the classical RH, not an unconditional RH proof or a priority claim. The complete proof and numerical diagnostic are in [each-problem, immutable proof](https://github.com/eliottcassidy2000/each-problem/commit/f4c2d1c090405c9393ed0bcb2625295841d5f4e9).

Let w(u)=log u for 1≤u≤2, log(4/u) for 2≤u≤4, zero otherwise. Define D(X)=X−Σ_p log(p)w(p/X). These statements are equivalent:
* RH;
* D(X)>0 eventually, or D(n)>0 for all sufficiently large integers n;
* D(p/2)>0 for all sufficiently large primes p;
* D(X)≥−B√X eventually for some finite B.

The RH⇒positivity direction is quantitative: liminf D(X)/√X≥2(√2−1)^2−(1+√2)^2(2+γ−log(4π))=0.0739224373... . The proof uses the classical smoothed von Mangoldt explicit formula, the ξ logarithmic-derivative sum, and the nonnegative excluded square-prime mass. The Mellin transform W(s)=((2^s−1)/s)^2 is zero-free on Re(s)>0; Landau's nonnegative transform argument proves the reverse implication. The half-prime sampling equivalence needs the curvature debt between samples: in t=log X, derivative jumps of D(e^t) are nonpositive between consecutive half-prime centers, hence the lower interpolation error is at most e^b(b−a)^2/8. [Baker–Harman–Pintz](https://doi.org/10.1112/plms/83.3.532) makes this O(X^0.05), hence below the allowed √X loss. The integral-prime-square asymptotic uses the classical prime number theorem, not RH. All dependencies are named in the proof; the numerical scan is diagnostic, not used to establish any of the equivalences.

No claim that positivity eventually holds unconditionally. It is exactly the remaining prime inequality needed to deduce RH.