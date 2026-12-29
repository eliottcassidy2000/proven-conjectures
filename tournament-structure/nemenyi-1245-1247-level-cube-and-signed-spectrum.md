# The equal-H level graph contains induced hypercubes of symmetric classes

Source [S20by](https://github.com/eliottcassidy2000/math/commit/40f46cca5c39fb04df8035d317cbdbbc41fe1ebc). Contrary to the finite extrapolation that all level-edge endpoints have trivial automorphism groups, there are arbitrarily large induced level cubes with nontrivial stabilizers. In five-site lexicographic pair masks, take A=8 and B=10, differing by one bit (01 is bit0, 02 bit1). Both are strongly connected; H(A)=H(B)=9, and they are nonisomorphic canonical representatives. Replay: calculate H by all 120 permutations and canonicalize over the same permutations. Strongness follows because each contains 0→4 and the descending arcs 4→3→2→1→0, except in B also the extra 0→2 which does not remove that path. The total H count can alternatively be evaluated by the usual path subset recursion.

For any r≥1 take an ordinal sum of r copies chosen independently from A,B. Strong SCCs are exactly the named blocks, with their dominance order unique, so 2^r distinct isomorphism classes all have H=9^r (paths concatenate arbitrarily chosen Hamilton paths in each block). Flipping the designated internal arc realizes each cube edge. No additional single-flip edge joins two classes differing at more than one block: a flip inside a block affects only that SCC, and a cross-block flip merges at least its endpoint SCCs (there remain forward paths across the reversed contact through the two strong blocks), so it cannot produce another member of the family with the same SCC partition. Thus the induced subgraph is Q_r. Adjoin a directed 3-cycle as a further dominating SCC: H=3·9^r, and every class has nontrivial C3 subgroup of automorphisms. Extra universal sources give all n≥5r+3. This refutes the all-order trivial-aut premise and supplies exponential flat regions without orienting them by an arbitrary strict gradient. The construction does not say they are themselves strongly connected or that the full H-gradient width equals their size.

---

# The reversible flip metagraph has an exact signed cycle-index spectrum

Source [S20by-final](https://github.com/eliottcassidy2000/math/commit/07c2d0ad97a44848d553dee81f921ca8082f8dfc). The remaining spectral question has a complete answer for a canonical *weighted* quotient, not for simple adjacency. Let M=binom(n,2). Uniform random single-arc flip on labeled tournaments descends to class Markov chain P(C,D)=#arcs of representative C leading to D divided by M. Reversible measure is |C|/2^M, by counting undirected cube edges. Its eigenvalues are 1−2j/M, with multiplicity dim of S_n-invariant signed Walsh degree j.

Exact generating polynomial:
Σ_j mult(j)t^j = (1/n!) Σ_{π∈S_n} ∏_{unordered pair orbits O} (1+ε_O t^|O|),
where ε_O is +1 except the antipodal orbit in each even site cycle, where it is −1. To see this, degree-j Walsh monomials are products of named sign coordinates; the trace of π counts only invariant edge subsets, which are unions of pair orbits, each weighted by its accumulated orientation sign. Averaging traces projects onto invariant functions. An odd site cycle ℓ has (ℓ−1)/2 positive orbits of length ℓ; an even cycle has ℓ/2−1 positive orbits of length ℓ and one negative orbit ℓ/2; cross cycles have gcd positive orbits of lcm length. These give the entire spectrum from partitions, including repeated eigenvalues. No degree-one invariant because swapping the two endpoints changes that coefficient's sign; degree two has exactly one invariant, the signed wedge sum, since a disjoint edge pair allows an endpoint swap on one edge and vanishes. Thus for n≥3 the largest nonconstant eigenvalue is 1−4/M. The spectrum, gap and reversible measure refer to the actual flip clock with loops and physical weights. The unweighted simple adjacency graph has different eigenvalues and is not determined by this formula.

---

# Directed transition orbits exactly cancel the first twin correction

Source [S20bz](https://github.com/eliottcassidy2000/math/commit/1c30146188ba6968ab7438022fb8cf2bd9fa2975). Let T_n count orbits of oriented cube edges (source tournament, named flipped arc), O_n count unoriented edge orbits. Let L_ex count exchangeable edge orbits, i.e. when some relabeling fixes the edge set and swaps its endpoints. Then T_n=2O_n−L_ex, because only such a stabilizer identifies the two directions. Not every loop in the class graph is exchangeable: masks4 and6 at four sites give an explicit isomorphic flip without an endpoint exchange (all 24 permutations checked). The previous exact endpoint-exchange count is therefore specifically L_ex; nonexchangeable loops contribute only a smaller-order tail, leaving the leading simple-edge correction unchanged.

For T_n, direct Burnside gives
T_n=(1/n!) Σ_{π all odd cycles} binom(f(π),2) 2^c(π)
with f=#fixed vertices and c=#edge orbits. Fixing a source tournament forces π all odd, and fixing the marked arc requires two fixed vertices. This direct formula explains why the first transposition correction to O cancels precisely in T. Table (order, tournament classes, O, L_ex, T), exact partition arithmetic:
- 3, 2, 3, 2, 4
- 4, 4, 10, 4, 16
- 5, 12, 50, 12, 88
- 6, 56, 376, 48, 704
- 7, 456, 4604, 296, 8912
- 8, 6880, 95664, 3040, 188288
- 9, 191536, 3450728, 54256, 6847200
- 10, 9733056, 219392960, 1716608, 437069312
The archived T_7=8912 is verified exactly without enumerating the 2^21 labeled tournaments. For n3,4,5 literal edge-orbit replay gives total loops 2,5,14 but exchangeable only 2,4,12 respectively. These are distinct from the simple quotient edges 1,5,30. From transfer1244,
T_n/(2|E(G_n)|)=1+2^(−n+2)+O(n^8 2^(−2n)).
The exact signed cycle-index relation makes quantitative the difference between the physical transition bank and simple quotient. It does not turn class-neighbor counts into stable scores or Hamilton counts.

---

# Threefold interaction has a sharp dynamical rate cone on the eight-state cube

Source: math/convo.md lines 3851–4200, centered Walsh grades and the distinction between geometric opposition and dynamic strength. The corpus asks for coefficients derived from a transition process rather than assigned a priori. Use the literal eight-state group G=F₂³, with a continuous-time random walk whose bit-flip generator is symmetric under coordinate permutations. Put a≥0 as the rate of each single-coordinate flip, b≥0 per two-coordinate flip, and c≥0 for the triple flip. All jumps are actual translations of the group.

The Walsh character of grade j is an eigenfunction with decay rate
λ_j=2[aj+bj(3−j)+c·1_(j odd)], j=0,1,2,3.
Proof: for a character χ_S, translation by h multiplies it by (−1)^{|S∩h|}. Each generator term contributes zero when that intersection is even, −2 times its rate otherwise. The counts for single flips, pair flips and the triple flip are j, j(3−j), and parity(j). This proves the formula for the entire symmetric generator.

**Exact inverse and admissibility cone.** Writing L_j=λ_j/2, the unique rates are
a=(L₂−L₁+L₃)/4,
b=(L₂+L₁−L₃)/4,
c=(L₃−3L₂+3L₁)/4.
So a proposed triple of grade-decay rates is realizable iff these three quantities are nonnegative. In particular the highest grade is strictly the slowest nonconstant mode iff b>a and 2b>a+c. It is strictly the fastest iff b<a and 2b<a+c. Both regimes are physically possible; the static cube geometry alone selects neither.

The most dramatic contrast is a=c=0,b>0. The pair jumps mix the two parity tetrahedra independently (λ₁=λ₂=4b) but preserve the grade-three bit exactly (λ₃=0), so the walk has two closed communicating classes. Adding an arbitrarily small positive a or c makes it irreducible while leaving the third grade long-lived. Conversely independent coordinate flips (b=c=0,a>0) give λ₁:λ₂:λ₃=1:2:3, so the threefold interaction is the first to decay rather than the strongest memory.

For arbitrary real observer f, its gradient-energy dissipation is given exactly by Σ_S λ_|S| |fhat(S)|² in the normalized uniform inner product; the autocorrelation is Σ_S exp(−tλ_|S|)|fhat(S)|². Therefore the instantaneous energy weight and long-time retention measure may favor opposite grades. This answers the corpus's proposed dynamic strength question in one fully specified renewal-free translation model. It does not identify human experience with this walk, nor imply a universal third-order dominance or a Hardy bound. The mod-24 elementary-abelian cube admits these literal abstract flips but actual prime adjacency supplies a different nonhomogeneous walk.


- [The equal-H level graph contains induced hypercubes of symmetric classes](https://github.com/eliottcassidy2000/each-problem/commit/7ad944f9ec229045b10a19411ee7d199c15401c3)
- [The reversible flip metagraph has an exact signed cycle-index spectrum](https://github.com/eliottcassidy2000/each-problem/commit/51cfaf14c275a27db7bfc30655976916db51de4e)
- [Directed transition orbits exactly cancel the first twin correction](https://github.com/eliottcassidy2000/each-problem/commit/1019a25d15ec3710b26e0b65fc8efe0baae9c54e)
- [Corpus proof](https://github.com/eliottcassidy2000/each-problem/commit/7ad3bd94ee40566bc710923daa36febe2fa66280)
- [Previous loop correction](https://github.com/eliottcassidy2000/proven-conjectures/commit/9a62817ae30c6bc7b4139046bbbc8568355dc48c)