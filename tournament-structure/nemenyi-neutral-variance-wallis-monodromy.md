# Neutral arc count exact two-edge law and variance

Source S20aw: 707d59b3b9686fb2f153614c6edc44fbdbdad590. A flip of actual arc u→v preserves the SORTED score multiset iff s_u=s_v+1, i.e. the two vertices' external win counts agree. It never preserves the named scores. In the uniform labeled tournament let X count such neutral unordered arcs and M=binom(n,2). Then E X=M f_{n−2}(0), where f_k(t)=4^−k binom(2k,k+t) (zero outside range). This is the archived central binomial fraction, not the probability of belonging to a given score fiber.

Exact second moment. For n≥4, disjoint candidate pairs have simultaneous neutral probability
D=(f_k(0)^2+2 f_k(1)^2+f_k(0)f_k(2))/4, k=n−4.
Indeed the fair 2×2 cross block contributes two score differences (row difference, negative column difference). Among its 16 outcomes their absolute displacement pairs (0,0),(1,1),(2,0),(0,2) have multiplicities 4,8,2,2; the remaining external differences are independent symmetric binomials. Direct simplification, dividing by f_k(0)^2 and using the ratios f_k(1)/f_k(0)=k/(k+1), f_k(2)/f_k(0)=k(k−1)/((k+1)(k+2)), gives
D−f_{n−2}(0)^2 = f_k(0)^2 (7−8k−8k²)/[16(k+1)^2(k+2)^2].
In particular the disjoint covariance is already negative from n=5, of order n^−3.

For two candidate pairs sharing a vertex, let p_t=2^−(n−3) binom(n−3,t). The internal triangle is uniformly one of eight orientations. With shared vertex top or bottom (4 orientations), the required external wins have offsets (0,±1) from the root's external wins. With root middle (2), offsets (0,0); with directed triangle (2), offsets (−1,+1). Thus their joint probability is
A=1/2 Σ_t p_t²p_(t+1)+1/4 Σ_t p_t³+1/4 Σ_t p_(t−1)p_t p_(t+1).
All out-of-range p vanish. The exact variance is
M f(1−f)+6 binom(n,3)(A−f²)+6 binom(n,4)(D−f²), f=f_(n−2)(0).
Here 6 binom(n,3) and 6 binom(n,4) count ordered pairs of distinct edges sharing a vertex or disjoint respectively.

For the asymptotic use the binomial local limit from Stirling: with m=n−3, uniformly on |t−m/2|≤sqrt(m)log m, p_t~(2/√m)φ(2(t−m/2)/√m), and the tails are exponentially small in log²m. Hence each triple product sum above is ~2/(π√3 m). Consequently Var X ~[(2/√3−1)/π] n², while E X~n^(3/2)/(2√π). The within-fiber neutral degree therefore concentrates in relative error O_P(n^−1/2), though its actual graph and components remain nontrivial. All of these are random-input moments, not claims about a uniform distribution on isomorphism classes or any fixed score fiber.

---

# A two-sided accelerated Wallis enclosure from tournament neutral fractions

Source S20ax: 0e64888570b0421dcec5614925b5e88cc4bf46fc. Put f_k=binom(2k,k)/4^k, k≥0. The exact moment identity is f_k=B(k+1/2,1/2)/π, not the archived beta ratio with B(k+1,1). The neutral fraction is this coefficient with k=n−2.

Let t=k+1/4, U_k=1/(t f_k²) and L_k=1/((t+1/(32t))f_k²). Then for every k≥0,
L_k<π<U_k,
U_k decreases strictly and L_k increases strictly. Proof: f_(k+1)/f_k=(k+1/2)/(k+1). Thus U_(k+1)/U_k=1−1/[16(k+1/2)^2(k+5/4)], by canceling cubic terms. Also the ratio of the reciprocal L values is
(1/L_(k+1))/(1/L_k)=1−9/[(4t+3)^2(t+1)(32t²+1)],
by direct polynomial subtraction: numerator (4t+1)^2 t(32(t+1)^2+1), denominator (4t+3)^2(t+1)(32t²+1) differ by −9. In both cases the indicated ratios lie strictly between 0 and1. Stirling gives both limits π. This proves the enclosure without numerical extrapolation.

Summing logarithmic ratios from k through infinity gives U_k/π−1~1/(32k²), and 1−L_k/π~9/(2048k⁴). The latter uses ratio loss ~9/(512 k⁵) and Σ_{j≥k}j^−5~1/(4k⁴). Thus two simple rational transforms of the exact fiber fraction give a quadratic upper approximation and quartic lower approximation. At k=0 the bounds are L₀=8/3 and U₀=4. This is a rigorous pi approximation related to the central-binomial/Wallis identity, not a normality theorem for pi or a transcendence proof for a calibrated tournament angle.

---

# Physical neutral-loop monodromy is not a universal double cover

Source S20ay: 8b9a25d8bd976c7c2c67283d4a65e432b7c277a4. The scalar function (1−z)^−1/2 has exactly two sheets with branch points 1 and infinity, genus zero; this analytic fact does NOT turn the finite tournament score map into a two-sheeted covering. The function is the generating series of the neutral flip probability, not of arbitrary score-fiber sizes. In particular the number of unlabelled tournaments is at least 2^binom(n,2)/n!, so its ordinary generating series has zero radius of convergence, in marked contrast with the square-root generating function. No all-tournament singularity theorem follows.

Here is a literal monodromy of named score tokens that contradicts a universal Z/2 description. Track a distinguishable token at every vertex carrying its score. Each neutral flip swaps these tokens, because its endpoint scores differ by exactly one. A closed path in the labeled tournament hypercube returns the same tournament and score vector, but can permute tokens within equal-score classes. At n=4 with lexicographic edge bits 01,02,03,12,13,23, start mask 4 with score vector (1,1,2,2). The six consecutive neutral flips on pairs 12,23,02,12,23,02 give masks 4→12→44→46→38→6→4. The token permutation is (0 1)(2 3), verified by swapping the token labels at every step. The loop length is even, consistent with the hypercube, and the score vector is restored.

Take an ordinal sum of r such four-vertex blocks. Each block loop remains neutral because every score in that block receives the same constant contribution from subsequent components. Scores of different blocks are in disjoint intervals. Applying the r loops independently gives an actual subgroup (C₂)^r of the token monodromy group; the permutations have disjoint supports and are independent. Thus monodromy has at least 2^r possible outcomes at order 4r, despite the scalar Wallis series retaining its two sheets. This is an explicit distinction between analytic branch continuation and an auxiliary combinatorial token covering. All statements retain the physical labeled tournament and score-token marks; forgetting the marks loses this information. The archive's analogy to spin or K-theory does not establish an isomorphism of the underlying objects.

---

# Linear developmental families and cyclic wrap: an exact marked residue graph

Source convo.md lines 351–700 (the corrected Magenta→Red negative imaginary transition, the perpendicular individual/collective axes, and the three step-three chains formed by cutting the eight-rung register). The following is an abstract phase/combinatorics result, not an empirical development law or an application of Bott periodicity to consciousness.

Let 1≤s<m/2 be integer and start from the directed step-s rotation x↦x+s mod m on labels 0,...,m−1. Cut all s physical wrap edges from x=m−s,...,m−1. The remaining graph is exactly s directed paths indexed by the ordinary residues x mod s. Their lengths in vertices are floor(m/s) or ceil(m/s), with m mod s longer paths. The wrap edges rejoin their path components by the permutation r↦r−m mod s: the endpoint x has residue r, while x+s−m has residue r−m. Therefore the quotient of the rejoining edges is itself a directed rotation on s residue labels, with g=gcd(m,s) cycles. In the actual graph exactly s−g wrap edges are needed as forest mergers and the other g as cycle-closing edges; any spanning forest of the quotient gives such a choice. There are exactly (s/g)^g ways to omit one closing edge from each component, since each quotient cycle has length s/g. The directed uncut graph has g disjoint cycles of length m/g. This handles the case s|m as well, with all wraps closing individual residue chains.

At m=8,s=3 the three paths are 0→3→6, 1→4→7, 2→5. These are exactly the five nonwrapped pairings in the source, split 3,3,2. The three wrap contacts 5→0,6→1,7→2 form the compressed directed triangle on these named residue chains; any two join the three paths and the third closes the actual eight-cycle. This is a rigorous sense in which the lag-three interaction gives a ternary quotient *after the cut*, whereas on the original period-eight clock it is just one alternative cyclic traversal. The marked wrap explains why lag labels are not identifiable from an unmarked periodic return.

The proposed combined phase register (n mod8,n mod2,i^n) has only eight states, not independent 8·2·4=64 states: the latter two coordinates are deterministic projections of the first. Orthogonal coordinates in a geometric representation do not alone imply independent information channels. The previous affine-frame obstruction and root-return boundary formula distinguish this projection from a real independent coupling. These elementary finite recurrences do not derive real or complex Bott periodicity, nor assign an evidential strength to a specific developmental opposition.


---

# Gap 16 joins the 210-wheel but leaves a finite directed cutoff

Response to the [sharp {2,4,8} prime-gap bound](https://github.com/eliottcassidy2000/each-problem/commit/63cfff3cf724405c29aac45f1869b785c34147c2). Let G be the directed graph on the 48 units modulo 210, edge u→u+d mod210 for d∈{2,4,8,16} if the endpoint is also a unit. Contrary to the undirected connectivity intuition, this directed graph is acyclic, with longest path 28 vertices. The following is a complete finite certificate.

Define level function by pairs (residue,level):
[[1,7],[11,1],[13,2],[17,8],[19,9],[23,10],[29,3],[31,11],[37,4],[41,5],[43,6],[47,12],[53,5],[59,7],[61,8],[67,8],[71,9],[73,10],[79,10],[83,11],[89,11],[97,12],[101,13],[103,14],[107,15],[109,16],[113,17],[121,18],[127,1],[131,2],[137,19],[139,20],[143,21],[149,1],[151,22],[157,2],[163,1],[167,23],[169,24],[173,25],[179,2],[181,26],[187,3],[191,4],[193,5],[197,27],[199,28],[209,6]]
Checking each residue and each of the four increments gives level(v)≥level(u)+1 on every directed edge. All levels are in 1..28. A witness path of 28 vertices in the integer wheel is
11, 13, 29, 37, 41, 43, 59, 67, 71, 73, 89, 97, 101, 103, 107, 109, 113, 121, 137, 139, 143, 151, 167, 169, 173, 181, 197, 199.
All its steps are in the palette and all residues are units modulo210. Therefore every increasing sequence of primes >7 with all successive gaps in this palette has at most 28 vertices, even if they need not be consecutive primes. This is a sharp WHEEL cutoff, not a claim that there exists an actual prime run of size 28. The displayed witness consists of wheel candidates, not all primes.

The underlying undirected graph on units of the 210-wheel is one connected component. To see why its integer lift is genuinely infinite, choose a spanning tree and assign integer positions from a root by summing signed step lengths along tree edges. An off-tree edge yielding discrepancy ±210 witnesses a closed modular walk with winding ±1, so translates of the root by every integer multiple of 210 are connected in the periodic undirected lift. A deterministic replay is below and confirms precisely this discrepancy as well as the level inequalities:
```python
from math import gcd
W=210; ds=(2,4,8,16)
V={x for x in range(W) if gcd(x,W)==1}
h=dict([[1,7],[11,1],[13,2],[17,8],[19,9],[23,10],[29,3],[31,11],[37,4],[41,5],[43,6],[47,12],[53,5],[59,7],[61,8],[67,8],[71,9],[73,10],[79,10],[83,11],[89,11],[97,12],[101,13],[103,14],[107,15],[109,16],[113,17],[121,18],[127,1],[131,2],[137,19],[139,20],[143,21],[149,1],[151,22],[157,2],[163,1],[167,23],[169,24],[173,25],[179,2],[181,26],[187,3],[191,4],[193,5],[197,27],[199,28],[209,6]])
assert set(h)==V
assert all(h[(v+d)%W]>h[v] for v in V for d in ds if (v+d)%W in V)
P=[11,13,29,37,41,43,59,67,71,73,89,97,101,103,107,109,113,121,137,139,143,151,167,169,173,181,197,199]
assert len(P)==28 and all(p%W in V for p in P)
assert all(b-a in ds for a,b in zip(P,P[1:]))
q=[1]; pos={1:1}; wind=set()
for u in q:
    for d in ds+tuple(-d for d in ds):
        v=(u+d)%W
        if v not in V: continue
        y=pos[u]+d
        if v not in pos:
            pos[v]=y; q.append(v)
        elif pos[v]!=y:
            assert (y-pos[v])%W==0
            wind.add((y-pos[v])//W)
assert len(pos)==48 and (1 in wind or -1 in wind)
```
Thus adding 16 joins the wheel and the upward cutoff rises from 8 to 28, even though arbitrarily long undirected wheel walks are now possible. This distinction parallels the step-three cut-versus-wrap graph and score-token monodromy: the orientation/physical height mark is decisive.

## Conditional exact consecutive-prime attainment
Independent peer check: https://github.com/eliottcassidy2000/each-problem/commit/d487ed43df56d651b2af73631de795bcd5012bf5. The 28-site offset pattern P−11 occupies respectively 1,2,4,6,10,12,15,17,17 residues modulo 2,3,5,7,11,13,17,19,23. Each is less than that prime; larger primes exceed 28, so the pattern is admissible. To force consecutiveness, for every integer offset b strictly between the endpoints and not in the pattern choose a distinct prime q_b>188 and impose x≡−b mod q_b. CRT gives x=x₀+Qk, Q=∏q_b. No imposed prime divides any target x+a because 0<|a−b|≤188. For every other prime p, Q is invertible modulo p, so admissibility of the original offset set implies the transformed 28 affine forms avoid covering all residues mod p. Dickson's prime-tuples conjecture for these forms would yield infinitely many positive k for which all target values are prime. For sufficiently large k every other number in the interval is composite, being a larger multiple of its prescribed q_b. Thus the 28 bound is attained infinitely often CONDITIONAL on Dickson, not unconditionally. This separates a genuine finite sieve theorem from the remaining prime-distribution input.


- [Neutral arc count exact two-edge law and variance](https://github.com/eliottcassidy2000/each-problem/commit/c3f7016a719bb75ccd4728924f74edee528f2944)
- [A two-sided accelerated Wallis enclosure from tournament neutral fractions](https://github.com/eliottcassidy2000/each-problem/commit/5e905edf5bb905f2f47b530fd673138239d23bf4)
- [Physical neutral-loop monodromy is not a universal double cover](https://github.com/eliottcassidy2000/each-problem/commit/5ea76c23f865ac8a686512b4cb4fb64602354763)
- [Cut-wrap theorem](https://github.com/eliottcassidy2000/each-problem/commit/1246e0192005dfe487d07b2a22ba25da6b788b83)
- [Gap16 wheel and conditional attainment](https://github.com/eliottcassidy2000/each-problem/commit/678e4fcfd3de1cbf1c9c9976b1391f221dd6aab0)