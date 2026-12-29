# Full-chord flip Hamilton paths are compositions with no adjacent singleton parts

Source: [S181](https://github.com/eliottcassidy2000/math/commit/bebb8572d03be3a68678209c6b6fe6b7cde8f200).

Take the fixed spine 1→2→...→n and reverse every other arc relative to increasing order. A Hamilton path splits into maximal increasing runs, necessarily consecutive integer intervals since the only upwards edges are i→i+1. Two successive runs must occur in strictly descending interval order: an upwards edge between runs would merge them. Thus the intervals partition [n], and their order is forced. A downward link fails precisely if both successive intervals are singleton and their sites are consecutive. This gives a bijection with compositions of n with no adjacent parts equal to 1. Writing a long part generating function L=x²/(1−x), the generating function of all such sequences is (1+x)/(1−(1+x)L)=(1−x²)/(1−x−x²−x³). Hence H_0=H_1=H_2=1, H_n=H_{n−1}+H_{n−2}+H_{n−3} for n≥3. In particular 3,5,9,17,31,57,105,193,355; the apparent 1+2^{n−2} formula breaks at seven, not due to noise. Marking singleton parts by y gives (1+xy)/(1−(1+xy)L); coefficient of L^k (xy)^j is binom(k+1,j) since k long runs have k+1 singleton slots. Complements of this particular chart produce the transitive tournament, not the ordinary reverse of all arcs. This is a direct combinatorial full-spine recurrence, not arbitrary Hamilton count coverage.

---

# Exact three-cycle automorphism intensity in the uniform spine chart

Source: [S182](https://github.com/eliottcassidy2000/math/commit/5156d3f1bd54f63685fb2b8d42882acaf29110e6).

A labeled board conditioned on the path 1→...→n is uniform on the chord cube. Its probability law on classes is weighted H/|Aut|, not 1/|Aut|. Aut acts freely on Hamilton paths (fixing their sequence fixes every vertex), so H/|Aut| is integral. The master formula follows by counting path-chart orbits in both orders.

Here is a finite correction not visible in the unconditioned Burnside weight. For a permutation consisting of one 3-cycle on a triple and fixing the rest, the unconditioned fixed-board probability is 2^{−2n+4}: its three internal edges collapse to one orientation bit and each external vertex's three contacts to one bit. Conditioning on the fixed spine forbids it exactly when an external vertex is between two members of the triple on the spine (gap 2 without middle member). Otherwise all forced spine arcs occupy distinct edge orbits except a consecutive triple whose two internal spine arcs occupy the same orbit. The latter doubles the probability. There are (n−2)(n−3) bad gap-pair incidences; double-counting happens exactly on triples {i,i+2,i+4}, of which max(n−4,0). There are n−2 consecutive triples. Thus for n≥3 the expected number of single-3-cycle automorphisms in the spine chart is exactly 2·2^{−2n+4}[binom(n,3)−(n−2)(n−3)+max(n−4,0)+(n−2)]. This is not the probability of any automorphism: distinct permutations can coexist. For n=3,4,5 the expectation is 1,1/2,1/4. The chart mark changes the finite correction even though the leading cubic-in-n exponential scale is the same. This is a marked Burnside calculation, not an endpoint extremal bound.

---

# Reflection and antipodal flip give an exact two-action chart orbit register

Source: [S183](https://github.com/eliottcassidy2000/math/commit/6b4e23170f7a6de6fe439a9da410205e91b7aeaf).

A spine chart has m=binom(n−1,2) free chords. The grid reflection R sends (i,j) to (n−1−j,n−1−i) and is a permutation of these chord coordinates. Let f be its fixed chords. For n=2r, f=r−1 (the central adjacent spine edge is excluded); for n=2r+1, f=r. Thus k=(m+f)/2 equals r(r−1) or r² respectively, and GS fixed charts have size 2^k. The antipodal chord complement C commutes with R, fixes no charts, and CR fixes no charts for n≥3 because a fixed chord would need x=1−x. Burnside for {I,R,C,CR} gives (2^m+2^k)/4 orbits. More exactly there are 2^{k−1} blue orbits of size two (the GS antipodal pairs) and (2^m−2^k)/4 black orbits of size four (two antipodal pairs each related by reflection). Blue chart fractions are 2^{−(r−1)²} at even n and 2^{−r(r−1)} at odd n. These are multigraph records, not counts of distinct isomorphism-class edges. Antipodal flip is not one-arc reversal; the latter has a different adjacency. The two-action quotient preserves the named symmetry while retaining the exact collision multiplicity.

---

# Strict Ferrers deficit: a long relaxed affine run cannot be locally repaired

User-supplied convo.md lines 11901–12250: ternary nilpotent shift, count-profile quotient, odd multiplication wedge, Fermat rotor. Keep the literal dyadic parity address: the one-eighth table records the signed shortcut branch, not arbitrary relaxed affine choices.

Write A_s(x)=3x+s (s=±1), D(x)=x/2. For words with a affine moves and h halvings, let r_i count halvings before the i-th affine. The actual endpoint formula is 2^{−h}(3^a x+s S), S=sum_{i=1}^a 3^{a−i}2^{r_i}. Integers at the end imply every intermediate halving integral: once an odd numerator acquires a denominator 2^j, the odd multiplier and integral shift preserve its odd numerator and every later halving raises the denominator. Nevertheless integral words can violate the odd-input rule.

For a legal ordinary word with a≥2, r_1<...<r_a, hence r_i≥i−1. Therefore S≥3^a−2^a. For an initial relaxed run A_s^a followed by D^h, S=(3^a−1)/2. The exact deficit is
  (3^a+1−2^{a+1})/2 > 0.
Thus no same-count legal word can share even a single endpoint for the same input on either rail. Moreover no fixed finite dictionary of arbitrary legal words, even permitting different counts, can repair this relaxed affine map on an infinite progression: any word sharing its affine endpoint map has identical slope 3^a/2^h by unique factorization and hence the same counts, ruled out above. Each word with different slope can agree at at most one input. The deficit remains after prepending/appending common halvings. This is an exact local obstruction to straightening long relaxed entry runs, not an ordinary Collatz counterexample.

A useful consequence of the strict decoder: if two same-count words have the same S and one has strictly increasing r_i with r_a<h, it is automatically ordinary legal on every integer start for which either word has integral final endpoint. The endpoint integrality enforces every D integral; each affine is followed by at least one D (including the last), hence it had odd input. The final parity is independently determined by x modulo 2^{h+1}. Therefore the clean word in the peer three-affine identity needs no extra starting guard beyond endpoint integrality; r=(u,u,u+6) versus (u+2,u+3,u+4), S=76·2^u, h≥u+6. The start classes at u=0,h=6 are +28 and −28 mod64 on the two signed rails; both words are integral. This uses the literal endpoint instead of simulating each potential halving. The all-order strict intercept lower bound and the finite-dictionary obstruction do not depend on any finite census.

## First descent is a substantially cheaper problem
For J≡8 (mod18), J≥8, consider the positive integer N=(2^J−13)/27. The relaxed A_+^3 D^J maps N to 1. The first ordinary affine step gives (2^J−4)/9, whose dyadic valuation is exactly two. The next ordinary values are (2^J−4)/18 and (2^{J−2}−1)/9. The first two are strictly greater than N; the last is strictly less precisely when 2^J>40, automatic here. Thus the first descent time is *exactly 3 ordinary steps for every J*, despite the unbounded possible cost of the prescribed endpoint. The value after first drop is (2^{J−2}−1)/9; the difference from N is (2^J−40)/108. This is a sharp warning that a difficult endpoint repair may be irrelevant to first-hit proofs.

## Ternary and Fermat carriers
The finite 27-clock is an image-size 27→9→3→1 collapse of multiplication by 3/2 on Z/27, and the Frobenius-minus-identity on F_27 is a nilpotent length-three Jordan block as an F_3-linear operator. They are conjugate as set maps by ternary digit coordinates but the additive groups are different (Z/27 versus C3³), so the conjugacy is not a group isomorphism. The centered odd-table signed chart 4n+s carries exact parity via the Jacobi 2-character, whereas an unmarked residue loses height. On F_j the proposed eighth rotor zeta=2^(2^(j−2)) has zeta^4=−1 and zeta^8=1 for composite as well as prime F_j; order exactly eight holds since −1≠1 modulo the odd modulus. Every prime divisor has the same order-eight witness. Neither finite rotor nor ternary shift forces a first hit for arbitrary seeds. The prefix certificate must keep the actual arithmetic residue/height, not merely the finite symmetry class.


- [Full-chord flip Hamilton paths are compositions with no adjacent singleton parts](https://github.com/eliottcassidy2000/each-problem/commit/196f4c298672d23273557331f00c2b660bb789fa)
- [Exact three-cycle automorphism intensity in the uniform spine chart](https://github.com/eliottcassidy2000/each-problem/commit/ce83f6dc0c453118d08bb36cdc4ef232d0f34e1e)
- [Reflection and antipodal flip give an exact two-action chart orbit register](https://github.com/eliottcassidy2000/each-problem/commit/b228ea4c4249dc7ccc2c0de6ee03e917994126ca)
- [Strict Ferrers deficit and first drop](https://github.com/eliottcassidy2000/each-problem/commit/ee15637dc82a49b273790f35b628be477d3e2d0c)