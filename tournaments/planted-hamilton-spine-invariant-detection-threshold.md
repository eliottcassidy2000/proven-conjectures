# Sharp statistical detection threshold for a random planted Hamilton spine

Deduction prompted by [archived S5 fixed-spine count](https://github.com/eliottcassidy2000/math/commit/47febced9c3dca6a6b98df7b1b24a5ee02d30e0e). [Proof, exact finite formula, independent audit](https://github.com/eliottcassidy2000/each-problem/commit/071e51650324fe8152cbad5b51c30038561702e4).

Let P be uniform labeled tournaments, H the Hamilton path count and μ=E_P H=n!/2^(n−1). Let Q plant a uniformly random Hamilton order, then choose all free arcs independently. Joint tournament-order counting gives likelihood ratio X=dQ/dP=H/μ, and for any relabel-invariant statistic the fixed identity-spine chart law equals its Q law. This is exact size bias, including E_spine[H^r]=E_P[H^(r+1)]/μ.

Using the previously reviewed [Hamilton CLT and variance expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), sqrt(n/2)(X−1) converges to standard Gaussian with matching second moment. Hence for H or isomorphism-class observations
    TV(P,Q) ~ 1/sqrt(πn), χ²(Q||P)=Var X, KL(Q||P)~1/n.
For sorted-score observation, likelihood Y=E[X|scores] has E(X−Y)^2=O(n^-2) because the leading Walsh component is score-measurable. Thus it has the identical leading divergences and CLT.

For r_n independent observations with r_n/n→c∈(0,∞), under P the log likelihood converges to N(−c,2c). Indeed with Z the likelihood ratio minus one, nZ² is uniformly integrable and has limiting expectation2. Lindeberg gives the Gaussian limit of sum Z_i; bounded truncation gives sum Z_i²→2c and the uniform tail gives max |Z_i|→0. Expand log(1+Z_i) with this remainder. Therefore
    TV(P^{r_n},Q^{r_n}) → 2 Φ(sqrt(c/2))−1.
If r_n=o(n), the product χ² tends to zero. If r_n/n→∞, projection to floor(Cn) samples then C→∞ makes TV tend to1. These statements hold equally for H, isomorphism class, or sorted scores, but not all arbitrary coarse invariant statistics.

A fixed labeled spine without random relabeling is a different law, TV=1−2^(−(n−1)) from uniform. Exact H reconstruction, reverse KL and pointwise extremals are not implied.
