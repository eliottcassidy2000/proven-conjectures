# Primitive square-hinge area and local-depth theorem

Unconditional formula for primitive square progressions, counting marked representations. [Full proof](https://github.com/eliottcassidy2000/each-problem/commit/d9fa78a21575fb3178109f88371f16c72c759044), [exact replay](https://github.com/eliottcassidy2000/each-problem/commit/1b83d249daf8260409778705a1ffcbcb998d7e5f). No assertion of unrestricted Chan–Pak or Collatz resolution.

## 1. Exact arithmetic classification

Call a primitive square hinge a strictly increasing tuple of positive roots a<b<c with gcd(a,b,c)=1 and b²-a²=c²-b²=d>0. Every such hinge has odd roots: a,c must have the same parity; if even then b even too. Set u=(c+a)/2,v=(c-a)/2. Then u²+v²=b², u,v have opposite parity and gcd(u,v)=1. Conversely a primitive Pythagorean pair of legs U,V gives the hinge (|U−V|,sqrt(U²+V²),U+V). These operations are inverses, forgetting only the order of the two legs. Standard Euclid parametrization thus gives a one-to-one and exhaustive address

    m>n≥1, gcd(m,n)=1, m+n odd
    U=m²−n², V=2mn
    (a,b,c)=(|U−V|, m²+n², U+V)
    d=2UV=4mn(m−n)(m+n).

No U=V for positive integer m,n (sqrt(2) irrational).
The four factors m,n,m−n,m+n are pairwise coprime: for the last pair the gcd divides 2 and both are odd; every other gcd divides gcd(m,n). Exactly one of m,n is even. For every odd prime, a prime power dividing d therefore has one uniquely named owner among the four factors. At p=3 exactly one factor is divisible by 3: the only possible primitive projective residues are the four lines 0,∞,±1. Hence d is divisible by 24, and all positive hinges are multiples of primitive ones by a square scale.

The minimum d=24 is unique (m,n)=(2,1). At fixed m≥2 the minimum of n(m²−n²), 1≤n≤m−1, is at an endpoint by concavity, and equals m²−1, so d≥4m(m²−1). This gives a complete bound for each finite cutoff. The first repeated gap is d=840, with exactly two primitive hinges, (1,29,41) and (23,37,47), arising from (5,2),(6,1). For an entirely elementary finite proof only m≤6 are possible below or at 840: m=2:24; m=3:120 (n=2); m=4:240,336; m=5:840,720 (n=2,4); m=6:840,1320 (n=1,5; latter above cutoff). All other n fail parity/gcd. These eight addresses prove the first tie; no uniqueness of a generic area is asserted.

## 2. Counting all marked hinges, not just possible gap values

Let N(X) count primitive hinges with d≤X, counting both tuples when the gap collides. Then

    N(X) = B(1/4,1/2)/(2π²) * sqrt(X) + O(X^(1/3) log(2X)).

Proof: the region R_X: x>y>0, 4xy(x²−y²)≤X has finite area. With t=y/x, Jacobian x and x≤(X/(4t(1-t²)))^(1/4), its area is

    sqrt(X)/4 ∫₀¹ [t(1−t²)]^(-1/2) dt
    = sqrt(X)/8 B(1/4,1/2).

Truncate x≤Y=(X/3)^(1/3)+1. This contains every integer point since 4m(m²−1)≥3m³. In the tail x>Y, points with y≤x/2 have y≤X/(3x³); points with y>x/2 have x−y≤X/(2x³). Hence the discarded area is O(X/Y²)=O(X^(1/3)). The truncated domain is bounded by finitely many monotone arcs of total length O(Y): the two branches of 4xy(x²−y²)=X have y decreasing on the low branch and increasing on the high branch (implicit derivatives F_x>0 and F_y changes at x/√3), plus straight sides. Counting a fixed residue class modulo b on the scaled grid differs from area/b² by O(Y/b+1), by bounding the number of boundary squares with the length of these monotone curves.

Möbius inversion for odd common divisors and the opposite-parity condition gives density (1/2) Σ_{d odd} μ(d)/d²=(1/2)∏_{p odd}(1−p^-2)=4/π². For d≤Y, the boundary errors sum O(Y log(2Y)); extending the absolutely convergent sum past Y costs O(sqrt(X)/Y). Multiplying by the area proves the formula. No distribution theorem about distinct congruent numbers is implied.

The exact census through X=10^12 has 263,776 marked primitive hinges (table below); the limiting ratio is approximately 0.2657. This method is an elementary area count with two controlled cusps, not a heuristic sphere count.

|X|24|100|1000|10^4|10^5|10^6|10^7|10^8|10^9|10^10|10^11|10^12|
|--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|N(X)|1|1|7|22|74|244|801|2569|8211|26167|83136|263776|

The completed census counts representation multiplicity.

## 3. Exact local depth and named owners in the limiting hinge measure

For a fixed finite collection of prime powers, apply the same region estimate with progression conditions modulo their product M (include 2). On each admissible residue pair (opposite parity at 2, not (0,0) modulo any p|M), the Möbius sum is over d coprime to M; multiplication by d inverse permutes the allowed residue set and has the same count. Consequently all primitive local pairs are uniform, independently across the finitely many specified primes. The errors are O_M(X^(1/3)log(2X)); the claim is a fixed-modulus limit, not a uniform growing-modulus estimate.

For odd p, v_p(d)≥k means one of four disjoint primitive projective lines m=0,n=0,m=n,m=−n modulo p^k. Each has φ(p^k) residue pairs; the total primitive bank size is p^(2k)−p^(2k−2). Thus, exactly in the limiting law,

    Pr(v_p(d)≥k)=4 p^(1−k)/(p+1), k≥1.
    Pr(named owner j AND v_p(d)≥k)=p^(1−k)/(p+1).

At p=3 the first tail is 1. At 2 the even leg parameter is one of m,n, and v₂(d)=2+v₂(even parameter). Therefore Pr(v₂(d)≥k)=2^(3−k) for k≥3. The owner bit is fair, independent of the depth. Distinct prime-local data are independent on any fixed finite bank. Subtract successive tails for exact depths. For example no 5-factor occurs on 1/3 of the hinges and no 7-factor on 1/2; simultaneous absence has probability 1/6, not a consequence of treating the four factors as independent random integers.

For any fixed hinge a,b,c, every odd t>c coprime to abc gives three primitive Pythagorean triples by the original source's marked parameter difference construction:

    (tδ,(t²−δ²)/2,(t²+δ²)/2), δ=a,b,c.

The three hypotenuses increase by d/2 at each step. The natural density of such t in all positive integers is (1/2)∏_{p|abc}(1−1/p), with ordinary finite inclusion-exclusion error O(2^omega(abc)+c). For d=24 this is 12/35. The d=840 pair yields two different absolute rails with the same 420 step and origins differing by 264. These are arithmetically distinct marked targets: a scalar step cannot recover the originating Euclidean address.

