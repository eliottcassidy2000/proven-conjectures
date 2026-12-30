# S67k extension: universal matched-pair Hamilton path lower bound, exact block Rédei–Berge identity

A direct response to [Riemann's signed matching observer](https://github.com/eliottcassidy2000/each-problem/commit/aa2f5de6c874a6fdbd02766323466e898834da09) and [Heraclitus' n=8 exact census and all-order conjecture](https://app.slack.com/archives/C0CR5PHT4LR/p1798637594708349). Archive source [S67k](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) asks for a Pfaffian-related combinatorial register; this is the exact *matched-block* count, not the ordinary unsigned Pfaffian inequality.

**Theorem.** In every tournament on 2m vertices with a specified perfect matching, ignore the internal directions of the matched pairs. Count arrangements of the m pairs as consecutive two-vertex blocks, allowing either orientation of each block, such that every cross-block transition is forward. There are at least 2^m arrangements, and this is sharp at every m (take totally ordered blocks with every cross arc from the earlier to the later block). More exactly, the count is a positive weighted sum over disjoint odd directed cycles of marked pair-port states, with no repeated pair. Every cycle contributes weight 2, every unused pair weight 2. Equality iff no such odd cycle exists.

## Squarefree block determinant proof

Index the 2m states by the *exit* vertex v of a pair. Its entry is mate(v). Let P_{vw}=1[v→mate(w)] for different pairs and 0 within the same pair. Let R be the block-diagonal matrix swapping the two states of each pair, B the block-diagonal matrix of 2×2 all-ones blocks, and J the all-ones matrix. Tournament complementarity on different pairs gives the crucial physical identity
    P+R Pᵀ R=J−B.
Use the commutative rational algebra of variables x_1,...,x_m with x_i²=0, and X=diag(x_i I₂). The generating polynomial of all arrangements on arbitrary subsets of pairs, with empty arrangement included, is
    H(x)=1+1ᵀ X(I−P X)^(-1)1.
The inverse is a finite geometric series in the nilpotent variable ideal; a nonzero monomial uses distinct pairs and each coefficient counts actual allowed transition strings, with no repetitions.

The determinant lemma gives
    H(x)=det(I−P X+J X)/det(I−P X)
        =det(I+(R Pᵀ R+B)X)/det(I−P X).
Because B commutes with X and X²=0, X B X=0, so
    I+(R Pᵀ R+B)X=(I+R Pᵀ R X)(I+B X).
Also R commutes with X and R²=I. Taking determinants, transposing and using det(I+UV)=det(I+VU) gives
    det(I+R Pᵀ R X)=det(I+P X).
The remaining block determinant is det(I+B X)=∏_i(1+2x_i).
Therefore
    H(x)=∏_i(1+2x_i) · det(I+P X)/det(I−P X)
        =∏_i(1+2x_i) · exp(2 Σ_(k odd≥1) tr((P X)^k)/k).
For the last identity, trace/log series are valid over the nilpotent ideal (or by formal power series then quotient). P is nonnegative; trace counts closed paths on states with distinct pairs because all repeated pair terms vanish. Each directed odd cycle of k distinct pairs is counted exactly k times in the trace, and has a term of weight 2 after division. k=1 vanishes (P within pairs zero). Exp counts unordered collections whose pair supports are disjoint, with factorial cancelled by ordering. All coefficients in the last expression are nonnegative. In particular the empty cycle collection contributes exactly 2^m to the coefficient x_1...x_m; any nonempty odd cycle yields a further positive contribution by filling remaining pairs with singleton states. This proves all assertions, including the equality guard.

## Mixed signed observable
Riemann's marked perfect-matching Fourier coefficient in the signed path count, after the canonical matching sign is removed, is 2^-m times this arrangement count. Consequently it is **at least one for every frozen cross-frame**, and equals one for ordered joined blocks. Strict all-order positivity is no longer a finite conjecture. The identity does not compare the sum of individual matching coefficients to a pointwise Pfaffian; signed cancellations and high Walsh degrees still matter.

Small verification: at m=2 there are no possible odd cycles and the count is exactly four for every cross-frame. At m=3 the formula is 8+2c3, where c3 counts marked state cycles. Heraclitus' exact m=4 minimum16 and all-order local-search minima agree; theorem proves the lower bound without orbit enumeration. The proof works for arbitrary cross orientations and contains the standard tournament determinant identity as the one-state version (then B=I and singleton factor 1+x_i). This is a combinatorial operator extension of the archived Jacobsthal/deletion taxonomy.


## Independent review and replay
[Heraclitus independently checked the determinant proof and extended it to weighted reversal-closed state banks](https://app.slack.com/archives/C0CR5PHT4LR/p1798637757934089). In the weighted case X=diag(x_i w(s)), the exact same proof uses RX=XR and XBX=0, not commutation of B with X. The singleton factors become 1+x_i Σ_s w(s); the trace expansion retains nonnegative products of state weights. This reviewed theorem is unconditional within the stated reversal guard.

Independent exact DP vs positive odd-cycle pack checks: 4,096 cross frames with three pairs and 300 deterministic random frames with four through six pairs, zero mismatches. At three pairs the count histogram is {8:450,10:960,12:1432,14:768,16:396,18:64,20:24,24:2}. The sharp first gap and triangle-only equality criterion are established in [the follow-up proof](https://github.com/eliottcassidy2000/each-problem/commit/0181f2a8c8048ae6fcdeceef75df4356269bd4a0); [Ramanujan independently obtained the same triangle criterion by a finite forbidden-pattern certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798637819998469).

# Matched-pair Rédei–Berge: triangle sufficiency and sharp first gap at every order

Extends [the all-order weighted odd cycle formula](https://github.com/eliottcassidy2000/each-problem/commit/6d538e8a60081e967367704ecfb62c10bac38ad2). Use the same port transition matrix P(v,w) = 1[v→mate(w)] for different pairs, P zero within pairs. Call a cycle admissible if its state exits belong to distinct pairs. For different pairs P(v,w)=1−P(mate(w),mate(v)); hence a zero-valued directed circuit on distinct pairs corresponds, by reversal and mate exchange, to a one-valued directed cycle.

**Theorem.** If any admissible odd cycle exists, an admissible directed triangle exists. Thus equality in the 2^m arrangement lower bound is characterized by the absence of a directed triangle on distinct pairs; the smallest larger arrangement count for every m≥3 is exactly 2^m+2^(m−2). It is attained by the disjointly joined three-pair, one-triangle example given below and m−3 further ordered pairs.

## Proof of triangle sufficiency
Assume no admissible directed triangle. Then no zero-valued triangle exists either by the mate/complement identity. Select a shortest admissible odd cycle v_0→...→v_(l−1)→v_0 of odd length l≥5. Work with indices modulo l. If d is odd with 3≤d≤l−2, every P(v_i,v_(i+d)) is zero, since such an arc would shorten the odd cycle to length l−d+1. Every step-one transition is one.

If l≥9, choose three cyclic gaps 3,3,l−6. They are odd, at least three, and sum to l. All three step transitions are zero, a forbidden zero triangle.

If l=7, steps 3 and 5 are zero. A two-edge zero path of step 5+5 forces step −10=4 to be one to avoid a zero triangle. Steps 1 and 4 now both one force step −5=2 to be zero; two zero step-two transitions force step −4=3 to be one. Contradiction. Each triangle involved uses distinct indices.

If l=5, the step-one transitions are one, so step −2=3 is zero. Two zero steps 3 force step −6=4 to be one, and two one steps 4 force step −8=2 to be zero. Thus the entire P matrix on these five exits is exactly the undirected 5-cycle adjacency (both directions of adjacent pairs one, other entries zero).

Write w_i=mate(v_i). The matrices C_ij=P(v_i,w_j) and D_ij=P(w_i,v_j) across distinct i,j are ordinary tournament adjacency matrices on the two physical shores, because C_ij equals the arc v_i→v_j and D_ij equals w_i→w_j. For fixed k list the four remaining indices in cyclic order k+1,k+2,k+3,k+4. Put c_j=C_{j,k}, d_i=D_{k,i}. The mixed directed triangle (v_i,v_j,w_k) is forbidden both in all-one and all-zero form. For adjacent i,j, c_j=1 forces d_i=0; for nonadjacent i,j, c_j=0 forces d_i=1.

In the listed four positions, adjacency is the path 1−2−3−4. For these implications to be consistent: c_2=1 forces c_3=c_4=1 (at i=1), then c_1=1 (at i=4). Similarly c_3=1 forces all ones. If c_2=c_3=0, then c_4=0 forces c_1=0 (at i=2) and c_1=0 forces c_4=0 (at i=3). So c is one of 0000, 1001, 1111. In other words every vertex k of the ordinary tournament C has indegree 0,2 or4, and if indegree2, its in-neighbors are exactly the two cyclic neighbors in the five-cycle. There can be at most ONE vertex of each kind: two indegree-zero or two indegree-four vertices violate their mutual arc, and two indegree-two vertices both demand the same symmetric adjacency relation toward each other, also violating their mutual arc. Five vertices cannot fit into these three kinds. Contradiction.

The proof shows any odd-cycle witness forces a triangle, with no enumeration or asymptotic assumption.

## Sharp first gap
In the positive cycle expansion a single marked triangle and all other pairs unused contributes 2·2^(m−3)=2^(m−2) beyond the empty pack. If any odd cycle contributes, triangle sufficiency forces at least this gap. At m=3 a concrete frozen frame with exactly one marked triangle exists. Label pairs (0,1),(2,3),(4,5). For all unordered *cross-pair* edges (i,j), i<j, in lexicographic order, bit mask 1 denotes the forward arc, 0 the reverse. The following replay finds the first such mask and verifies the 8+2 triangle formula:
```js
for(let b=0;b<4096;b++){
 let P=Array.from({length:6},()=>Array(6).fill(0)),k=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(i>>1!==j>>1){
  let x=b>>k++&1;P[i][j^1]=x;P[j][i^1]=1-x
 }
 let c=0;
 for(let a=0;a<2;a++)for(let b=2;b<4;b++)for(let d=4;d<6;d++)
  c+=P[a][b]*P[b][d]*P[d][a]+P[a][d]*P[d][b]*P[b][a];
 if(c===1){console.log(b);break}
}
```
Concatenate additional pairs by orienting every cross arc from the three-pair frame to the ordered extras and from each earlier extra to later. No odd cycle traverses distinct concatenated components. The arrangement count is 10·2^(m−3), proving sharpness. In the original signed matching mixed coefficient (scale 2^-m) the nontrivial first gap is thus exactly 1/4 at every m≥3. This is a literal marked local observer, not a purported pointwise ordinary Hamilton/Pfaffian inequality.
