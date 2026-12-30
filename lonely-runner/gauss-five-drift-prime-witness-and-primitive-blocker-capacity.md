# Transfer 3239 — piece count is a divisor-center register
Source [S32](https://github.com/eliottcassidy2000/math/commit/7c4019f15371365bddac12b1f589ca6148a7801a), actual Norm Region measure floor. For A positive speeds, define Q(A)={d≥1:d divides some v∈A}. Distinct danger tooth centers k/v on the circle number exactly C(A)=Σ_(d∈Q(A))φ(d), by reduced denominator. Every open danger connected component contains a center; when union proper, its component count equals the count of nonempty connected safe components, including isolated points. On [0,1] the zero danger component wraps, so safe count remains the same. Thus good pieces ≤C(A)≤1+Σ(v−1), improving 1+2Σv. For sufficiently small positive h distinct centers have disjoint teeth, so equality is sharp for fixed A. This is actual physical piece count, not a Lean patch to degenerate Region representation.

If live safe lengths are L_j, μ=ΣL_j, then the exact individual maximum tail danger mass on a component is (floor(wL_j)·2h+min({wL_j},2h))/w. In particular at h=1/14 the total charge ≤μ/7+6C_live/(49w), so w>C_live/(7μ) guarantees positive surviving measure. Or just use the largest closed safe component: L_max≥1/(7w) guarantees it cannot fit inside an open danger tooth. This improves the archive's quadratic peel when a long component exists. More distributed floors can exploit the distinct-center count. Core {1,…,11,13} has 54 distinct centers, only ten actual safe components, four live (see transfer3240). No general LRC closure.

# Transfer 3240 — exact prime witnesses for an aligned core
Source [S33](https://github.com/eliottcassidy2000/math/commit/251c81e4da639c9b14495647964d46e413394618), threshold ~1.67M for A={1,...,11,13}. Exact Fraction union sweep gives isolated safe points 1/14,3/14,5/14,9/14,11/14,13/14, and four closed intervals:
[15/182,13/154], [29/70,41/98], [57/98,41/70], [141/154,167/182].
Total length426/35035, max 1/245. Consequently any tail V≥35 clears (open tooth length1/(7V)≤1/245), lcm tails X≥5, vs archived X≥17. Smaller tails covered in transfer3235.

Theorem for prime q≥2520: witness p/q exists iff q does NOT divide V(V−12)(V+12)(V−24)(V+24). If all numerators in longest interval fail, centered residues of consecutive p differ by constant c≡V mod q and |c|≤2/(7L)=70 (transfer3235, q≥4/L=980). For each 1≤|c|≤70 intersect its closed safe bands with the four live core intervals. Exact sweep finds only |c|=12,24 with no positive-width intersection; all others have a component length≥1/2520. In the latter case any q≥2520 has a numerator in it. Conversely drift 0 fails; drifts ±12,±24 have only isolated common safe points, each a core or tail endpoint of denominator≤336, none 0 or1. Thus no prime q≥2520 works for those drifts. Both directions proved. Replay:
    from fractions import Fraction as F
    I=[(F(15,182),F(13,154)),(F(29,70),F(41,98)),
       (F(57,98),F(41,70)),(F(141,154),F(167,182))]
    zero=[]; worst=F(1)
    for c in range(1,71):
      M=max(max(F(0),min(b,F(14*k+13,14*c))-max(a,F(14*k+1,14*c)))
            for a,b in I for k in range(c))
      if M==0: zero.append(c)
      else: worst=min(worst,M)
    assert zero==[12,24] and worst==F(1,2520)
Core intervals: sort ((14k−1)/(14v),(14k+1)/(14v)) for v∈A,k=0..v, merge only strict overlaps, take gaps. Actual Fraction replay checks both interval list and all drift bands; worst c36. Thus the five signed drifts are precisely zero and signed copies of the two tight-family insertions, not 287 arbitrary carries. PNT applied to the product of five nonzero shifts yields first prime witness ≤(5+o(1))ln V as V→∞. General LRC14 untouched.

# Transfer 3241 — sharp primitive compressed divisor capacity
Source [S34](https://github.com/eliottcassidy2000/math/commit/a955ece1c53da3e3d79487d8e633dffd730d1104), first-free-modulus O(log M), heuristic compressed blockers. For fixed r≥2, let q*(A)=min{q≥2:q divides no member}. Over r distinct positive integers ≤M with gcd1 and ratio≤2, max q*(A)=(r+o(1))ln M. This is divisibility capacity, not a witness bound.

Upper: Q=q*−1, all prime powers≤Q divide some member, so lcm(1,…,Q)|lcm(A)≤M^r. ψ(Q)≤r ln M; established PNT ψ(Q)~Q.

Lower: fix ε>0, Q=floor((r−ε)ln M). Each prime p≤Q has maximum power D_p≤Q, total log weight ψ(Q)=Q+o(Q). Reserve a bin of primes in (Q/2,Q] of weight Q/r+o(Q) by taking until target or exhaustion. This is possible because total weight ~Q/2, including r=2. These primes have no other multiple≤Q. Distribute remaining maximal powers among r−1 bins by minimum current log weight; individual weight≤ln Q, so each bin weight Q/r+o(Q). Add lcm(1,…,floor√Q) to each ordinary bin, costing O(√Q)=o(Q) in log. Then every q≤Q either is a reserved prime, or has at most one prime-power factor>√Q assigned to an ordinary bin and all smaller factors shared. Reserved bin D0 is coprime to every ordinary bin. Each D_i≤exp(Q/r+o(Q))=o(M). Choose distinct prime cofactors c_i>Q in [M/(2D_i),M/D_i], which exist in growing supply by PNT on dyadic intervals. Then v_i=D_i c_i in [M/2,M], distinct by unique >Q prime factor, gcd1 by pairwise coprimality of reserved and ordinary bins, and cover every q≤Q. Thus q*>Q and ε→0 proves lower.

Literal exact arithmetic replay using greedy bins and distinct prime cofactors in [N/D_i,2N/D_i], r2,3,13 and Q50,200,500: nine banks all primitive, distinct and ratio≤2, cover every q≤Q. At r13,Q500 the ratio Q/ln(maxv)=6.581 at 110-bit max; r2,Q500 ratio1.836. Overheads vanish asymptotically. This closes the asymptotic coefficient for first-free modulus even in compressed primitive sector, not the existence of good numerators at that modulus. In fact all these compressed banks are trivially lonely by the already-proved comparable-speed lemma, so this distinction is essential.