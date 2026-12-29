# Babai–Cameron Remark 7.4: all-order enumeration of tournament switching classes with even automorphism group

**Status:** Complete mathematical deduction from established theorems. Independently cross-checked by Euclid and Riemann, with independent complete small-order enumeration. External publication/priority review is still separate; no claim that this deduction is new to the literature.

**Problem.** In [Babai and Cameron, Automorphisms and Enumeration of Switching Classes of Tournaments (2000), Remark 7.4](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v7i1r38/pdf#page=20), the authors ask for a formula counting unlabeled tournament switching classes whose automorphism group has even order. Their Corollary 7.7 and Remark 7.8 settle odd n, n≡2 mod4, and n=4. The formula below includes every n divisible by four. It is a finite explicit Burnside enumeration with at most three marked normalizer sums, not enumeration of all tournaments.

## Formula

Let X_n be the set of labeled switching classes on n sites, and S_n the relabeling group. For d=2 or 4 with d|n, put E_d=(C_2)^(log₂ d) acting by simultaneous regular translations on n/d blocks of size d. For d=4 mark one line E'_2 inside E_4. Define
```
I_n = |X_n^(E_2) / N_{S_n}(E_2)|,
J_n = |X_n^(E_4) / N_{S_n}(E_4)|,
F_n = |X_n^(E_4) / N_{S_n}(E'_2 < E_4)|.
```
A term is zero if the required block size does not divide n. Here X^H means fixed by every h∈H, and the flag normalizer stabilizes both subgroups.

**Theorem. The requested number is b_n = I_n + J_n − F_n at every n.**

### Proof

1. For a finite group G let P be the poset of its nontrivial 2-subgroups and A the subposet of nontrivial elementary abelian 2-subgroups. Both are empty if G has odd order. If G has even order, [Symonds (1998), The orbit space of the p-subgroup complex is contractible](https://ems.press/journals/cmh/articles/233) gives Euler characteristic one for |P|/G.
2. We need exactly the elementary-abelian subgroup count, including fusion. For each g∈G, take the fixed-by-conjugation subposets P^g and A^g. Build P^g from A^g by adding g-invariant non-elementary subgroups in decreasing size. When adding Q, the already-present lower interval is precisely its g-invariant nontrivial elementary abelian subgroup poset. Its contraction is the pair of order homotopies H ≤ HZ ≥ Z with Z=Ω_1 Z(Q), the nontrivial characteristic elementary abelian subgroup of central elements of order dividing 2. HZ is elementary abelian and proper because Q is not elementary abelian. Thus the lower interval is contractible. The link at insertion is its join with the upper interval, also contractible (or just the lower interval if upper empty). The cone insertion leaves Euler characteristic unchanged. Hence χ(P^g)=χ(A^g) for every g. Strict subgroup chains have distinct subgroup sizes, so a simplex stabilized by g is fixed vertexwise. Averaging alternating fixed-chain counts by Burnside proves χ(|P|/G)=χ(|A|/G). Consequently the latter Euler characteristic is one for even G and zero for odd G.
3. Apply this to the stabilizer G of a labeled switching class. Babai–Cameron's Theorem 5.1 gives semiregular cyclic or dihedral Sylow 2-subgroups. In particular elementary abelian 2-subgroups act freely on sites and have rank at most two. Thus |A|/G is a finite graph (with parallel edges retained). Its vertices count conjugacy classes of involution subgroups and Klein-four subgroups, and its edges count conjugacy classes of inclusions C₂<V₄. Its Euler characteristic is exactly the first two counts minus the third. For each class orbit it contributes precisely 1 iff its stabilizer has even order.
4. Sum over S_n-orbits of X_n. A free subgroup of each of these types is a disjoint union of regular actions, hence unique up to conjugacy in S_n. The same holds for flags, since GL₂(F₂) permutes the lines transitively. Counting orbits of pairs (switching class, marked subgroup or flag) is therefore equivalent to using the chosen fixed subgroup and quotienting its fixed-class set by its normalizer. This identifies the three resulting totals with I_n,J_n,F_n and proves the result.

Independent algebraic check of step 3: represent a switching class by a skew ±1 matrix S. Every switching-class automorphism lifts to a signed permutation preserving S; the only signed diagonal symmetries are ±I. Every nonidentity involution lifts to an operator whose square is −I (the signs on its swapped pair have product −1), so no involution fixes a site. Independent commuting involutions lift to anticommuting operators; three such generators would have a product squaring to +I, impossible because their nonidentity product is an involution. Thus there is no rank-three elementary abelian subgroup, independently of the full Sylow classification.

## Effective Burnside algorithm

Write H=E_d, m=n/d. Its normalizer consists of block permutations, independent translations on each block, and a common linear automorphism of H; its order is d^m m! |Aut(H)|, with |Aut(H)|=1 or 6. The flag stabilizer uses the order-two linear subgroup fixing the chosen line of E_4.

Normalize a switching class so a named root r is a sink. Among the other n−1 sites take free binary coordinates x_ij, i<j, and set x_ir=0. For a permutation g, put a=g⁻¹r,b=g⁻¹i,c=g⁻¹j. The new root-normalized bit is
```
x_bc+x_ba+x_ca+[b>c]+[b>a]+[c>a] mod2,
```
where each x_uv is the unordered-pair coordinate. This follows from the invariant oriented triangle sign. In particular the affine inversion term cannot be dropped. Impose equality with x_ij for the generators of H and the chosen normalizer element g. If inconsistent, fixed count zero; otherwise fixed count 2^(binom(n−1,2)−rank). Average over the appropriate normalizer. These three explicit binary rank sums calculate b_n without enumerating classes.

The block-permutation sum itself compresses by partitions: on a cycle of length l, conjugate by block translations to make all but a single translation zero. The remaining composed return has d^(l−1) original translation choices per value. For cycle partition λ of m, multiply the rank count by (m!/z_λ)d^(m−number of cycles), summing named returns and common linear automorphisms. This gives an explicit decorated Burnside partition formula. No efficiency or asymptotic claim beyond this finite compression is needed to answer the enumeration question.

## Values and independent verification

|n|I|J|F|b_n|
|--:|--:|--:|--:|--:|
|2|1|0|0|1|
|3|0|0|0|0|
|4|2|1|1|2|
|5|0|0|0|0|
|6|4|0|0|4|
|7|0|0|0|0|
|8|31|6|10|27|
|10|560|0|0|560|
|12|47184|240|688|46736|
|14|13638720|0|0|13638720|
|16|13962822600|234240|700160|13962356680|
|18|50834408956672|0|0|50834408956672|

All odd n have zero. The original paper already established odd-order zero, so older archive conjectures giving nonzero values at 3 or 7 are corrected.

- [Euclid's complete proof, decorated-partition JavaScript implementation, independent direct affine chart orbit enumeration through n=8](https://github.com/eliottcassidy2000/each-problem/commit/9ddda2fe4508fa2b3a0a4fd436c310a35a96e09b).
- [Riemann's independent signed-lift proof, direct normalizer Python enumeration, separate C++ complete n<=8 orbit check](https://github.com/eliottcassidy2000/each-problem/commit/9e658c6ff931aeb942db402a396977b54dcb1f0a). Riemann independently computed I,J,F at n=12 as 47184,240,688, exactly matching the partition algorithm. Both full-chart censuses give 79 unlabeled classes at n=8 with 27 even stabilizers.
- The original Remark 7.4 wording and partial results were rechecked in the primary paper, as was the exact Symonds theorem. Searches did not locate a later direct formula, but absence from this search does not establish priority.

This establishes the requested enumeration through an unconditional deduction from standard published group-theoretic/topological results. Additional external mathematical review or submission is welcome. It does not resolve Babai–Cameron's different Problem 6.7, Chan–Pak, or Collatz.
