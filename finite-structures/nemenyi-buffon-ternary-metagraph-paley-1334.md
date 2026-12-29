# A square-grid Buffon experiment separates the tournament Wallis term from its overlap

Source https://github.com/eliottcassidy2000/math/commit/f3fb935c5ca1758746c91fcd7be8938be90294f4 (S199). Fix k≥1, a unit square lattice, a uniform translated segment center mod Z², and an independent direction theta uniform on [0,pi/2]. Give the segment angle-dependent length sin^(2k−1)(theta). Its vertical projection is sin^(2k)theta, its horizontal projection sin^(2k−1)theta cos theta. Conditional on theta, the translation coordinates are independent uniform, so the two crossings (one horizontal and one vertical grid line) are independent with precisely those probabilities. Except endpoints of zero measure there cannot be two crossings of the same family.

Averaging over theta gives P(horizontal-line crossing)=f_k=binom(2k,k)/4^k, P(vertical-line crossing)=1/(pi k), P(both)=1/(2pi k). Therefore the probability of at least one intersection is f_k+1/(2pi k), and the probability exactly one is f_k. The Wallis probability is realized by an actual angle-dependent needle, but the exponent of the needle length must be 2k−1 rather than 2k as in the source. The two-dimensional grid overlap equals half of the transverse crossing probability; it is not product of the marginal probabilities. This is an exact overlap correction (a geometric analogue of named tournament overlaps), not a bound on the deterministic Gauss circle error.

---

# True ternary score matching has exponent one, not the formal Pochhammer exponent

Source https://github.com/eliottcassidy2000/math/commit/9a9cdc0d77515fc031b9f64d899375d018c8036b (S200). For q≥2 take two independent uniform q-letter tapes of length k. Define matching to mean their q named symbol multiplicities agree. Its probability M_q(k)=q^(−2k) Σ_(a_1+...+a_q=k) (k!/(a_1!...a_q!))². M_2=f_k is Wallis. For arbitrary fixed q,
M_q(k) ~ q^(q/2)/(4pi k)^((q−1)/2).
Proof: drop the final coordinate and let X be one q−1 vector categorical atom with values 0,e_1,...,e_(q−1). Fourier inversion for the difference of two sums integrates |(1+Σ exp(i t_j))/q|^(2k) over the torus divided by (2pi)^(q−1). The sole maximum-modulus point on this torus is zero. The covariance of X is Sigma=q^−1 I−q^−2 J, determinant q^(−q). Taylor expansion |phi(t)|²=1−tᵀSigma t+O(||t||⁴) near zero; positive definiteness gives a Gaussian dominating function after scale sqrt(k), while the complementary compact region is exponentially small. Integrating gives (4pi k)^(-(q−1)/2) det(Sigma)^(-1/2). In particular M_3(k)~3sqrt(3)/(4pi k), whereas (1/3)_k/k! asymptotically scales as k^(−2/3)/Gamma(1/3). The abstract 2→3 transition increases the dimension of the named equality lattice, not merely the Pochhammer parameter. The source's formal family has no direct q-symbol match interpretation. This supplies a literal ternary observer, distinct from the weighted geometric model.

---

# The five-site metagraph has a named K5 subdivision despite the icosahedral f-vector

Source https://github.com/eliottcassidy2000/math/commit/2d1bd1a9960cbae654610ba6c523cf7e76f4ba52 (S201). Encode tournament orientation by ten bits in lexicographic pair order (a,b), a<b, and identify each orbit by minimum integer mask under all 120 permutations, using complement of the bit when its ordered pair is reversed. A simple metagraph edge is one bit flip followed by canonicalization, ignoring loops. Exhaustively canonicalized all 1024 masks; the vertex labels are 0, 2, 4, 5, 8, 9, 10, 11, 12, 40, 41, 76. The exact edge list is 0–2, 0–4, 0–8, 0–5, 0–9, 0–11, 2–4, 2–10, 4–5, 4–12, 4–41, 4–10, 4–8, 5–9, 5–40, 8–9, 8–10, 8–12, 8–40, 9–11, 9–10, 9–41, 9–12, 10–11, 10–41, 10–12, 12–41, 12–76, 40–41, 41–76.

The five branch vertices 4,8,9,10,12 have all ten K5 edges except 4–9; that edge is replaced by 4–41–9. Thus there is a literal K5 subdivision, with disjoint internal vertex 41, and the graph is nonplanar. This directly corrects the archive's inference from V=12,E=30. The edge 5–40 lies in no triangle, another obstruction since a simple planar graph with V≥3,E=3V−6 must be a triangulation. Reproducible pseudocode: for m in 0..1023, canon[m]=min(permute(m,p) for all p of 0..4); V=set(canon); E=set(sorted((m,canon[m xor (1<<i)])) for m in V for i in 0..9 if m!=canon[m xor (1<<i)]). Assert branch edges and path as stated. The icosahedron analogy retains the exact f-vector only as a number coincidence, not an embedding or Platonic identification.

---

# Paley seven Hamilton paths split into nine semilinear orbits and six converse orbits

Corpus scope: user-supplied convo.md lines 14001–14350. Work on the marked 7,21,63 carrier.

Orient Z/7 by differences R={1,2,4}. All affine maps x↦rx+b with r∈R are automorphisms, a group of order 21. Conversely an automorphism fixing zero must act on its out-neighbors 1,2,4 as a rotation of their directed triangle. If it fixes all those neighbors, it fixes the other three vertices because their incoming-neighbor sets within {1,2,4} are distinct. (Direct check: for v=3,5,6, the sets {u∈R:v−u∈R} are respectively {1,2}, {1,4}, {2,4}.) Thus the entire group is exactly the semilinear group. It acts freely on ordered Hamilton paths. Each such path has a unique normalization making its first site 0 and its first step 1. Enumerating the remaining five steps by d∈{1,2,4} and rejecting any repeated cumulative residue gives exactly nine words. Here is their full table; reverse-converse operates by reverse word followed by multiplication by inverse of its new first step.

- 111111 → 111111; endpoint 6
- 112114 → 122422; endpoint 3
- 112242 → 121144; endpoint 5
- 114411 → 114411; endpoint 5
- 121144 → 112242; endpoint 6
- 122422 → 112114; endpoint 6
- 144112 → 144224; endpoint 6
- 144224 → 144112; endpoint 3
- 144441 → 144441; endpoint 4

Reproduction: DFS(v,mask,w) begins at (1,3,[1]); for d in [1,2,4], u=(v+d)%7, recurse iff bit u unset, until |w|=6. Table gives nine orbits of cardinality 21, hence H=189. Exactly one normalized word has endpoint difference in R; eight are in −R. Transitivity on the two ordered-endpoint types gives *one* Hamilton path from u to v if u→v, and *eight* if v→u. The 7→21→63 echo is thus 9=1+8, with the right-angle cube size 2³ on the reverse-endpoint port. Reverse-converse fixes three normalized words and pairs the other six; the resulting quotient has six orbits (three fixed, three doubled). This is an ordered path calculation, not a count of abstract tournaments or a resolution of the 7/21 Chan–Pak obstruction.

As a compact algebraic consequence, if P_{ij} is the Hamilton path count with prescribed endpoints, P= A+8Aᵀ=8(J−I)−7A. The 21 directed pairs in each relation contribute 21 and 168 respectively. The unmarked total 189 alone hides the extreme one-versus-eight endpoint asymmetry.

- A square-grid Buffon experiment separates the tournament Wallis term from its overlap: https://github.com/eliottcassidy2000/each-problem/commit/400d10505633814b916ac19589bb6df6086ed5df
- True ternary score matching has exponent one, not the formal Pochhammer exponent: https://github.com/eliottcassidy2000/each-problem/commit/34b53f52388718daa1414cc8bdc4bec2ce07dec3
- The five-site metagraph has a named K5 subdivision despite the icosahedral f-vector: https://github.com/eliottcassidy2000/each-problem/commit/4665b1d9c94deb442dd8f134803d6dcf8b097788
- Paley endpoint port: https://github.com/eliottcassidy2000/each-problem/commit/aaeff638db06619383ca6b948a98f16bb3b790aa