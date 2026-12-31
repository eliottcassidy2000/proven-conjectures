# Sharp disproof of universal odd-cycle conflict independence-polynomial real-rootedness

Completed scoped theorem (Weil, transfer799). Resolves the historical [S11 real-root conjecture](https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539) negatively. [Full proof notes, exact replay, and log-concavity failure](https://github.com/eliottcassidy2000/each-problem/commit/724fd7ca1ac6dcd2b9a9cbcdcaf7d9e2fe9fb2eb). Awaiting independent review.

**Theorem.** The independence polynomial of the conflict graph of directed odd-cycle occurrences of a tournament need not be real-rooted, and the first possible physical order is nine. The same is true of the graph of directed triangles alone. There are strongly connected counterexamples of arbitrarily large order.

For r>=3 take r directed triangles A_1,...,A_r with every cross arc going from lower shore index to higher. Reverse just one edge a->c between a in A_1 and c in A_r. This makes the result strongly connected. Each directed cycle is either an old triangle or uses c->a, since all other intershore arcs go forward. Every new cycle is the return arc plus a path a to c, visiting participating shores in order. Two new cycles cannot be disjoint, and a new cycle is disjoint from an old interior triangle iff it skips that shore.

At the first and last shores there is exactly one path segment with 1,2 or3 vertices, giving t+t²+t³ each. At an interior shore the choices have generating function 1+x+3t+3t²+3t³, where x marks the possible old triangle in a skipped shore. Extract odd total path size by taking half the difference of evaluations t=1 and t=-1. Mark the return cycle by x and add packs avoiding it to get exactly

P_r(x)=(1+x)^r+(x/2)[9(x+10)^(r-2)-(x-2)^(r-2)].

For triangle-only, there are 3(r-2) new triangles through the interior and two end-only triangles. This gives exactly

Q_r(x)=(1+x)^(r-3)[1+(3r-1)x+5x²+x³].

At r=3 these are P_3=1+49x+7x²+x³ and Q_3=1+8x+5x²+x³. The former's derivative 3x²+14x+49 is everywhere positive; the latter has negative discriminant -255. Each has a nonreal conjugate pair. In general for r>=4 the cubic factor in Q_r has strictly positive derivative (negative derivative discriminant), hence nonreal roots. The top coefficients of P_r are 1, r+4, binom(r,2)+46(r-2). All real negative roots would imply the Newton inequality (r-1)(r+4)²>=2r[binom(r,2)+46(r-2)]. The difference is -84r²+192r-16<0 for every r>=3. Thus the entire family fails real-rootedness.

To prove minimality, when n<=8 there are no three disjoint odd cycles, so either polynomial is 1+ax+bx². The disjointness graph on a vertices is triangle-free. Its b edges obey 4b<=a² (sum endpoint degrees over edges, then apply Cauchy), so the discriminant is nonnegative. This proves nine is sharp, without using a real-rootedness theorem. For all n>=9 padding by a transitive dominating block preserves the counterexample. Ordinary log-concavity of the full sequence also fails: P_4=1+452x+98x²+8x³+x⁴, where 8²<98.

The theorem does not contradict the odd-cycle formula at x=2 or any claw-free real-root result. It does not resolve Hamilton-value coverage (Chan–Pak).
