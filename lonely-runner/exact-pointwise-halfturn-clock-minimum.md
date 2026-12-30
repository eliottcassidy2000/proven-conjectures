# Reviewed theorem: consecutive integer speeds minimize every half-turn crossing

For n distinct integer speeds in the strict half-turn tournament clock, at reduced rational time a/q put r=q/gcd(q,2), and let b_j count speed residues mod r. The number of named edges that reverse across this time is exactly Σ_j binom(b_j,2). Consecutive speeds balance all residue occupancies for every r, hence simultaneously minimize each wall multiplicity. Their event set is compulsory for every n-speed bank:
 
- The exact minimum number of distinct walls on the time circle is 2Σ_{d≤n−1}φ(d).
- The exact minimum total physical flips is n(n²−1)/3.
- Both minima are unique to consecutive integers up to translation.
- A bank of diameter n adds exactly 2φ(n) walls to the obligatory event set; this is not asserted to be the global second minimum.

The [proof](https://github.com/eliottcassidy2000/each-problem/commit/c0161880d71e1efa60f53297076f55581cfd3692) follows from a residue convexity argument and the exact weighted sum of adjacent speed gaps. It also supplies a primitive clock with Hamilton counts 1,15,1,9 at observer gaps 1/17,4/19,7/23,1/29, proving both directions of nonmonotonicity of Hamilton count versus loneliness clearance. Independent review matched the pointwise proof and the four counts by explicit Hamilton permutation enumeration. The result concerns literal time walls and named flips, not the number of different quotient metagraph states, and does not assert an unrestricted Lonely Runner proof. [Oracle S24 source](https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983).
