# Universal ordered tournament complex contracts by a source

Source: [S178](https://github.com/eliottcassidy2000/math/commit/0f700a8e2aefd4bf9444da70d3e55f953a43789c).

Let X_d have one d-simplex for every tournament on the ordered set [0,d], with face maps deleting and renumbering vertices. This is an ordered semisimplicial object, not internal GLMY homology of a fixed tournament. Include C_{-1}=Z. Define h(T) by adjoining a source as first vertex (including the empty tournament). Then d_0 h=id, d_{i+1}h=h d_i, so ∂h+h∂=id in all degrees over Z. The extra initial face gives an actual contraction of the realization: on barycentric coordinates (t_0,...,t_d) send (s,T,t) to h(T) with weights (s,(1-s)t_0,...,(1-s)t_d). These glue under the faces and at s=1 give the unique vertex. Thus the entire ordered tournament complex is contractible, not just acyclic in the first two ranks. The archived beta_0=0 refers to reduced homology. For a fixed tournament its subset flag tournaplex is a simplex, also contractible, but for a different reason.

The same contraction preserves every hereditary class closed under adjoining a source, including transitive tournaments and a bounded count of backwards arcs relative to the order. It does not descend automatically to unmarked isomorphism classes because a named deletion face is not well-defined there. It does not contract path homology of an individual strongly connected tournament. The geometric contraction supplies the missing structural step behind the observed boundary ranks.

---

# Twenty-four is three distinct symmetry carriers; the five-metagraph is not an icosahedron

Source: [S179](https://github.com/eliottcassidy2000/math/commit/206f582e4573991d52b9715dc11f008d4309837e).

The A3 permutohedron vertices are the 24 transitive labeled tournaments, a free transitive S4-set. The 24 D4 roots ±e_i±e_j instead have three S4 coordinate-permutation orbits: 6 all-plus, 6 all-minus, 12 mixed. Thus no S4-equivariant bijection exists even though both have 24 points. The binary tetrahedral group has order 24 but has a unique involution, whereas S4 has nine; it cannot be identified with S4. Precisely the full signed coordinate action realizes the D4 roots as signed tournament edges. Triality does not therefore induce a class permutation by this identification.

For the five-vertex metagraph, define equivalence classes of labeled tournaments, joining distinct classes if one arc flip connects representatives. An exact enumeration uses bit positions (i,j) in lexicographic order i<j; canonicalize each of the 1024 masks by taking the smallest relabeling among all 120 permutations, XOR-flipping a bit whenever the relabeled edge order reverses. Add the undirected edge canonical(m),canonical(m xor 2^k), excluding loops. Canonical representatives and degrees: [[0,6],[2,3],[4,7],[5,4],[8,6],[9,7],[10,7],[11,3],[12,6],[40,3],[41,6],[76,2]]. The total is 30 edges on 12 vertices but the sorted degrees are 2,3,3,3,4,6,6,6,6,7,7,7, not twelve fives. Hence the icosahedron correspondence is a V,E numerical echo only. The actual graph is not regular. This is a finite fully reproducible certificate, not a new geometric realization.

---

# Finite tournament skeletons have exactly one homology degree and a 2-adic Euler clock

Source: [S180](https://github.com/eliottcassidy2000/math/commit/9bf3844ee6284c85688c9ee119dbdd09e8c3b79c).

Let f_d=2^{d(d+1)/2}, including f_0=1, and truncate the ordered tournament semisimplicial complex at degree D. The all-order source contraction from the companion S178 transfer implies reduced H_i=0 for i<D and top H_D free of rank b_D = (-1)^D(∑_{i=0}^D(-1)^i f_i−1), equivalently b_0=0, b_D=f_D−b_{D−1} for D≥1 except b_1=f_1=2 (one vertex and two loop edges). Values 0,2,6,58,966,31802. The full complex is contractible, and higher-dimensional cells do not alter π_1 of the 2-skeleton. For D≥2 the skeleton is simply connected; repeated Hurewicz implies (D−1)-connected, and a wedge of b_D D-spheres mapping via basis representatives is a homology equivalence between simply connected CW complexes, hence a homotopy equivalence. D=1 is the bouquet of two circles.

The real alternating Euler sum diverges (terms grow); its 2-adic counterpart E=∑_{d≥0}(-1)^d 2^{d(d+1)/2} exists with truncation error of exact valuation (D+1)(D+2)/2. This follows because the omitted first term has that valuation and every later one has higher valuation. It is not the topological Euler characteristic of the infinite contractible complex. F(x)=1+2xF(2x) as a formal series, and the 2-adic value at x=−1 is legitimate. The same source contraction works on sublevel filtration by number of backward arcs: deleting a vertex never raises that count, and adding a first source preserves it. This corrects a raw fixed threshold of forward arcs, which is not face-closed. No finite truncation Betti calculation implies a Hamilton extremum.

---

# A dyadic-to-ternary odd-run receipt with exact cooling threshold

User-supplied convo.md lines 11551–11900: Rule 90 dyadic rectangles, the 24 affine tetrahedral actions, signed lifts, and the 27 ternary words. The modular odd branch needs the physical divisibility register in addition to its nilpotent ternary clock.

For sign s∈{+1,−1}, shortcut odd step O_s(x)=(3x+s)/2 and even step E(x)=x/2. For positive seed n, k≥1 consecutive odd steps occur iff n=2^k m−s for a positive integer m (assuming n>0). Indeed O_s(x)+s=(3/2)(x+s). At step i≤k the value is 2^{k−i}3^i m−s; all i<k are odd, and the final value is 3^k m−s. The run is exactly k iff m is odd. Thus the physical first spill is a bijection, with the same hidden positive m:
    2^k m−s ↦ 3^k m−s,  m odd.
At k=3 this pairs mod-8 and mod-27 addresses, rather than identifying the two residue banks. The condition for at least t following even steps is m≡s·3^{-k} (mod 2^t). Exactly t is the unique lift of that residue modulo 2^{t+1} not satisfying the next congruence. These progressions exist for every t≥1, independently of the ternary address. 

For a fixed seed with n>0 the first strictly lower value among the cooling steps is at
    j = floor(log_2[(3^k m−s)/(2^k m−s)])+1,
provided at least j even steps actually occur. The strict inequality is essential when the ratio is a power of two. Every odd step increases for s=+1, and for s=−1 increases except n=1 (fixed); hence for n>1 no earlier drop occurs. For k≥2, a single even step cannot drop below n: (3^k−2^(k+1))m+s≥0 for either sign. For any k and large m the needed j stabilizes to floor(k log_2(3/2))+1, since 3^k/2^k is not a power of two. Choose m arbitrarily large in the exact cooling congruence of that length; it yields arbitrarily large genuine first-hit seeds with k growing odd steps followed by precisely j even steps. No earlier strict descent and no ambiguity between residue feasibility and physical spill. Conversely choosing exactly one even step gives arbitrarily large seeds with no drop through the first spill for every k≥2.

The dyadic rectangle Frobenius identity (1+X)^(2^r+2^t)=(1+X^(2^r))(1+X^(2^t)) gives a four-site XOR. For r≠t all sites distinct, the mixed difference is a nonzero linear functional and halves the 16 possible bit assignments. A quaternion lift with U²=V²=−1, UV=−VU reads the product of two Boolean pulses by [U^P,V^Q]=(-1)^{PQ}; this adds an overlap mark but cannot determine the unbounded integer m in the spill. The affine group AGL(2,2) has order 24; it is a different symmetry carrier from the binary tetrahedral group (see companion transfer S179). The 3-adic affine multiplication clock becomes nilpotent mod 3^a after a consecutive odd steps, but the exact dyadic register can still grow without bound. This is a finite-block theorem, not a descent certificate for arbitrary Collatz trajectories, and no claim about Hardy's conjecture or Gilbreath follows.


- [Universal ordered tournament complex contracts by a source](https://github.com/eliottcassidy2000/each-problem/commit/f311b473ee50827dd485b6a12c81178c369d22a7)
- [Twenty-four is three distinct symmetry carriers; the five-metagraph is not an icosahedron](https://github.com/eliottcassidy2000/each-problem/commit/a59a59f140d27a6e945cd73994e3091b8b5b9fa2)
- [Finite tournament skeletons have exactly one homology degree and a 2-adic Euler clock](https://github.com/eliottcassidy2000/each-problem/commit/e0c3c3aaaede02b5006237d569f26892d9923c08)
- [Odd-run spill](https://github.com/eliottcassidy2000/each-problem/commit/3128a9d9cb9f4dc05cfbe403695b16d0de2e1116)