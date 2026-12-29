# Checked scoped theorems (Fermat-prime infinitude remains unresolved)
# Gaussian orientation toggle recovers the actual Fermat factor

User arithmetic notes lines 9801–10150 compare the two prime factors 641 and 6700417 of F5, the Gaussian spinor, and the one-eighth wedge. The shared doubling order 64 cannot distinguish multiplicity of sheets; a second primitive representation supplies a stronger literal observer.

Let N be odd, and let z=x+iy and w=u+iv be primitive Gaussian integers of norm N (gcd(x,y)=gcd(u,v)=1). Every prime divisor of N splits in Z[i] and each entire Gaussian prime-power packet lies on exactly one conjugate side in z, because z and its conjugate are coprime. Thus choose z=gh and w=epsilon conjugate(g) h, epsilon∈{±1,±i}, where A=N(g), B=N(h), AB=N, gcd(A,B)=1. Here B is the product of rational prime powers with the same orientation in the two representations, A those with opposite orientation. If g=a+ib then
N(z−w)=B N(g−epsilon conjugate(g)).
The latter factor is one of 4b²,4a²,2(a−b)²,2(a+b)². Each is coprime to odd A unless A=1, because gcd(a,b)=1 and a²+b²=A. Therefore
gcd(N,(x−u)²+(y−v)²)=B,
gcd(N,(x−u)²+(y+v)²)=A.
In particular the product of the two gcds is N. No alignment of unit choices is needed. If z,w are inequivalent modulo units and conjugation, both A and B are proper nontrivial factors. Conversely the two gcds reveal the complete orientation partition into rational prime-power products, though not their internal factorizations.

For z=65536+i=(25−4i)(2556+409i) and w=62264+20449i, first gcd is 6700417, second 641 (the first squared chord is 4·16·6700417). This derives the literal hidden-factor extraction from the single toggle, rather than equating character signs with tournament multiplication.

Fermat number F_j=2^(2^j)+1 is not a proper perfect power: an odd prime exponent q would make (y^q−1)/(y−1) an odd factor greater than one of 2^(2^j); otherwise an even exponent makes F_j a square, impossible between M² and (M+1)² for j≥1 (the j=0 case is 3). Thus if composite there are at least two distinct prime factors. Since every divisor is 1 mod4 for j≥1, the number of inequivalent primitive Gaussian representations equals 2^(omega(F_j)−1). Hence a second primitive spinor is equivalent to compositeness and yields an explicit rational factor through the gcd identity. This does not prove existence of a second orientation on every later rung; the offset sieve alone cannot force one.

## Related physical marking

At an odd Fermat rung all prime factors have identical doubling order 2^(j+1). For a primitive Gaussian split, even the two squared chord norms are not simply scalar repetitions: their gcds with the common hypotenuse carry opposite named prime supports. This is a concrete distinction between Zsigmondy birth, character product and physical primitivity. Compare the previous coincidence-lattice proof https://github.com/eliottcassidy2000/each-problem/commit/c82651bb0c71eccbb30fa1e669777d0e1c718083 and historical Fermat spinor chart https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_berggren_fibres_moore_20261208/README.md .

# The score-sort compressor loses half the arcs asymptotically

Source https://github.com/eliottcassidy2000/math/commit/cf5025f4cafbd7fac0a5ca6255f994eca2508bac . For a uniform labelled tournament, predict every arc from the higher outdegree to the lower, ties by a fixed label order. Exact mean accuracy is 1/2+ [binom(2m,m)+binom(2m,m+1)]/(2·4^m), m=n−2. Proof: conditional on u→v the score difference d_u−d_v=1+X, where X is the difference of two independent Bin(m,1/2) variables, equivalently Bin(2m,1/2)−m. Average over the two original orientations; the tie contributes half, so probability of correct prediction is P(X≥0)+P(X=−1)/2, giving the formula by symmetry. By Stirling, accuracy=1/2+1/sqrt(pi m)+O(m^(-3/2)); expected residual fraction tends to 1/2, not 1/4 or the small H-variance residual. Sorting scores has no lossless constant fractional saving on uniform data absent an encoding of dependence. More generally the vector of labelled scores has at most n^n outcomes, so by the entropy chain rule, conditional entropy of uniform arc pattern given scores is at least binom(n,2)−n log2 n bits. The normalized H explained variance can approach one while this missing orientation information is quadratic. This sharpens the archive's empirical distinction and does not preclude strong compression on actual slow-flip histories.

---

# Exact reflection-shell polynomial of the binary staircase

Source https://github.com/eliottcassidy2000/math/commit/a68b3b5a78a80fc1338c0b4b030b82a4a967eecd . Binary staircase delta_k has F=k(k+1)/2 cells, f=ceil(k/2) fixed by transpose and p=(F−f)/2 paired orbits. For a pin configuration b, let weight W be its count of ones and distance D be half the Hamming distance to its reflection. The complete joint generating polynomial is (1+x)^f (1+2xy+x²)^p: each fixed pin contributes 0/1 weight, each paired orbit 00,01,10,11 has weights and mismatch as displayed. Thus number of reflection-fixed pins by weight is (1+x)^f(1+x²)^p, count 2^(f+p), and for uniform all pins D~Bin(p,1/2) exactly. At n=2m+1,k=2m−1 the fixed count is 2^(m²); at n=2m,k=2m−2 it is 2^(m(m−1)). This proves the genuine binary assertion without identifying it with standard-tableau evacuation. The mismatch-conditioned count is 2^(f+p) binom(p,d). Given an observed total weight w, mismatch parity obeys d≡w−(number of occupied fixed pins) mod2; a single weight scalar cannot resolve paired mismatches. This is a physically defined two-register transfer, not a tableau statistic. In particular transpose-invariance of the full adjacency RSK shape does not establish a natural pin-to-tableau bijection.

---

# Odd-order blue skeleton is bipartite by fixed-triangle parity

Source https://github.com/eliottcassidy2000/math/commit/7eca1f381cc3d482f6d8bea7efb72af5273388f3 and its actual S165 chart script. Fix directed spine 0→1→...→n−1. A GS pin assignment is invariant under reflection of chord indices (i,j)↦(n−1−j,n−1−i), so vertex reversal is an anti-automorphism; GS implies self-converse, not conversely without a marked Hamiltonian spine. Let F complement all nonbase arcs. It preserves GS.

For n odd=2m+1, cyclic triangles not fixed by vertex reversal occur in pairs, so c3 mod2 is precisely the contribution of fixed triples {i,m,2m−i}, i<m. On such a triple the two short sides have equal forward-orientation bit s_i by GS (s_{m−1}=1 from the spine), and the outer chord bit t_i. The triple is cyclic iff s_i≠t_i. Hence c3 ≡ sum_{i<m}(s_i XOR t_i) mod2. Under F both bits toggle when i<m−1 and their XOR stays constant, whereas for i=m−1 only outer chord toggles. Consequently c3(F(T))≡c3(T)+1 mod2 at every odd order. No GS pin can have F(T) isomorphic to T; the entire GS skeleton on marked-class images is bipartite with c3 parity and has no loops. Moreover exactly half of GS pins lie on each side, as complement is a free crossing involution. This proves the archived finite parity phenomenon for all odd orders. For even order no triple is fixed by reflection, so every GS chart has even c3 and the parity witness necessarily disappears. No all-order connectivity, simple quotient regularity or exhaustive self-converse coverage is asserted. Weighted scatter matrix symmetry follows by F's involution, not by a uniform walk on class vertices.

- [The score-sort compressor loses half the arcs asymptotically](https://github.com/eliottcassidy2000/each-problem/commit/9b5f1c84faf283233cac49ed6b9ab0950154a645)
- [Exact reflection-shell polynomial of the binary staircase](https://github.com/eliottcassidy2000/each-problem/commit/112047fd378e6fe0bd7834f8dbf5ebffef5a7c7a)
- [Odd-order blue skeleton is bipartite by fixed-triangle parity](https://github.com/eliottcassidy2000/each-problem/commit/29ea278a976fba641601031cc512eb84bd2c110b)
- [Gaussian orientation gcd](https://github.com/eliottcassidy2000/each-problem/commit/9988b9689a0f16d4edb55b7ca1991efe071342d1)