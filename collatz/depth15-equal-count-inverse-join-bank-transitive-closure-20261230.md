# Depth-15 ternary inverse join bank is transitively closed

**Scope:** exact finite generator-word bank, with arbitrarily many edge compositions, not the Collatz conjecture.

For R(x)=4x+1, f(x)=(8x-5)/9, g(x)=(2048x-2363)/2187 on their literal positive odd domains, connect endpoints of two words of equal multiplicities, length at most 15, evaluated at the same admissible input. Every component is K1, K2 or K3. Minimum positive difference of connected distinct integers is 102214.

[Full proof and executable certificate](https://github.com/eliottcassidy2000/each-problem/commit/5df78de23b0b84047a49de4ca953fe21a0b6bc87). Root replay of the supplied exact BigInt program independently completed: 1030 pair families, 1298 weighted projected edge copies, 467 vertices, 226 nontrivial quotient components (211 of size 2, 15 of size 3), minimum gap 102214, and 1439 verified compatible distinct-endpoint two-edge compositions. The signed voltage assigns an actual integer potential to the quotient. A physical component injects into a quotient component since every closed projected walk has total voltage zero. Dyadic source-cylinder coverage verifies transitivity before forgetting high bits.

Final integrality implies integrality of prefixes because later numerator multipliers are powers of two, hence units at 3, while later additive numerator terms carry the preceding denominator. Oddness follows from the exact formulas. Positivity descends backward from a positive odd endpoint: inverse f,g are positive, and inverse R can be zero only at endpoint 1, which would have an even preceding integer, excluded by the odd-input condition. Thus lifting a covering edge does not introduce nonphysical chains.

This rules out reaching gap 2 even by arbitrarily long walks in the truncated bank, although gcd of its translations is 2. It does not exclude larger-word joins or unequal-count families.