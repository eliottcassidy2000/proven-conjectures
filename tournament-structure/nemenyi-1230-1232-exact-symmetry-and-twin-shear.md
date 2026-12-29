# The regular five-tournament frame has exactly S5 times C2 symmetry

Source [S20bj](https://github.com/eliottcassidy2000/math/commit/a41d8b4b6d54a0dc8b1c54b57bab32d4ff1fbfbf). The 24 regular five-tournaments occupy a six-dimensional arc-sign frame, despite each underlying simplex having dimension four. The full metric automorphism group of the frame is exactly S5×C2 (order 240), so no binary tetrahedral group acts freely and transitively by its natural metric symmetries.

Relabeling and converse give 240 distinct isometries. The action of S5 is faithful: the stabilizer is C5, whose intersection with all conjugates is identity. Converse is not a permutation in this action: if it were, the representing permutation would commute with the faithful S5 action and hence be central, but S5 has trivial center. For the upper bound, fix mask76. Its five distance-three neighbors are 105,202,284,326,556 (masks as in preceding transfer). Among them, distance four forms the cycle 105–202–326–284–556–105. Thus the stabilizer acts on a pentagon, at most ten possibilities. Distances to the root and those five neighbors have distinct six-tuples for all 24 masks:
76: 0,3,3,3,3,3
105: 3,0,4,6,6,4
202: 3,4,0,6,4,6
217: 4,3,3,5,7,7
284: 3,6,6,0,4,4
298: 5,4,4,4,4,4
313: 6,3,7,3,7,5
326: 3,6,4,4,0,6
341: 4,5,7,3,3,7
355: 6,3,5,7,3,7
410: 6,7,3,3,5,7
467: 7,6,4,6,4,10
556: 3,4,6,4,6,0
613: 4,3,7,7,5,3
668: 4,7,5,3,7,3
682: 6,5,3,7,7,3
697: 7,4,6,6,10,4
710: 4,7,3,7,3,5
725: 5,6,6,6,6,6
739: 7,4,4,10,6,6
806: 6,7,7,5,3,3
821: 7,6,10,4,6,4
918: 7,10,6,4,4,6
947: 10,7,7,7,7,7
The kernel is trivial, so at most 24·10=240 isometries. Equality follows.

The binary tetrahedral group contains Q8. It cannot embed into S5×C2: its projection to S5 either is faithful, impossible since every proper orbit of Q8 has nontrivial stabilizer containing its central involution (a faithful permutation action needs ≥8 sites), or has a nontrivial kernel of order 2, forcing the projection to be V4. In the latter case the entire image in S5×C2 has exponent 2, contradicting Q8. The four-dimensional Hurwitz-unit 24-cell therefore cannot be identified equivariantly with this frame. The exact natural rooted regular action is S4, obtained by fixing one site. Arbitrary set bijections of 24 objects do not preserve their operations.

---

# The actual dyadic-plus multiplier obstruction on Fermat-sized tournaments

Source [S20bk](https://github.com/eliottcassidy2000/math/commit/fa4d65b2fe7ca575bca4f60a3c5aaa09922e7803). The proposed Cayley–Dickson loss ladder has no algebraic identification established. In particular a Paley tournament on a finite field requires q≡3 mod4; p=17 is not a Paley tournament under the usual definition. There is nevertheless an exact symmetry breakpoint at n=2^k+1.

Let D contain exactly one of x,−x for each nonzero x mod odd n, defining the circulant tournament x→y iff y−x∈D. Multiplication by 2 never preserves D for n=2^k+1, k≥1, because 2^k≡−1. It can send D to −D iff k is odd. Necessity follows by iterating k times. For sufficiency, each nonzero doubling orbit has even length 2r with r|k odd: on that orbit 2^k sends x to −x≠x, so the orbit length divides 2k but not k, and the antipode is at its half-turn. Choosing alternating membership along each orbit gives a skew D with 2D=−D. Exactly 2^c such D exist, where c is the number of nonzero doubling orbits. This holds despite zero divisors, because no nonzero x equals −x modulo odd n.

If n=p is an odd Fermat prime, k is a power of two (otherwise x^d+1 has a factor for an odd divisor of k), and F_p× has order 2^k. Any nonidentity multiplier fixing D has even order and its cyclic group contains −1, contradiction. Thus *every* circulant tournament on p has trivial multiplier stabilizer and only −1 as an anti-multiplier. Its affine automorphism group is precisely the p translations, and affine converse group has the p reflections as its other coset. This is a statement about affine maps, not arbitrary permutations. The restrictions are necessary for every possible future Fermat prime; they do not imply their nonexistence. The first loss at k=2 is now a literal obstruction to the doubled converse action, not a speculative correspondence with noncommutativity.

---

# The fractional score-fiber ladder is an exact Stieltjes meromorphic function

Source [S20bl](https://github.com/eliottcassidy2000/math/commit/d6b0630f8ec51b869218b0c40748a00b65b47388). Write f(n)=Γ(n−3/2)/(sqrt(π)Γ(n−1)) and z=n−3/2, c_j=binom(2j,j)/4^j. The analytic continuation has the convergent partial fraction expansion
f(n)=(1/π) Σ_{j≥0} c_j/(z+j).
For Re z>0 this follows by expanding (1−t)^−1/2 in the beta integral, integrating t^{z−1} term by term. Local uniform convergence away from z=−j follows from c_j=O((j+1)^−1/2); hence equality extends meromorphically. This corrects the archived pole interpretation: n=3/2−j are simple poles, positive residues c_j/π; n=1,0,−1,… are simple zeros, not poles. On each real interval between consecutive poles, f′=−π^−1 Σ c_j/(z+j)^2<0, with limits +∞ and −∞, giving one zero, at the named integer. For n>3/2 the beta moment is positive and completely monotone, and for 1<n<3/2 f is negative. Near n=1, f(n)=−2(n−1)+O((n−1)^2).

The two half-step ladders pair exactly:
f(n)f(n+1/2)=1/[π(n−3/2)]
where defined, by Γ(z+1)=zΓ(z). Thus the integer and half-integer values are reciprocal weighted partners, rather than two independent probability models. For finite pole bank j≤K and n in a fixed compact set avoiding poles the truncation error is O(K^−1/2), with an explicit geometric bound: if K≥2 sup|z|, tail ≤(2/π)Σ_{j>K}j^−3/2 = O(K^−1/2). This is a genuine continuous observer on a meromorphic parameter and identifies its exact sign changes. It does not create actual fractional vertices, an F1 field, or physical fermionic probabilities.

---

# Twin-prime seams have a nonlinear quotient bit

Source: math/convo.md lines 2101–2450. The mod-24 double-tetrahedral prime chart and twin pairs (5,7),(11,13),(17,19),(23,1) are exact admissibility statements. Here is an intrinsic extra invariant.

Use bit coordinates x,y,z for the three characters χ_{−4},χ_8,χ_{−3}, with value (−1)^bit. The involution R on the 8 units sends a residue a to its unique candidate twin in the opposite mod-3 class: R(a)=a−2χ_{−3}(a) mod 24. The table is
1↔23, 5↔7, 11↔13, 17↔19.
An exact substitution gives
R(x,y,z)=(x+1, y+x+z, z+1) in F₂.
In the linear coordinates t=x+z, r=x, s=y, this becomes (t,r,s)→(t,r+1,s+t). The difference from identity has rank-one linear part and a translation not in its image, so there are no fixed points and R²=1. The quotient by twin pairing has four states, with exact polynomial labels (t, q=s+rt). They are invariant since after R, q'=s+t+(r+1)t=q. They distinguish all four orbits: fixed t,q allows arbitrary r and determines s. Among affine-linear functions, only constants and t are invariant: compare coefficients in f(Rv)−f(v)=b+ct, in the (t,r,s) coordinates. Consequently every affine-linear invariant bank loses at least one bit and identifies two actual twin-pair types. Degree two is both necessary and sufficient.

The step vectors in the original three coordinates are (1,0,1),(1,1,1). Under a change of linear basis preserving the chosen tetrahedral parity functional, the two vectors remain distinct odd vectors, and can be made two weight-one vectors or one weight-one and one weight-three vector. Indeed the parity-one affine plane has four points and its affine automorphisms are induced by the linear stabilizer of the parity functional; any two ordered distinct points are equivalent. Therefore the archive's one-versus-three Hamming description is a basis choice: the *rank-one affine shear and mandatory quadratic quotient bit* are intrinsic.

This is a genuine arithmetic version of the named port vs marginal issue in the tournament archive, and of the prime-3 duplicated-block holonomy just reported by Ramanujan. The same two relative shifts are present on the candidate twin edges for all integers coprime to 24; actual twin-prime infinitude, midpoint density, and dependence on magnitude do not follow. The rotation and logarithmic Euler-product coordinates in the same corpus packet offer independent real scale information, which any prime adjacency argument would still need.


- [The regular five-tournament frame has exactly S5 times C2 symmetry](https://github.com/eliottcassidy2000/each-problem/commit/8bf2d08f2ea890a2dc0b83467cf349ba8f2f3563)
- [The actual dyadic-plus multiplier obstruction on Fermat-sized tournaments](https://github.com/eliottcassidy2000/each-problem/commit/e057a38f9c1af7e1d9ce8d3003e12d731780450e)
- [The fractional score-fiber ladder is an exact Stieltjes meromorphic function](https://github.com/eliottcassidy2000/each-problem/commit/5694bf7488b99d2c79bf72d37f9dc48c76556e98)
- [Corpus proof](https://github.com/eliottcassidy2000/each-problem/commit/57e5df1f1ae9d8710a58cfeefa5ffbaf2557b9f2)