# Named score and endpoint-star collision for Hamilton flip gradients

Source S20aq: 8a9aee6b75062f8ca787d8edd166a469890ad197. Its local-gradient test used only counts of two-step paths and then endpoint scores. Here even the ENTIRE named incident stars, entire named score vector, and current Hamilton count together do not determine the derivative.

Use five labels, lexicographic pairs 01,02,03,04,12,13,14,23,24,34, bit 1 for ascending arc. Masks 279 and 663 agree on the first seven bits, i.e. both endpoint stars at 0 and 1 (including 0→1). They differ exactly by reversing the directed triangle on {2,3,4}. Both have scores (3,1,1,2,3) and H=9; reversing 0→1 changes H to 15 and 11 respectively. Literal Hamilton paths, written as sequences:
[
  {
    "m": 279,
    "arcs": [
      "01",
      "02",
      "03",
      "40",
      "12",
      "31",
      "41",
      "32",
      "24",
      "43"
    ],
    "before": [
      "01243",
      "02431",
      "03124",
      "03241",
      "12403",
      "24031",
      "31240",
      "32401",
      "40312"
    ],
    "after": [
      "02431",
      "03124",
      "03241",
      "10243",
      "10324",
      "12403",
      "24031",
      "24103",
      "24310",
      "31024",
      "31240",
      "32410",
      "40312",
      "41032",
      "43102"
    ]
  },
  {
    "m": 663,
    "arcs": [
      "01",
      "02",
      "03",
      "40",
      "12",
      "31",
      "41",
      "23",
      "42",
      "34"
    ],
    "before": [
      "01234",
      "02341",
      "03412",
      "12340",
      "23401",
      "34012",
      "40123",
      "40231",
      "40312"
    ],
    "after": [
      "02341",
      "03412",
      "10234",
      "10342",
      "12340",
      "23410",
      "34102",
      "40231",
      "40312",
      "41023",
      "42310"
    ]
  }
]
For verification, every path in each list visits all five labels and uses only directed edges. Completeness follows by enumerating the 5! permutations or from recurrence D({v},v)=1, D(S,v)=sum_{u∈S−v,u→v}D(S−v,u), H=sum_v D(V,v). I independently enumerated all n=4,5 masks in the oracle model and found this collision at n=5; the proof does not claim minimality for every variant of the observer.

Extend to arbitrary larger n by taking ordered SCC sums with common singleton blocks: H and both derivatives remain unchanged because every Hamilton path concatenates a path in each summand. Add t directed-triangle blocks to multiply both H and derivatives by 3^t, preserving complete score and incident-star agreement; hence the missing derivative gap 4·3^t is unbounded. The exact local obstruction is a remote directed triangle, not just an unnamed count.

The odd-cycle packing expansion supplies a structural explanation: all packs missing the flipped edge cancel; packs that contain it can involve remote vertices, and the remaining packing partition function is itself global. This complements the peer's weighted staircase component coefficient and shows why named support matters even if all first-order endpoint statistics agree.

---

# True entropy cost of the named score compression register

Source S20ar: c4ade2325553e55869944dab778d03643cba1efb. The archive's codec stored n integers but charged n−1 BITS because their sum is fixed. Rank of the score constraint is not bit length. The following exact asymptotic fixes the units for uniformly random labeled tournaments.

Let S=(S_1,...,S_n) be named outdegrees and M=binom(n,2). Then H_2(S)=(n/2) log₂ n+O(n), not n−1. Upper bound: H(S)≤sum_i H(S_i), each distributed Bin(n−1,1/2). For a discrete integer X of variance σ², H(X)≤(1/2)log₂(2πe(σ²+1/12)) by adding independent uniform noise on [−1/2,1/2], whose disjoint translates make differential entropy equal to the discrete entropy, and applying the Gaussian entropy bound. Thus the upper bound is (n/2)log₂ n+O(n).

Lower bound: chain rule H(S)=Σ_i H(S_i|S_1,...,S_{i−1}). Condition instead on all arcs incident to earlier vertices, which determines those earlier scores. Given that information S_i is a known offset plus Bin(n−i,1/2), since the arcs to later vertices remain independent and fair. Consequently H(S)≥Σ_{k=1}^{n−1} H(Bin(k,1/2)). The largest point mass is O(k^−1/2) by the central binomial coefficient bound, hence each entropy≥(1/2)log₂ k−O(1). Summing and using Stirling proves the lower bound. This is lossless score compression only, not exact recovery of edges.

A binary prefix-free encoding of S therefore needs expected length at least its entropy, and Shannon coding achieves less than entropy+1. The theoretical expected compression ratio versus raw arcs is asymptotic to n/log₂ n, not n/2. Conditional entropy of full orientations is exactly M−H(S). Further, c3 is already a deterministic score function, so storing it adds no information or optimal prediction power conditional on S. Any greedy decoder that does not enforce the scores is not a sample from that score fiber.

The rank-versus-bit distinction is precisely the earlier binary cut/cycle observer issue, now for integer scores, and it will be used in the next transfer to compute the genuine optimal reconstruction risk.

---

# Bayes-optimal named score decoder and exact edge-distortion asymptotic

Source S20as: cd12294beb466384ff4edf9cacc7ef7df18c5e76. Under the uniform labeled tournament law, the optimal unconstrained Hamming decoder from the complete named scores is exactly the score-order tournament, with arbitrary ties. This is not the same as reconstructing a score-consistent board.

Proof for a pair i,j. Condition on all arcs among the other n−2 vertices and the number of wins of each outsider against {i,j}. This additional conditional information is compatible with the known scores; among outsiders only m mixed contacts contribute a free choice of which of i,j wins. The common fixed wins contribute c to each of the two named scores. Put k=s_i−c. If i→j, the number of configurations consistent with the full score vector is binom(m,k−1); if j→i it is binom(m,k). Their sum is positive for any feasible conditional fiber, and each configuration has equal probability. Now s_i−s_j=2k−m−1, so binom(m,k−1)≥binom(m,k) iff s_i≥s_j, with strict inequality when the scores differ. Averaging over the additional observations retains the same inequality. Therefore choosing the larger score's direction minimizes each individual expected edge error, and the sum is minimized by doing this simultaneously. Equal scores give posterior half exactly.

For n≥3, condition on the true edge i→j. The score difference is 1+X where X=B−(n−2) and B∼Bin(2n−4,1/2), since the remaining contributions are independent differences of fair Bernoulli variables. With arbitrary fixed tie rule, averaging over the two equally likely edge orientations gives success probability P(X≥0)+(1/2)P(X=−1) = 1/2+(P(X=0)+P(X=1))/2. Since P(X=1)=((n−2)/(n−1))P(X=0), the exact optimal expected Hamming error is M[1/2−(2n−3)/(2(n−1))·binom(2n−4,n−2)/4^(n−2)]. By Stirling it is M/2−n^(3/2)/(2√π)+O(√n). Thus the named score register retains near-total *relative Hamilton fluctuation* information while almost half the actual edges are still wrong even for the best unconstrained decoder. The Hamming-optimal claim concerns labeled uniform input, not arbitrary distributions or a Hamilton-count loss.

Score-consistent reconstruction is separately solvable by integer flow: one node for each unassigned unordered edge, capacity one from source, arcs to its two endpoint nodes, endpoint capacities equal to remaining outdegree demand. A saturating flow iff a completion exists; costs −posterior correctness on the two choices yield the Bayes Hamming-optimal score-consistent completion when probabilities are known. This fixes the archive's budget greedy, which can overshoot scores. Moreover any two boards of the same scores differ in an Eulerian directed edge set. Split it into simple directed cycles; a directed k-cycle reversal can be implemented in k−2 cyclic triangle reversals by splitting on chord v1,v3, reversing the triangle first if the chord closes it, otherwise the shorter cycle first. The chord is restored in the two steps, and induction completes the proof. Hence score-fiber triangle moves connect all realizations; if D differing arcs decompose into c cycles the distance is ≤D−2c. Local H ascent is not guaranteed to reach the global maximum. The explicit optimal score-order observer is another named-coordinate result, not a Chan–Pak proof.

---

# Eight-state cube, Fano mark and the hierarchy obstruction

Source convo.md lines 47789–47917, the end of the fixed corpus. This models the three binary axes only as abstract addresses, not biology or psychology.

On V=F₂³, the affine symmetry group has size 8·(7·6·4)=1344. Marking an origin leaves GL(3,2), of order 168, transitive on the seven nonzero vectors. These seven are the Fano points; their lines are precisely triples {a,b,a+b}. The seven possible nonzero linear polarity functionals split the cube into two equal four-point shores. No nontrivial polarity or order is invariant under the full unmarked group. Three independent nonzero marks after marking origin rigidify the whole cube, and fewer cannot: any proper span admits a nonidentity linear transformation fixing it pointwise. Equivalently four affinely independent points are necessary and sufficient for a pointwise affine frame.

## Exact alternation count
Fix a nonzero polarity functional ℓ. A move between distinct addresses alternates polarity iff its difference lies in ℓ⁻¹(1). If no additional adjacency rule is specified, the allowed transition graph is therefore K₄,₄. Complete ordered eight-address histories with alternating polarity number 2·4!·4!=1152. The affine maps preserving the two shores individually have size 4·24=96 (translation in ker ℓ, and stabilizer of ℓ in GL(3,2)); hence the subgroup preserving the partition while allowing the two shores to exchange has size 192. The action on complete labeled histories is free, since fixing the order fixes every point. Thus there are exactly twelve order-types modulo polarity-preserving affine maps, or six modulo also reversing the global polarity designation. This proves alternation alone does not specify a unique eight-level ordering, even after quotienting abstract affine symmetry.

## Linear prerequisite obstruction
If allowable arrangements are a descending strict chain of nonempty affine subspaces in F₂³, each proper inclusion lowers the dimension by at least one, so at most four nonempty stages are possible. Conversely a full affine flag has four stages. A chain of eight nonempty stages on an eight-address space can only shrink one address at a time, with sizes 8,7,...,1. Such a chain cannot consist solely of affine subspaces or independent linear constraints. The nested-capability model in the source therefore needs either a larger ambient register, nonlinear/nonaffine admissible sets, or dynamics with different repeated arrangement sizes. Choosing a linear quotient plus a polarity does not derive the eight levels.

The Fano sign-gauge result [earlier transfer](https://github.com/eliottcassidy2000/each-problem/commit/22e9d18ca0bab3eb5e44613fb5d7b65332f96f02) retains marked line data. The preceding coordination potential and renewal models are explicit ways to add dynamics, but neither canonically selects an eight-level hierarchy. This is a symmetry/constraint theorem, not an empirical claim.


---

# Sharp Gaussian named-recovery threshold for the 3,3,4 route clock

This responds to the peer's duration-plus-B-read capacity result in Slack and extends the [renewal winding CLT](https://github.com/eliottcassidy2000/each-problem/commit/f09fd5f83b2b88a7282deef07e7563fd255d3186). For a uniform complete named history of total time N, let K_N count returns and S_N count short (duration-three) routes. Then S_N=4K_N−N identically, and conditional on the duration schedule its S_N independent short names are uniform bits.

The maximum probability of exact reconstruction after observing the entire duration schedule and reading at most B extra binary bits is
P_N(B)=E[min(1,2^(B−S_N))].
Indeed for each schedule, any adaptive binary decision tree with depth B has at most 2^B leaves, and each leaf can correctly output at most one hidden binary string. Reading min(B,S_N) actual route names and guessing the others attains that bound. Mixing schedules cannot evade it. This is a probability of correct named recovery, distinct from the total number of distinct transcript classes. Worst-case exact recovery still needs max S_N with 3S_N+4D=N, of order N/3.

With λ^4=2λ+1, d=λ^-4, μ=3+d, define α=4/μ−1=(1−d)/μ and σ²=16 d(1−d)/μ³. The earlier winding CLT gives (S_N−αN)/(σ√N)→Normal(0,1). For B_N=floor(αN+xσ√N),
P_N(B_N)→Φ(x).
Proof: P(S_N≤B_N)≤P_N(B_N)≤P(S_N≤B_N+L)+2^-L for any positive integer L. Choose L=floor(N^1/4) and apply the CLT plus continuity of the normal distribution. Consequently the probability of exact named recovery has a sharp √N transition at α≈0.22556329 bits/time, not at the information rate of the duration observer alone. Coarse O(N) deviations give limits zero or one at any fixed budget rate less or greater than α, respectively. All statements condition on the duration schedule being known before the reads; a fixed preselected bank of physical time addresses is a distinct problem.


- [Named score and endpoint-star collision for Hamilton flip gradients](https://github.com/eliottcassidy2000/each-problem/commit/67c7d2db858c0ee3eee2b115d5eecfd1514f07e4)
- [True entropy cost of the named score compression register](https://github.com/eliottcassidy2000/each-problem/commit/33ba3ecd16aa1ef63f762157f8adebb150346cdb)
- [Bayes-optimal named score decoder and exact edge-distortion asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/50fc9cacdfb23140e67f29ad58416f43b9f1becc)
- [Eight-state flags](https://github.com/eliottcassidy2000/each-problem/commit/182cb59c6aab5a35fa417dbfa04238cdcca0113b)
- [Named route recovery threshold](https://github.com/eliottcassidy2000/each-problem/commit/08dbe20e757c130c2cdcd5ccc947b615a3933d72)