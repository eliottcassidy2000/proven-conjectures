# Exact enumeration of tournaments with odd-cycle packing matroids

**Theorem.** Let L_n and U_n count strongly connected labeled and unlabeled tournaments, respectively, whose vertex-disjoint odd-cycle packings form a matroid. For n≥6,
`
L_n = n! (2^(n−3)+n−13/3),
U_n = 2^(n−3)+n−3.
`
This closes the conjecture in [Shannon S433](https://github.com/eliottcassidy2000/each-problem/commit/2f218d112f592fe60956bdd5a299f3e11d1c2e43). The proof uses the exact criterion there: within a strong tournament, the condition is that no two directed triangles are vertex-disjoint. It is independent of the unrestricted Chan–Pak conjecture. This classification and formula were found in the follow-up research and independently replayed below.

## 1. Triangles with a common vertex (hub)

Remove a vertex contained in every triangle; the rest is transitive, hence has a unique increasing order. Encode its arcs to this order by a word b of n−1 bits, 1 meaning the hub beats the corresponding site. The board is strong iff b starts 1 and ends 0 (otherwise a source or sink exists; conversely every site can reach and be reached from the hub along the remaining order). Every triangle consists of the hub and a 1-before-0 inversion. The inversion between the first and last sites forces any extra hub to be one of those endpoints. For n≥4 the only words with an extra hub are 10…0 and 11…10; they mark the two hubs of the same tournament, the cyclic join of two singletons and a transitive block of size n−2. This board is rigid, as are all uniquely hubbed boards (the unique hub and transitive remainder are fixed). Thus the hub contribution to both L_n/n! and U_n is 2^(n−3)−1 for n≥4.

## 2. Nonhub boards always have a five-site nonhub seed

Here a nonhub means the triangle family is nonempty, pairwise intersecting, and has empty total intersection. Take a vertex-minimal induced nonhub board. Choosing a triangle and a triangle avoiding each of its three vertices gives a union of at most nine vertices with empty total intersection; pairwise intersection is inherited. Hence the minimal board has at most nine vertices. Each deletion from it leaves either no triangle or a family with common vertex. Delete one further vertex and obtain a transitive tournament. So every such minimal candidate on n≥6 admits a chart with two marked vertices and a transitive ordered complement.

Enumerate exactly 2^(2(n−2)+1) charts, the two marked contact masks and their mutual arc. Reject non-intersecting triangle families or those with a common vertex. Check whether any five-subset is a nonhub. Results:
```json
[
  {
    "n": 6,
    "cnt": 56,
    "missing": 0
  },
  {
    "n": 7,
    "cnt": 120,
    "missing": 0
  },
  {
    "n": 8,
    "cnt": 216,
    "missing": 0
  },
  {
    "n": 9,
    "cnt": 350,
    "missing": 0
  }
]
```
All surviving charts contain a five-site nonhub, so a minimal board cannot have size 6–9. Orders 3 and 4 have no nonempty triangle family with empty intersection by direct enumeration. This establishes the small-core implication independently of packing-covering theory; the connection to [Cai–Deng–Zang](https://epubs.siam.org/doi/10.1137/S0097539798338163) is noted, but no outside theorem is needed for the finite lemma.

## 3. Complete extension table and its reduction to transitive modules

On five sites, encode the upper-triangular arcs in lexicographic pair order as an integer with the first pair bit 0 and edge i→j (i<j) bit 1. Enumerate all 1024 tournaments, quotient by all 120 permutations. The three nonhub pairwise-intersecting types have minimum codes 40, 41, 76, and automorphism orders 3, 1, 5. For a new vertex use bit i=1 if its arc points to old vertex i. Reject every extension with disjoint triangles. For two new vertices order their connecting arc from first to second. The full independent table (triangle masks, locally permissible masks and permissible distinct ordered comparable proper masks):
```json
[
  {
    "c": 40,
    "aut": 3,
    "tris": [
      19,
      21,
      25,
      14
    ],
    "m": [
      0,
      14,
      16,
      17,
      30,
      31
    ],
    "pairs": [
      [
        17,
        16
      ],
      [
        30,
        14
      ]
    ]
  },
  {
    "c": 41,
    "aut": 1,
    "tris": [
      11,
      21,
      25,
      14
    ],
    "m": [
      0,
      8,
      10,
      14,
      30,
      31
    ],
    "pairs": [
      [
        10,
        8
      ],
      [
        14,
        8
      ],
      [
        14,
        10
      ],
      [
        30,
        8
      ],
      [
        30,
        10
      ],
      [
        30,
        14
      ]
    ]
  },
  {
    "c": 76,
    "aut": 5,
    "tris": [
      11,
      13,
      21,
      22,
      26
    ],
    "m": [
      0,
      31
    ],
    "pairs": []
  }
]
```

Why sufficient at arbitrary order: the complement of the five-site seed is transitive (otherwise its triangle is disjoint from any core triangle). Any triangle with two exterior vertices would be disjoint from a core triangle avoiding its third vertex, by the seed having no hub. Thus no such triangle occurs. This is equivalent to exterior masks being nonincreasing by inclusion along their transitive order: for an earlier vertex x→y, a coordinate in mask(y) but not in mask(x) gives x→y→core→x. Mask 31 at the beginning gives a source; mask 0 at the end a sink. Thus strong extensions contain neither. Every triangle has at most one new vertex, so rejection of disjoint triangles is completely checked by the one- and two-new-vertex table. Repetition of each allowable proper mask passes, as can also be checked with two identical masks (identical masks generate no triangle with both new vertices, and any disjoint pair would require disjoint core pairs in triangles using that mask).

For code 40, the two chains {17,16} and {30,14} duplicate vertices 0 and 4 respectively, differing only in their relation to that same core vertex. The table excludes using both chains. Hence the board is precisely a transitive expansion at one of vertices 0 or 4. The order-3 automorphism permutes vertices 1,2,3 and fixes 0 and 4. For code 41 the full chain 30⊃14⊃10⊃8 duplicates core vertices 4 and 1 respectively; these two transitive blocks may both expand. Code 76 has no strong extension. These transitive expansions of the strong five-cores remain strong and preserve the nonhub triangle condition: any triangle projects to a core triangle, and a potential disjoint pair can be tested on at most the two duplicated vertices, exactly as above.

The modules used to recover the quotient are intrinsic. Intersecting transitive modules have transitive module union: it is a module, and any directed triangle in the union contains at least two vertices in one module and is impossible, including when its third vertex lies outside that module. Thus maximal transitive modules are disjoint and partition the vertices. None of the three five-cores has a nontrivial transitive module, because such a module would have adjacent twin vertices in its transitive order, and direct bit comparison gives no twin pair. Consequently the quotient of an expansion recovers the five-core and the sizes of all blocks; no cross-core or alternative-size identification is possible. The core automorphisms preserving block sizes lift uniquely, since the blocks are transitive.

For n≥6, code 40 supplies exactly two classes each with automorphism order 3. Code 41 supplies n−4 rigid classes, splitting n−5 additional vertices between its two expandable sites. No class comes from 76. Thus the nonhub contributions are n−4+2/3 = n−10/3 to L_n/n!, and n−2 to U_n. Add the hub count to prove both formulas. At small n the strong counts divided by n! are 1,0,1/3,1,68/15 and the strong unlabeled counts are 1,0,1,1,6 (n=1,...,5).

## 4. Exact all-tournament series and asymptotic growth

The strong labeled exponential generating function C_L and strong unlabeled ordinary generating function C_U are
`
C_L(z)= z+z³/3+2z⁴/(1−2z)−z⁴/(1−z)
       +(23/15)z⁵+(8/3)z⁶/(1−z)+z⁷/(1−z)²,
C_U(z)= z+z³+2z⁴/(1−2z)−z⁴/(1−z)
       +3z⁵+4z⁶/(1−z)+z⁷/(1−z)².
`
Every tournament factors uniquely into its ordered SCCs, and the matroid criterion applies independently to each. The full counting functions are exactly 1/(1−C_L(z)) and 1/(1−C_U(z)). Both have unique smallest-modulus poles at their positive solutions C(ρ)=1, ρ<1/2, and these poles are simple. For the respective full counts, normalized by n! in the labeled case only, the asymptotic is ρ⁻ⁿ/(ρ C'(ρ)) with exponentially smaller error. Numerical values from scalar bisection:
`
labeled   ρ≈0.4339822090114861,  ρ⁻¹≈2.3042419233677234, prefactor≈0.1585637749;
unlabeled ρ≈0.4273896900772194,  ρ⁻¹≈2.3397850327632455, prefactor≈0.1819373837.
`
Exact expressions are supplied by the rational functions, not by the rounded decimals.

## 5. Compact reproducibility recipe
```javascript
function tris(A) {
 let t=[];
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++){
  let u=A[i]>>j&1,v=A[j]>>k&1,w=A[i]>>k&1;
  if(u===v&&u!==w)t.push((1<<i)|(1<<j)|(1<<k));
 }
 return t;
}
const packone=t=>!t.some((a,i)=>t.slice(i+1).some(b=>!(a&b)));
const nonhub=(t,mask)=>{let a=t.filter(x=>(x&mask)===x);return a.length&&a.reduce((x,y)=>x&y,mask)===0;};
```
For the minimal-core check start with the transitive order on n−2 labels, iterate the 2(n−2) comparison bits from those labels to the two remaining sites and their single mutual bit. Evaluate packone and nonhub on all n sites, then nonhub on each five-subset. For the seed table use the same predicates for each upper-triangular 5-bit code bank, canonicalizing across every 5-permutation; then append each possible 5-bit exterior mask and comparable pair and test packone. Independently reproduced all displayed counts, masks, automorphism orders and absence of twins.

This closes an exact enumeration problem from the research program. It does not assert that every odd height other than 7 and 21 is realized or solve a different open conjecture.
