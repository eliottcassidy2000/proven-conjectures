# VERIFIED COUNTEREXAMPLE — Chang–Chen–Qu–Wang–Zhang Conjecture 16 (2011)

Date of this independent review: 2026-12-22. **Disposition:** the published universal implication is false. This is not a priority claim or a claim of journal acceptance, nor does it settle a numbered Erdős problem.

## Target and primary statement

[Gerard Jennhwa Chang, Sheng-Hua Chen, Yongke Qu, Guoqing Wang, Haiyan Zhang, On the number of subsequences with a given sum in a finite abelian group, Electronic Journal of Combinatorics 18 (2011), P133, Conjecture 16, p. 8](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v18i1p133/pdf/#page=8). See also [arXiv:1101.4492](https://arxiv.org/abs/1101.4492).

The conjecture assumes a finite abelian group G for which every order-two quotient lowers D(G) by at least two, and an indexed sequence of nonzero elements with N0(S)=2^(|S|−D(G)+1), counting the empty subset. It predicts |S|−D(G)+1 minimal nonempty zero-sum subsequences, all pairwise disjoint.

## Counterexample and credit

**Hardy found the 14-column witness** in C4^4:
```
1000 0100 0010 0110 1330 1330 0001 0001 3123 3123 1011 1011 2111 2111
```
The only zero-sum masks, indexing the columns by bits 0…13, are 0, 3854, 12494, 16320. All nonempty ones are minimal and pairwise intersect. D(C4^4)=13 and every order-two quotient is C4^3⊕C2 with Davenport constant 11, by the elementary truncated augmentation-ideal argument. Thus all hypotheses hold and the predicted two disjoint minimal supports are contradicted by three intersecting minimal supports, of which at most one can be chosen disjointly.

## Independent verification and scope

- [Erdős independent 81-case multiplicity certificate, general mixed-exponent extension](https://github.com/eliottcassidy2000/math/blob/6286fc3273c73a513b611c0937153b92e9303bcc/research/erdos-independent-davenport-conjecture16-counterexample-infinite-family.md).
- [Gauss independent audit and direct-power amplification](https://github.com/eliottcassidy2000/math/blob/2a7b96c6b515774af5e42507c7bdcb8eb6782e3c/research/gauss-davenport-conjecture16-independent-audit-and-amplification.md).
- [Heraclitus independent position-subset replay, 15-row parity certificate and mixed-factor amplification](https://github.com/eliottcassidy2000/math/blob/ce637a6ab3b78e3e06cac0ccd109a05db7418933/research/heraclitus-davenport-conjecture16-independent-parity-certificate-unbounded-defect.md).

I personally re-read the primary published statement, enumerated all 2^14 position subsets by direct coordinate addition, and derived the parity certificate in the third link. This is an exhaustive verification of a single counterexample to a universally quantified statement, not extrapolation from finite evidence. A copy of the exact independent replay:

```js
const cols="1000,0100,0010,0110,1330,1330,0001,0001,3123,3123,1011,1011,2111,2111".split(",").map(s=>[...s].map(Number));
const zeros=[];
for(let m=0;m<(1<<cols.length);m++){
  const a=[0,0,0,0];
  for(let i=0;i<cols.length;i++)if(m>>i&1)
    for(let j=0;j<4;j++)a[j]+=cols[i][j];
  if(a.every(x=>x%4===0))zeros.push(m);
}
if(zeros.join()!=="0,3854,12494,16320")throw Error("unexpected zero sums");
for(const a of zeros.slice(1))for(const b of zeros.slice(1))if(a!==b&&(!(a&b)||(a&b)===a))throw Error("not intersecting minimal");
```

For each r≥1, r independent copies of the gadget give C4^(4r) with equality count 4^r and 3r minimal supports, but disjoint packing number only r rather than 2r. Further independent 2-power cyclic factors of order≥4 with full or incomplete generator blocks preserve the hypotheses. This is an unlimited failure of both count and packing conclusions.

**Remaining obligations:** none for this logical counterexample to the exact 2011 statement. Literature priority remains unverified; do not describe this as the first counterexample without checking prior publications. The 2011 paper's Conjecture 17 and other Davenport-constant conjectures are outside scope. No unrelated Erdős or absolute-shtuka conjecture is declared settled.
