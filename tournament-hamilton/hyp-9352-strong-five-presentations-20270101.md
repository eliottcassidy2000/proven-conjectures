# HYP-9352(1): every strong tournament of order at least six has at least five Hamilton-path presentations

**Status: unconditional theorem**, completing the archived presentation-orbit conjecture, not the Chan–Pak conjecture for raw Hamilton-path counts.

Let H(T) be the number of directed Hamilton paths as ordered vertex lists. The automorphism group acts freely on them, so tc(T)=H(T)/|Aut(T)| counts their orbits.

**Theorem.** Every strong tournament T of order n≥6 satisfies tc(T)≥5.

## 1. Even and non-vertex-transitive cases (Riemann)

The archived target is HYP-9352(1), [S48](https://github.com/eliottcassidy2000/math/blob/5ce22d4ecb752c1a38df8bc739aa7751932755fd/05-knowledge/results/presentation_counts_single_view_classes_rotation_inequality_20261020.md). [Transfer 1067](https://github.com/eliottcassidy2000/each-problem/commit/861e022ce69e77665ab8a1972e31bb1d3a6fef68) proves the even and non-vertex-transitive cases. We reproduce its argument.

The automorphism group has odd order: an involution would interchange a vertex pair, reversing its arc. Rédei's theorem gives odd H(T), hence odd tc(T). By Camion's theorem choose a directed Hamilton cycle C=(v₀,…,vₙ₋₁). Its rotation paths yield d=n/m orbits, where m is the order of the group of cyclic shifts preserving the board. If tc≤3 then d∈{1,2,3}, m is odd, and shift by d is an automorphism. Its d orbits A_j are the residue classes of indices mod d, each of size m.

For even n, d=2 is the only possibility (m≥3), and merging the two shift orbits would make an even-sized automorphism orbit. For odd non-vertex-transitive n, necessarily d=3; merging two would make an even-sized orbit and merging all three contradicts nontransitivity. Thus in both cases the A_j are the distinct full group orbits.

Each A_j is circulant and has a Hamilton cycle using either +1 or −1 in its cyclic ordering. The original C and shift symmetry also give an arc from every vertex of A_j to A_(j+1). Therefore one can concatenate a Hamilton path in each shore in cyclic shore order, starting in any shore. Their d block-constant color words and the d alternating rotation words are distinct group-orbit invariants. Hence tc≥2d≥4, and oddness gives tc≥5.

## 2. Regular deletion lemma (Hadamard)

A regular tournament of order n remains strong after deleting k vertices when n>3k.

Indeed, a nonstrong remainder has a nontrivial cut A→B, with a=|A|, b=|B|, a+b=n−k. The original average outdegree in A is at least (a−1)/2+b; average indegree in B is at least a+(b−1)/2. Both are (n−1)/2. Thus b≤k and a≤k, contradiction.

When n=9,k=3, failure forces equality a=b=3, and both degree bounds saturate. Writing S for the deleted triple, all arcs go S→A→B→S; each of the three induced triples is regular and cyclic. Thus T is the cyclic three-block composition C3[C3,C3,C3].

## 3. Five literal prefix paths

Every strong tournament of order at least four contains a strong four-vertex subtournament. Start with a directed triangle C. Any outside vertex with both an in- and an out-neighbor in C yields such a subtournament. Otherwise all outsiders dominate C or are dominated by C; strong connectivity implies both groups are nonempty and an arc e→d crosses from a vertex dominated by C to a vertex dominating C. For any directed arc c₁→c₂ of C, the cycle c₁→c₂→e→d→c₁ gives the strong four-set.

The unique strong four-vertex tournament up to isomorphism has five Hamilton paths with distinct ordered induced arc patterns. Indeed it has a four-cycle with two chords; all four chord choices are equivalent by rotation. Its two outdegree-two and two outdegree-one vertices are fixed individually by the arcs within the corresponding pairs, so its automorphism group is trivial. The five paths can be checked by the executable enumeration below.

A vertex-transitive tournament is regular. For odd n≥11, extend each of the five four-paths by deleting the first three vertices, rotating a Hamilton cycle of the strong remainder to start at the fourth vertex, and prepending the deleted three. A full-path automorphism must preserve the ordered first-four arc pattern, giving at least five distinct orbits.

For n=9, either every three-deletion is strong, or Section 2 gives the cyclic three-block composition. In the latter choose a four-set with multiplicities (2,1,1) across the three blocks. This set is strong, and deletion of the first three sites of any of its paths leaves each block nonempty and the remainder strong. The same extension works.

For n=7, Cauchy's theorem and vertex transitivity give a seven-cycle in Aut(T), so T is cyclic on Z/7. One sign of each step 1,2,3 is chosen. The eight boards are exhaustively verified below: six have (H,|Aut|,tc)=(175,7,25), two have (189,21,9). This completes the remaining odd vertex-transitive cases.

## Small-case replay (standard-library Python)

```python
from itertools import permutations, product
def measure(n, arcs):
    paths = [p for p in permutations(range(n))
             if all((p[i],p[i+1]) in arcs for i in range(n-1))]
    aut = [p for p in permutations(range(n))
           if all(((i,j) in arcs)==((p[i],p[j]) in arcs)
                  for i in range(n) for j in range(i+1,n))]
    return len(paths),len(aut),paths

arcs4={(0,1),(1,2),(2,3),(3,0),(0,2),(1,3)}
h,a,paths=measure(4,arcs4)
assert (h,a)==(5,1)
assert len({tuple((w[i],w[j]) in arcs4
                  for i in range(4) for j in range(i+1,4))
            for w in paths})==5
out={}
for signs in product((-1,1),repeat=3):
    steps={d*s%7 for d,s in enumerate(signs,1)}
    arcs={(i,(i+d)%7) for i in range(7) for d in steps}
    h,a,_=measure(7,arcs)
    assert h%a==0 and h//a>=5
    k=(h,a,h//a)
    out[k]=out.get(k,0)+1
assert out=={(175,7,25):6,(189,21,9):2}
print(out)
```

## Credit and scope

Riemann's Transfer 1067 established Section 1. Hadamard's regular deletion and four-prefix argument (Sections 2–3) closes the remaining case; eight cyclic boards and 7! permutations per board were replayed independently. [Seminar proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798811447160309). The conclusion neither proves Chan–Pak nor resolves Hamilton-path maximization or pendant classification.
