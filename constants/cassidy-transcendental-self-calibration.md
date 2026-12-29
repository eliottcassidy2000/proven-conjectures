# The Cassidy self-calibrated transcendental constant

**Proved and independently audited.** For positive rational K there is a unique C_K∈(0,1) with K C_K=2π(1−C_K)/arccos(1−C_K). It is transcendental unless K=6, when C_6=1/2. Define Cassidy's constant C=C_26149≈0.00306087122782378. Its self-calibrated full-turn scale is exactly 26149 C≈80.03872173636. This new clock closely approximates, but is not identified with, the transcript's old ε≈0.00306086045 and old tournament angle≈80.03886359.

[Full proof](https://github.com/eliottcassidy2000/each-problem/commit/edaa3e607082add2a053631c32fea046a599bad8). [Independent audit and algebraic-parameter exception law](https://github.com/eliottcassidy2000/each-problem/commit/f5543c585348a81b3e6782487b91eb9568727a52). The audit also establishes that for positive algebraic K the constant is algebraic iff the principal normalized angle is a rational turn, and K,C then generate the same real cyclotomic field.

Proof: the angle expression decreases strictly from infinity to zero, so the increasing line K C has one intersection. If C is algebraic, β=2(1−C)/(KC) is algebraic and exp(iπβ) satisfies z²−2(1−C)z+1=0. By Gelfond–Schneider, β must be rational. For rational K this forces C rational; the root-of-unity identity then makes 2(1−C) an integer, hence C=1/2 and K=6. Conversely the latter is an exact solution. All expressions use the principal branch. As K→∞, writing a=(√2π/K)^(2/3), C_K=a−13a²/18+O(a³).

This establishes an exact transcendental epsilon-scale constant in the user's requested angular construction. It does not establish the old invariant's transcendence or Hardy's circle discrepancy conjecture. Those require independent arithmetic inputs.
