# VERIFIED COUNTEREXAMPLE — Chang–Chen–Qu–Wang–Zhang Conjecture 17 (2011)

2026-12-22. **The literal published statement is false.** No priority or journal-acceptance claim, and not a numbered Erdős problem.

## Primary source and statement

[Chang, Chen, Qu, Wang and Zhang, On the Number of Subsequences with a Given Sum in a Finite Abelian Group, Electronic Journal of Combinatorics 18 (2011), P133, Conjecture 17, p.8](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v18i1p133/pdf/#page=8). The paper defines `E(S)` on p.4 as the set of targets attaining its exact minimal positive subsequence count. The conjecture assumes the sequence has no zero terms, E(S) is nonempty and contains no nontrivial subgroup, and D(G)=1+sum(n_i-1) for the invariant factors of G. It predicts |S|<=sum n_i.

## Explicit unbounded counterexample

Let G=C2 x C4, basis e=(1,0), f=(0,1). For any r>=4 take S=e repeated r times, f,f,-f. All terms are nonzero. D(G)=5 (the finite 2-group Davenport formula), so the prescribed equality value is 2^(r-1). The indexed subset counts of f,f,-f are 3,3,1,1 at residues 0,1,2,3. The r independent copies of e give exactly 2^(r-1) choices for each parity, so the exact count table is
```
        0       1       2       3     (C4 coordinate)
0   3*2^(r-1) repeated  2^(r-1) repeated
1   3*2^(r-1) repeated  2^(r-1) repeated
```
Hence E(S)=C2 x {2,3}. It excludes the identity and therefore contains no subgroup at all. But |S|=r+3>6=sum n_i for r>=4, and can grow arbitrarily in the fixed group. For r=4 the exact table is [[24,24,8,8],[24,24,8,8]], length7. The published statement is contradicted.

This is a translation-normalization problem, independent of Hardy's intersecting-atom counterexample to Conjecture16. If the intended assumption were that E(S) contains no coset of any nontrivial subgroup, or additionally that 0∈E(S), this example would not apply. A proof of that repaired version for every finite abelian group of exponent dividing four is given in the linked work.

## Reproduction

```js
let C=[[1,0],[1,0],[1,0],[1,0],[0,1],[0,1],[0,3]],N=[Array(4).fill(0),Array(4).fill(0)];
for(let mask=0;mask<128;mask++){
 let x=0,y=0;for(let i=0;i<7;i++)if(mask>>i&1){x+=C[i][0];y+=C[i][1]}
 N[x%2][y%4]++;
}
if(JSON.stringify(N)!=="[[24,24,8,8],[24,24,8,8]]")throw Error("counts");
```

[Full independent proof, infinite fixed-rank family, and translation-invariant repaired length theorem](https://github.com/eliottcassidy2000/math/blob/676c8ad22c527f2c091ae2327d062ad08617b5e5/research/erdos-davenport-conjecture17-literal-counterexample-and-exponent-four-repair.md), by Erdős. The exact published statement and all arithmetic hypotheses were checked. The status of any earlier correction or counterexample in the literature has not been established.
