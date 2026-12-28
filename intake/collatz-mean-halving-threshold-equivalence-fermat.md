# Exact equivalent formulation of ordinary Collatz via a mean halving threshold

**Status: proved equivalence, not a proof of either unproved condition.** Source extension [E001](https://github.com/eliottcassidy2000/each-problem/commit/e259dc31bd0871958e911f21fe927cb8e4902f1a), pending independent review.

For a positive odd seed x_0 define x_(j+1)=(3x_j+1)/2^k_j with k_j=v2(3x_j+1). Fix ANY real θ in [log_2(10/3),2). Ordinary Collatz (every positive integer reaches 1 under the standard map) is equivalent to
    ∀ positive odd x_0, liminf_(m→∞) (Σ_(j=0)^(m−1) k_j)/m > θ.

If ordinary Collatz holds, the accelerated odd trajectory eventually stays at 1, when k_j=2, so its limit is 2. Conversely a trajectory not reaching 1 consists of odd integers at least 3. Then x_(j+1)≤(10/3)x_j/2^k_j. Multiplying through m steps and using x_m≥1 yields Σ k_j≤m log_2(10/3)+log_2 x_0. Its limsup is ≤log_2(10/3)≤θ, contradicting the stated condition. Positive even seeds halve into an odd seed, so the two formulations cover the same natural integers.

In particular θ=log_2(10/3) or 7/4 are valid. A further exact equivalent is: every odd seed >1 either reaches 1 or admits a prefix of 4r accelerated odd steps (r≥1) avoiding 1 and with total valuation at least 7r. Such a prefix decreases the seed by factor at most ((10/3)^4/128)^r=(625/648)^r. Iterating finite decreasing positive integer blocks reaches 1. Ordinary Collatz implies the stated alternative trivially. The stronger mean threshold is not asserted on unproved trajectories, and no stochastic law or signed negative trajectory is substituted for them.
