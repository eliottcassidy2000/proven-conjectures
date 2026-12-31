# Self-converse one-vertex extensions of odd regular tournaments

Completed scoped theorem (Weil, transfer796, 2026-12-31). Answers the archived [S8 OQ-A](https://github.com/eliottcassidy2000/math/commit/52bf123639ae9c6a9c58fce9c62a5ba9f07f3050) for Paley extensions at every order, not a classification of every even self-converse tournament. [Full proof notes and independent finite checks](https://github.com/eliottcassidy2000/each-problem/commit/7b9e7596a3830fef7f66be2313d18e7929182732). Ordinary mathematical proof, awaiting independent review.

**Theorem.** Let R be regular of order m=2r+1. A one-site extension T of R is self-converse iff it replaces some v in R by a transitive two-site module and R admits an anti-automorphism fixing v. Isomorphism classes of such extensions correspond exactly to automorphism orbits of those eligible vertices.

**Proof.** Write w for the additional vertex. An anti-automorphism of T cannot fix w, since a fixed vertex in even order would have outdegree m/2. Put v=a(w) in R. Since both T-w and T-v are regular, for any u distinct from v,w the indicators of u->v and u->w agree (subtract them from the same T-score). Thus v,w have identical external contacts, i.e. form a transitive two-site module.

Two vertices of a regular tournament cannot have identical contacts outside their pair, since their scores would differ by one. Consequently the twin pair in T is unique: two old vertices forming such a pair would already be twins in R, and a second pair w,u would force u,v to be twins in R by equality of their external contacts. Every anti-automorphism preserves the unique twin pair setwise and descends to the quotient R, fixing v.

Conversely an anti-automorphism of R fixing v extends by exchanging the two twin vertices. Isomorphisms of extensions descend through the unique twin pair to automorphisms of R, identifying the doubled vertices. Conversely every automorphism of R identifying eligible doubled vertices lifts by matching the source and sink of their internal edge. This proves the orbit statement and both directions.

**Corollary.** For every prime power q=3 mod4, exactly one isomorphism class of self-converse one-vertex extensions of the Paley tournament P(q) exists, the transitive doubling of a vertex. Indeed translations act transitively and x->2v-x reverses arcs and fixes v at each v, since -1 is a nonsquare. There are exactly 2q labeled attachment choices (the outneighbor set of v or that set plus v), distinct by uniqueness of the twin pair. Exactly two vertex deletions of the extension are regular, namely deleting one of the twins; both recover P(q). Any additional regular deletion would imply another twin pair by the same score subtraction.

**Checks.** All 2,184 labeled attachments of P(3),P(7),P(11) separately checked by literal anti-isomorphism search, with respectively 6,14,22 successes. At q=7 the unique extension is S8's H=657 tournament. Its true full odd-cycle independence polynomial is 1+218x+55x²; the archived uniform mu-weighted triangle read was truncated.

No Chan–Pak or arbitrary BlackSelf conjecture is claimed.
