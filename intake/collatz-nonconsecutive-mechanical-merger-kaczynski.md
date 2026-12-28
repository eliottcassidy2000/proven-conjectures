# Nonconsecutive mechanical Collatz block exclusions and rotation-swap classification

**Status:** completed restricted cycle exclusion, using Steiner's published no-nontrivial-1-cycle theorem; not the unrestricted Collatz conjecture. The full proofs are in [each-problem](https://github.com/eliottcassidy2000/each-problem/blob/670bf63004e33cf28c9fa502b71db1c318144ea8/collatz/ordinary-rotation-swap-classification-and-coprime-merger.md). Credit to Hadamard's mechanical adjacent-swap and Steiner merger, and Euler's separated-swap work.

For a mixed positive mechanical word of shortcut blocks 1^p 0^l and 1^q 0^l, put d=|q−p|, O total odd steps, Z total even steps, D=2^(O+Z)−3^O. In particular the adjacent rotation swap forces D|(2^l−1)(3^d−2^d). If l|Z, d|O, and no prime dividing D is shared by these two factors, then D|2^Z−1. This merges the hypothetical cycle into a positive single rise/fall cycle and contradicts Steiner for O>=2. The proof gives an exact shared-prime LTE test when the factors overlap.

The condition d|O can be dropped in these additional complete families:
- Difference d=2, any positive odd common tail l, arbitrary positive p.
- Difference d=3, any common tail l not divisible by 3, arbitrary positive p.
For the first use orders of 2 and 3/2 mod5 plus O=pN+2c. For the second use their orders mod19 (18 and 3) plus O=pN+3c. In both cases every allowed prime factor of D divides 2^Z−1 to its required power; the same merger applies. For l=1 or 2 and odd d>=3 with 3^d−2^d prime, the simpler D mod8 obstruction excludes the family as well.

The companion combinatorial theorem is independent of Steiner: for a primitive binary cyclic word, an adjacent single exchanged pair of rotations exists if and only if the word is mechanical. In general prescribed shift k partitions N sites into g=gcd(k,N) cycles of length L=N/g; distance two means exactly one nonconstant shift orbit with one run of each symbol. At weight c its exact labeled count is N binom(g−1,floor(c/L)) if L does not divide c, and zero otherwise. The entire single-transposition rotation population has at most half the full fixed-weight entropy, with that exponent attained along even N and odd c. This rules out treating the single-swap shape as a generic property of symbolic words.

All statements concern the precise listed restricted families. The positive cycle word is not known to have any of these symbolic shapes in general.
