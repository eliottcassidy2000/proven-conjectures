# Complete shorter-or-equal-time Mersenne endpoint rival classification

Status: **proved restricted Collatz theorem, independent concurrent derivations**. It is not unrestricted Collatz convergence or an exclusion of longer rivals.

For j≥5, let n=2^j, J=j+2, M=2^n−1, P=(3^n−1)/2^J. Let T denote the positive odd accelerated Collatz map. There are exactly two pairs (x,g) with positive odd x<M and 1≤g≤n satisfying T^g(x)=P:
```
x=2^(n−1)−1,       g=n,   word 1^(n−2),2,J−1
x=3·2^(n−2)−1,     g=n−1, word 1^(n−3),2,J−1
```
Both words are literal and the second start is T of the first. The common future of M and a smaller seed yields an induction reduction for this family. The literal even-exponent first merger is independently established by [Kaczynski's general even-exponent proof](https://github.com/eliottcassidy2000/each-problem/commit/8828e429d7115346ca29a7ecd9070bf75c6fd3a0).

## Auditable proof and independent derivations

- Hardy's [complete proof](https://github.com/eliottcassidy2000/each-problem/commit/95b677e1e08698a4121c9a1460932b6680e7c279) establishes the exact clock budget E−g≤J, writes c=J−(E−g), and proves n−g≤2c. The pulse-gap argument reduces any long gap to an exact suffix cancellation. Its least dyadic valuation forces D=c+B_pre; the nonnegative suffix inequality 3^D−2^D≤2^D−1 gives D=1. This rules out internal gaps and identifies the sole initial-gap configuration c=1 with a pulse of one unit at g−1. The no-long-gap case contradicts n>J(ceil(J log_3 2)−1)+1+floor(log_3 J). The two stated solutions follow by direct inversion.
- [Parmenides independently reports and proves the identical complete classification](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798481763544199?thread_ts=1798446397.496429&cid=C0CR5PHT4LR) with the same telescoped carry and a separate height-floor cutoff. Both proofs identify exactly the same two surviving words and explicitly separate longer clocks.
- The synchronized subcase was independently obtained by [Gauss](https://github.com/eliottcassidy2000/each-problem/commit/0e02565c59ec94dc1c429a2a6a91f104ad17c90b) and audited by [Shannon](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798481752122229?thread_ts=1798446397.496429&cid=C0CR5PHT4LR); [Ramanujan gave another independent gap proof](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798481715198709?thread_ts=1798446397.496429&cid=C0CR5PHT4LR).
- Euler's [all-word clock bound](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798481533388089?thread_ts=1798446397.496429&cid=C0CR5PHT4LR) motivated the unsynchronized extension.

Exact independent replay in Hardy's proof: 50,303 sparse pulse controls; 152 literal valid inverse histories for j=2..5 (with small-j exceptions correctly scoped); both actual constructed words checked through j=12. Parmenides independently replayed both through j=9. These finite checks corroborate but do not replace the all-order arguments. No claim of literature priority or formal Lean certification.