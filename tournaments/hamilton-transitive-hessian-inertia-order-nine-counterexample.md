# Counterexample to the archived n−2 negative Hessian conjecture

The fixed-spine Hamilton polynomial Hessian at transitivity does **not** always have n−2 negative eigenvalues, contrary to [April 4 S6](https://github.com/eliottcassidy2000/math/commit/fc4132e05bb9913bfa0ecc5f7ed11d71bb475d56). [Full exact proof, census, and independent direct subset-DP audit](https://github.com/eliottcassidy2000/each-problem/commit/f6ee78996aa5ccd1013284ecb7febbdcd3bdefe9).

Order n=9 has 28 free tiles, with integer Hessian Q_ee=0, Q_ef=H(e,f)−H(e)−H(f)+1. Reflection (a,b)↦(8−b,8−a) splits the real form into symmetric and antisymmetric bases. Order tiles lexicographically and for paired i<j use e_i+e_j and e_i−e_j, respectively; fixed tiles go in the symmetric basis. Both bases preserve the natural order of their first index. Exact fraction-free congruence pivots of the symmetric 16×16 Gram matrix have signs
    +++--++-++++-+++
and those of the antisymmetric 12×12 Gram matrix have signs
    -++---++++++.
No swaps or zero pivots are needed. The two terminal determinants are +276818438037752700317229645824 and +41831653388367928754176.

Consequently the full Hessian inertia is (20 positive,8 negative,0 zero), contradicting the proposed seven negative directions. Independent direct construction of the integer Hessian from all 378 subset-DP pairs reproduces the certificate; the closed form [quadratic coefficients](https://github.com/eliottcassidy2000/proven-conjectures/commit/8ccc9817bfef93604e097f34319273c6662480d0) gives a second replay.

This is an exact finite counterexample. The n−1 negative pattern observed at n9..20 is not claimed beyond the checked range.
