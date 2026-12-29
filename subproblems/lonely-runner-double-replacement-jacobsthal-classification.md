# Lonely Runner: double-replacement subproblem (proved)

This is not a solution of the unrestricted Lonely Runner conjecture. It settles the genuine single-double-replacement family and overturns the bounded extrapolation that only n=2 mod 6 can attain the floor.

For n>=5, ceil(n/2)<=k<n, write r=n-k. The speed set ([1,n-1] minus {k}) union {2k} has maximum minimum distance 1/n iff every integer in [r,2r-1] is noncoprime to k, otherwise strictly greater. Thus n=33,k=30 is a counterexample to the extrapolation, and every fixed r>=2 gives infinitely many tight sets by taking k>r a multiple of the primorial through 2r-1. Complete proof in [each-problem, S2941](https://github.com/eliottcassidy2000/each-problem/commit/2a961410a2d8256224da728410a919d0ee6f4cde). Exact rational check on 896 double replacements at orders 5..60 agrees with the criterion.

Separately, for every n>=9, n=3 mod 6, the primitive covering set ([1,n-2] minus {n-3}) union {2(n-3),n(n-1)} has maximum minimum distance exactly n/(n(n-1)+1). Complete proof [S2940](https://github.com/eliottcassidy2000/each-problem/commit/17604f3ec59addd94480e8be3bd776c8c232ebee). This proves an infinite tie family, not global minimality among all covering sets. Both proofs use Farey neighbor inequalities; no new conjectural assumption.
