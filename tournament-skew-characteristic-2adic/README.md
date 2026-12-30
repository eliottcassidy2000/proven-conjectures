# All-order 2-adic divisibility of odd tournament skew characteristic coefficients

**Status:** proved and independently audited. This resolves the all-order extension proposed in [archive S128c115 / THM-1455](https://github.com/eliottcassidy2000/math/blob/db01969c8ef7eda376f1e765aeb98c9dcd244c65/agents/broadcast/MSG-2605-from-kind-pasteur-2026-07-20-kind-pasteur-s128c115-thm-145.md). It is an explicit deduction from standard determinant and integer-polynomial algebra; no priority or novelty claim is made.

Let S be the skew sign adjacency of any odd-order tournament of order n. Write
```
p(x)=det(xI−S)=Σ_k c_k x^(n−2k),
D_k=c_k−binom(n,2k).
```
By the principal-minor identity, c_k is a sum of squared principal Pfaffians on 2k vertices. Define unique integer seeds E_j by the triangular system
```
D_k=Σ_(j≤k) binom(n−2j,2k−2j) E_j.
```
**For every j, 4^j divides E_j, with E_0=E_1=0.** Consequently the entire skew characteristic polynomial is determined modulo 2^(2J+2) by its first J seeds, regardless of tournament order. In particular every coefficient agrees with the transitive baseline modulo16, and
```
D_k≡binom(n−4,2k−4)D_2 mod64;
D_k≡binom(n−4,2k−4)D_2
 +binom(n−6,2k−6)[D_3−binom(n−4,2)D_2] mod256.
```
Use the convention of zero binomials outside valid ranges; n=1 is vacuous.

## Short proof

Let A be ordinary tournament adjacency, J the all-ones matrix, so S=A−A^T=2A−J+I. Then
```
Q(z)=p(2z+1)/2^(n−1)
=2 det(zI−A)+1^T adj(zI−A)1 ∈ Z[z].
```
This follows by multilinearity or the rank-one determinant lemma applied to 2(zI−A)+J; it holds as a polynomial identity, no invertibility hypothesis.

Since n is odd and S is skew, p is odd, so Q(−1−z)=−Q(z). Every nonzero integer polynomial anti-invariant under this reflection has odd degree d and root −1/2. By Gauss's lemma (or the rational-root theorem), 2z+1 divides it in Z[z], hence its leading coefficient is even. The polynomial z^d+(z+1)^d is also anti-invariant and has leading coefficient 2. Subtract an integer multiple to kill the leading term. Repeating on the lower-degree anti-invariant polynomial produces the unique expansion
```
Q(z)=Σ_(j=0)^floor(n/2) q_j [z^(n−2j)+(z+1)^(n−2j)], q_j∈Z.
```
Undo the substitution, obtaining
```
p(x)=Σ_j 2^(2j−1) q_j [(x−1)^(n−2j)+(x+1)^(n−2j)].
```
Monicity gives q_0=1. Every sign matrix has c_1=binom(n,2), so q_1=0 when n≥3. Thus
```
c_k=binom(n,2k)+Σ_(1≤j≤k) 4^j q_j binom(n−2j,2k−2j).
```
By triangular uniqueness E_j=4^j q_j. The claimed divisibility and every fixed-precision cutoff follow immediately.

## Independent proofs and tests

The [named Pfaffian matching expansion](https://github.com/eliottcassidy2000/each-problem/commit/6bc63b8cba601f7b5dd3bc1c1e00212db20b4c32) proves locally, for every even principal set U of any tournament, that Pf(S_U)^2≡1+8 C3(T[U]) mod16. The [local-support filtration](https://github.com/eliottcassidy2000/each-problem/commit/2aba0e3c8c7d4e4a723723ad9b18f1f57b3b1bcd) proves that modulo 2^r only supports with fewer than r vertices enter the exact matching expansion. Its [independent tangent/Bernoulli fold and rank-one proof](https://github.com/eliottcassidy2000/each-problem/commit/0e299470abf9084ea12364613fca07198693a803) establish the same all-precision result by two different routes. Finite tests include 1,031,642 exact local principal checks and seeded labeled tournaments through order 13. The independent reviewer rederived the integral anti-invariant expansion, checked the binomial seed indexing and both modulus cutoffs, and found no gap. The theorem is not a claim about actual Hamilton-path extremality, the Chan–Pak inequality, or the unresolved cubic rational-solubility decision problem.