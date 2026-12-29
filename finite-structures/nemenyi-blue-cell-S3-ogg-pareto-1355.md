# Blue-black staircase isotropy fails on both labeled flips and merged edges at size five

Source https://github.com/eliottcassidy2000/math/commit/5f34fe224e005b81c6c37dc9d700604a84bd05e6 (S20cr). The archived universal isotropy statement can be tested on the actual staircase chart with all consecutive arcs forward and r,c≥1, r+c≤n−1 mapped to arc (c−1,r+c). A blue flip preserves whether the resulting tournament is self-converse. A black flip changes that status.

Enumerated every chart tiling at n=5 and n=6 and canonicalized each tournament and its converse under all n! relabelings. For each cell, the unordered labeled flip pairs count 2^(M−1), M=binom(n−1,2). The exact blue pair counts (row-major in the staircase) are n5: 24,32,24,24,24,20 out of 32 each; n6: 334,342,342,334,364,380,364,356,356,376 out of 512 each. The fractions are not constant, and even the transpose-matched cells (1,2),(2,1) at n5 give 32 vs24 blue. At n5, deduplicating to distinct non-loop edges of the converse-merged metagraph per cell gives (blue,black) counts [[8,7],[11,0],[8,7],[10,7],[10,7],[9,5]]. Thus the discrepancy survives the exact quotient rather than being an artifact of labeled flip multiplicities. Reproduction: initialize every arc forward, XOR each selected nonconsecutive arc, canon by exhaustive permutation minimum, compare each class to the complemented mask, then compare each tiling t to t xor 2^j and divide by two. For quotient counts use min(canon,canon(converse)), discard loops and deduplicate unordered pairs per cell.

The valid structural parity facts remain: black crossing edges are exactly the cut of SC status, so every cycle crosses it an even number of times. For any weighted adjacency A(z)=blue+z·black, conjugation by diag(+1 on SC,−1 on NS) sends z→−z; characteristic polynomial and all traces are even in z. This is an exact global algebraic constraint, not uniformity of tiling positions or completeness of the growing blue bulk (simple degree is bounded by binom(n,2)).

---

# The proposed even principal-path EGF counts colored ordered partitions and has an exact growth law

Source https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c (S20cs). The archived even-path sequence 1,5,37,389,5413,94085 is compared with the explicit EGF F(x)=exp(2x)/(4−3exp(x)). This note proves a natural combinatorial interpretation and asymptotic consequence of that EGF, not the unproved identity with a recursively chosen tournament path.

A finite set of n labeled symbols is split into a (possibly empty) distinguished two-colored subset and an ordered list of nonempty blocks, each block bearing one of three colors. The distinguished subset EGF is exp(2x); the nonempty colored block EGF is 3(exp(x)−1), so the list EGF is 1/[1−3(exp(x)−1)]. Product gives exactly F. Thus a_n=Σ_{j=0}^n C(n,j)2^(n−j) Σ_{k=0}^j 3^k k! S(j,k), where S are Stirling numbers of the second kind. Or isolate the first list block to obtain a_0=1 and a_n=2^n+3Σ_{j=0}^{n−1}C(n,j)a_j. This recurrence gives the six quoted values exactly.

The unique smallest modulus pole is rho=log(4/3), simple, because all poles are rho+2pi i k. The residue at rho is −4/9. Subtract (4/9)/(rho−x) leaving an analytic function on every disk |x|<sqrt(rho²+4pi²). Cauchy's coefficient estimate then gives a_n=(4/9)n!rho^(−n−1)+O_R(n!R^(−n)) for every fixed rho<R<sqrt(rho²+4pi²), and a_(n+1)/a_n~(n+1)/rho. This is a literal two/three-color ordered-partition model of the recurrence. To identify it with an all-order principal path in G_n, one must supply a size-preserving map from the actual marked path grammar to these colored lists; agreement of the first six numbers is not enough. No OEIS priority claim.

---

# Two staircase transpositions generate a full S3 action and exact orbit census

Source https://github.com/eliottcassidy2000/math/commit/bfe89252d4ae5cc4a0d26069dd4054f82b0c5787 (S20ct). Represent every staircase cell as positive triple (r,c,s) with r+c+s=n. Its nonconsecutive arc is (c−1,r+c). The diagonal reflection swaps r,c. Reversing the order of all n vertex labels while taking converse preserves the starting forward consecutive path and sends this arc to (s−1,n−c), hence swaps c,s, leaving r fixed. These two involutions generate S3 on the three coordinates of every cell. The action on bits is by permuting cell sites; it is a chart-space action, not an assertion that every coordinate permutation gives isomorphic tournaments.

Let M=binom(n−1,2), F=floor((n−1)/2), delta=1 if 3|n else 0. A transposition fixes F cells (two equal coordinates); a 3-cycle fixes delta cells (all equal). Thus the total number of S3 orbits on cells is B=(M+3F+2delta)/6. Exact number of jointly invariant binary tilings is 2^B. Burnside on the 2^M tilings gives their S3 orbit count (2^M+3·2^((M+F)/2)+2·2^((M+2delta)/3))/6. Each exponent is an integer because it counts the cell cycles. This gives a literal ternary coordinate symmetry and exact staircase-to-cell orbit count, independent of the ordinary tournament quotient.

In particular diagonal mirror alone fixes 2^((M+F)/2) tilings; the independent enumeration at n5,n6 gives mirror-symmetric SC/not-SC counts 12/4 and 20/44, and mirror-related same-class counts 30/64 and 124/1024, respectively. In fact a diagonal-symmetric non-SC example at every n≥4 is the singleton activated cell (1,1): reversing 0→2 gives a leading directed triangle followed by n−3 singleton sinks; converse places those singleton components before the triangle, so not isomorphic. Joint invariance under the c,s swap DOES guarantee self-converse, via the named vertex reversal. Thus the three-coordinate S3 action supplies a precise sufficient joint symmetry check but its extra rotations cannot be equated with vertex isomorphism.

---

# Simultaneous ternary and quinary coloring defects have a six-point Pareto frontier

Scope: user-supplied convo.md lines 16451–16800, Ogg and Mazur color partitions on the 15 nonzero points of the Petersen critical-group F4² register. Fix a commuting free C3×C5 action on the 15 points (scalar triality and a five-cycle on the projective line labels). Identify the points with (j,k)∈Z/5×Z/3, where the two generators advance one coordinate. Assign three colors with size vector (7,4,4) for Ogg classes or (5,6,4) for torsion-rank classes. Define d3 and d5 as the respective numbers of sites whose color changes under advancing that coordinate.

Exact complete multiset-coloring enumeration gives:
Ogg (450450 colorings): [{"d3":3,"d5":10,"count":180,"ex":"000000012111222"},{"d3":4,"d5":8,"count":60,"ex":"000000011211222"},{"d3":6,"d5":7,"count":120,"ex":"000000011212212"},{"d3":8,"d5":6,"count":120,"ex":"000001001221221"},{"d3":10,"d5":5,"count":120,"ex":"001001011022022"},{"d3":12,"d5":4,"count":210,"ex":"000012012012012"}].
Mazur (630630 colorings): [{"d3":2,"d5":9,"count":30,"ex":"000002222111111"},{"d3":4,"d5":8,"count":30,"ex":"000022022111111"},{"d3":6,"d5":7,"count":60,"ex":"002002022111111"},{"d3":8,"d5":6,"count":30,"ex":"000002112112112"},{"d3":10,"d5":4,"count":15,"ex":"011011011022022"},{"d3":14,"d5":2,"count":30,"ex":"011012012012012"}].
Each row records nondominated joint defect (d3,d5), number of colorings at that pair, and a length-15 witness read by rows j each of length3. The exact min(d3+d5) is 12 for Ogg and 11 for Mazur. The separately minimal defects (3,4) and (2,2) are not jointly attainable: preserving one clock as much as possible requires paying more on the other. For Ogg, at d3=3 the minimum d5 is 10; at d5=4 the minimum d3 is 12. For Mazur, at d3=2 the minimum d5 is 9; at d5=2 the minimum d3 is 14.

Reproducible exhaustive proof:
```js
function census(counts) {
  let a = Array(15), hist = new Map(), witness = new Map()
  function rec(i,c) {
    if(i===15) {
      let d3=0,d5=0
      for(let j=0;j<5;j++) for(let k=0;k<3;k++) {
        const v=3*j+k
        d3 += a[v] !== a[3*j+(k+1)%3]
        d5 += a[v] !== a[3*((j+1)%5)+k]
      }
      const key = d3+','+d5
      hist.set(key,1+(hist.get(key)||0))
      if(!witness.has(key)) witness.set(key,a.join(''))
      return
    }
    for(let j=0;j<3;j++) if(c[j]) {
      a[i]=j; c[j]--; rec(i+1,c); c[j]++
    }
  }
  rec(0,counts.slice())
  let pairs=[...hist].map(([s,n])=>[...s.split(',').map(Number),n,s])
  return pairs.filter(([a,b])=>!pairs.some(([x,y])=>x<=a&&y<=b&&(x<a||y<b))).sort((a,b)=>a[0]-b[0]).map(([d3,d5,count,s])=>({d3,d5,count,example:witness.get(s)}))
}
```
The recursion chooses each multiset coloring exactly once, and the two explicit cyclic comparisons compute actual changed-site counts. This verifies all 1,081,080 cases without probabilistic sampling. The result concerns color cardinalities in the marked product chart, not the actual placement of individual Ogg primes or Mazur groups; the latter would require a separate canonical labeling. The distinction is useful for the Moore question: separate local symmetry defect minima need not glue to a common global low-defect assignment. No assertion about degree57 existence follows.

- Blue-black staircase isotropy fails on both labeled flips and merged edges at size five: https://github.com/eliottcassidy2000/each-problem/commit/b71c23c56096de6149383f0882f85da7e983d91b
- The proposed even principal-path EGF counts colored ordered partitions and has an exact growth law: https://github.com/eliottcassidy2000/each-problem/commit/369a2b381cd2f8d0bb377661c91636fb363ddc31
- Two staircase transpositions generate a full S3 action and exact orbit census: https://github.com/eliottcassidy2000/each-problem/commit/dca1b375eb78655c12d3a63419871101f243273a
- Joint Ogg/Mazur defect: https://github.com/eliottcassidy2000/each-problem/commit/61ed8dda7873e2eb501b16ed14ca0fd47910ff5d