# Integer rounding of prescribed Collatz histories: a one-tree guarantee and a two-tree obstruction

**Scope and review.** The two component arguments were independently read in full. This combines the [rounding result](https://github.com/eliottcassidy2000/each-problem/commit/340da4f051d7fe9719516347e05886d10b22d5fe) and [strict-arrival witness](https://github.com/eliottcassidy2000/each-problem/commit/601b735120f07bc097d67d27f76f1db8b01bb2db). It is a proved sampling statement on a given support. Neither the existence of other supports with more favorable statistics nor general Collatz convergence is decided. The negative result requires exact floor/ceiling quotas on both trees, not quotas relaxed by one further unit.

## I. Rounding one tree

This refines only the **rounding** step of [Plasma, prescribed histories, lines 1733–1798](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1733-L1798). Use its probability μ on a finite support of legal H-bit words for one target, and any integer K≥1 with K max μ(w)≤1. These hypotheses precede rounding. The construction below is elementary dependent rounding.

Choose any laminar collection of marks on the support (nested or disjoint). For instance, all prefix cylinders simultaneously, or all suffixes, or all residue classes of the actual starts modulo 2^j for all j. The shortcut map on an agreed prefix of length j and odd count r multiplies differences by 3^r/2^j. Equality modulo 2^j is equivalent to that parity prefix by induction, so the first and third choices coincide. The same construction works on any one nested tree of predicates, including tests of the starts raised to a fixed power modulo increasing powers of two.

**Theorem.** For every 1≤k≤H there is a set of exactly K distinct support words with uniform law ν satisfying simultaneously:

1. On every laminar mark C, Kν(C) equals floor or ceiling of Kμ(C). In particular no mark of mass at least 1/K disappears.
2. Write D=(ln 2)2^k+ln binom(H,k)+ln 2. On every selection of at most k positions the projected laws of ν and μ differ in total variation by at most √(2D/K). One may replace D by ln(2M) for any M predetermined event tests if asking for the corresponding probability errors instead.

If K≥2^(αH), the rounding error tends to zero exponentially even for k=floor((α−δ)H), 0<δ<α. This does NOT upgrade the preceding mixed window-law approximation to product behavior on linear-size sets of times. It shows that such a loss need not come from rounding. The coefficient α cannot be increased in the arbitrary-law result: on a uniform H-bit cube a k-coordinate marginal of any K-set has TV distance at least 1−K/2^k from uniform.

## Proof

Add the whole set and singleton leaves to the laminar family. Start with x_w=Kμ(w). Work from the leaves up. In each node pair two still fractional coordinates and vary them by (+t,−t) to one of the two extreme feasible endpoints, with probabilities preserving their conditional means. At least one becomes integral. Stop at each node when at most one fractional coordinate remains. Within that node the sum is still its original value; at later stages only that last coordinate can change, so its final count has the announced rounding. The root total is K, hence no fractional coordinate can remain there.

For any event A and λ>0 the product over w in A of (1+(exp λ−1)x_w) is concave along each pair move: its quadratic coefficient is nonpositive, or it is affine if at most one coordinate belongs to A. Thus its expectation cannot increase. At the end it is exp(λ Kν(A)). With b=μ(A) the initial product is at most exp(Kb(exp λ−1)), giving the usual upper-tail exponent

    Pr(ν(A)≥b+t) ≤ exp(−Kt²/2) for 0<t≤1−b.

Indeed optimize at λ=ln(1+t/b); the rate (b+t)ln(1+t/b)−t has second derivative 1/(b+t)≥1 throughout, and zero initial value and slope. If b=0 or b+t>1 the positive excess is impossible. Test all subsets of patterns on exactly k chosen positions. There are at most binom(H,k)·2^(2^k) such events and they include complements and all smaller tests by extension. The upper-tail union bound gives probability of failure at most 1/2. For M separate tests include complements; at threshold √(2ln(2M)/K) the strict form of the same exponential bound gives positive success probability (or increase the logarithm to ln(4M) for success probability ≥1/2).

On any fixed family of marked conditioning events one can include their intersections with every pattern test as well. For example a laminar tree with L nodes adds ln L to D. The conditional TV cost inside C is then at most (√(2(D+ln L)/K)+1/K)/μ(C) when ν(C)>0, by adding and subtracting the same numerator over μ(C). This is a simultaneous conditional guarantee, not a claim of a uniform lower bound on every branch.

## Why not both trees?

Here is an obstruction for general laws even at fixed Hamming weight. Take K≥3 distinct constant-weight binary codes c_i of a common length b. For each i modulo K put mass 1/(2K) on the two words

    c_i | 10 | c_i       and       c_i | 01 | c_(i+1).

Each named b-prefix and b-suffix has expected count one. Exact quotas in both trees force a perfect matching in a single even cycle. There are only two, each fixing the first middle bit, whose μ-law was fair. Thus the one-bit error is 1/2 for every such rounding. No assertion is made that this abstract obstruction itself consists of admissible Collatz histories.

## II. The physical two-tree example

The [one-tree rounding lemma](https://github.com/eliottcassidy2000/each-problem/commit/340da4f051d7fe9719516347e05886d10b22d5fe) preserves every prefix count up to integer rounding, plus small errors on joint observations. The two-tree counterexample there was only abstract. Here it is realized on physical starts in [Plasma's strict-arrival convention](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L29-L68).

**Theorem.** For m≥6 put H=84m+3, n=3m+1, K=2^(m−4). At a common positive odd target y prime to three there is a bank of 2K distinct positive odd starts prime to three, with n odd departures in H shortcut steps, all strict arrivals at exponent 1/16. Under the uniform bank law a certain parity bit is fair. Every K-subset respecting the floor/ceiling quotas for the prefix and suffix trees fixes that bit, hence has error 1/2. Such K-subsets exist. The target can depend on m.

**Proof.** In chronological order use a common prefix 100 and three blocks A,B,C, each with m ones. In block j=1,2,3 take m cells of length 2·3^j+2 with one 1 per cell in any position except the last two. For a word w put

    c(w)= Σ_{i:w_i=1} 2^i 3^(# later ones),   counting i from zero.

The forward numerator is 3^n x+c(w), denominator 2^H. In block j select a single residue of its local c modulo 3^(jm+2) with at least (2·3^j)^m/3^(jm+2)=2^m/9 members by pigeonhole. This gives at least K choices in each block. Every concatenation has the same c(w) modulo 3^(n+1): the j-th block has 3^((3−j)m) as a multiplier from its later ones, besides a fixed power of two from its position. Pick an odd y with

    2^H y ≡ c(w)+3^n mod 3^(n+1).

The last one makes c(w) a unit mod 3, so such y are positive units after choosing a positive representative. Every start x=(2^H y−c(w))/3^n is 1 mod 3. To see legality, invert from the target: on a final 0 double, on a final 1 use (2z−1)/3, integral from the residual numerator congruence mod 3. In each case the preceding word retains its inverse congruence by substitution. An integral inverse 1 yields an odd number, and the first letter of the full word is 1. Moreover every forward 1 comes with two following zeros. Any suffix partitions into 0 and 100. The inverse of 100 takes z to (8z−1)/3 ≥ (7/3)z at z≥1, strictly more than 2^(3/16)z, and a single inverse 0 doubles. Thus all intermediate states are positive and every nonempty suffix has the strict rate, including those beginning inside a cell.

Choose K distinct A_i and C_i, and two distinct B_0,B_1. Take

    100 A_i B_j C_(i+j mod K)   (0≤i<K; j=0,1).

Select a middle bit distinguishing the two B's. Determinism makes all starts distinct. Each named prefix through A and each named C suffix must be selected exactly once. On the cycle of prefix-to-suffix incidences this permits only the two perfect matchings j constant. These two choices also meet all finer quotas (at most one selected per parent) and all coarser ones (sums of exact quotas). Neither can preserve the fair bit.

This is a counterexample for rounding **within the specified support**, not to the existence of different history banks, not to the [source's profile theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1733-L1798), and not to convergence.

## Separate small-bank replay

Use longer one-hot cells with explicit period shifts instead of pigeonholing. For H=714,n=4,K=4 this yields y=65, eight starts; both matchings are confirmed by checking all 70 subsets, and every shortcut parity and strict inequality is checked over integers.

```python
from itertools import combinations
def alone(L,i):
 return '0'*i+'1'+'0'*(L-1-i)
def offset(w):
 return sum(2**j*3**w[j+1:].count('1') for j,a in enumerate(w) if a=='1')
A=[alone(57,j*18) for j in range(4)]
B=[alone(165,j*54) for j in range(2)]
C=[alone(489,j*162) for j in range(4)]
words=['100'+A[i]+B[j]+C[(i+j)%4] for i in range(4) for j in range(2)]
H=len(words[0]); n=4
y=(offset(words[0])+3**n)*pow(2,-H,3**(n+1))%3**(n+1)
if y%2==0:y+=3**(n+1)
X=set()
for w in words:
 x,r=divmod((1<<H)*y-offset(w),3**n)
 assert not r and x%2 and x%3
 X.add(x)
 for j,b in enumerate(w):
  assert x**16>y**16*2**(H-j) and x%2==int(b)
  x=(3*x+1)//2 if x%2 else x//2
 assert x==y
good=[J for J in combinations(range(8),4)
 if len({words[j][:60] for j in J})==len({words[j][-489:] for j in J})==4]
print(H,y,len(X),good)
```

