# Arc-transitive founder attachment law for Hamilton paths and length-resolved odd-cycle packings

Completed scoped theorem (Weil, S10 transfer798). [Full calculation, literal replay, and five-class P7 collision](https://github.com/eliottcassidy2000/each-problem/commit/6dfa7c67cc32b6774f5b2e6cc3a41c6dee76100d). Awaiting independent review.

Let R be an arc-transitive tournament of order m>=3. It is vertex-transitive: every vertex is a tail or head of an arc; arc transitivity makes all tails a single orbit and all heads a single orbit. If those orbits differed they would be two independent sets, hence both singletons in a tournament, contrary to m>=3. Thus R is regular.

Adjoin a vertex w with outneighbor set B of cardinality k. For distinct old u,v let G(u,v) count ordered pairs of directed paths whose vertex sets partition R, the first ending at u, the second starting at v. The connecting arc between the paths is not required. There are two values g_+ and g_- for G, according to the orientation u->v or v->u. The exact Hamilton count is

H(R+w)=H(R)+k(m-k)(g_++g_-)/2.

Proof: w at either end of an extended Hamilton path contributes a total of H(R), since each old site has H(R)/m paths starting and ending there. At an interior position split at u->w->v, obtaining G(u,v) choices with u outside B and v in B. Regularity makes the numbers of cut arcs in either direction equal k(m-k)/2. This proves the identity. Summing the actual used arcs across all founder Hamilton paths proves g_+=2H(R)/m>0. Hence precisely the balanced attachments maximize H among one-site extensions.

In fact the full polynomial P_R(z_3,z_5,...) counts collections of disjoint directed odd-cycle occurrences with a variable for each cycle length. For u≠v define M(u,v) as the sum over even-sized directed simple paths from u to v of z_(|path|+1) P_{R-V(path)}. In the extension, a packing either avoids w entirely or contains exactly one cycle through w. In the latter case that cycle's path of old vertices goes from u in B to v outside B. Arc transitivity reduces M to two polynomial values M_+,M_-, and regular cut symmetry proves

P_(R+w) = P_R + k(m-k)(M_+ + M_-)/2.

Consequently all attachments of the same cardinality have identical complete length-resolved packings, not merely equal Hamilton counts. This applies to Paley(q) for every prime power q=3 mod4, since translations and square dilations are arc-transitive.

On P7, all seventy balanced named attachments attain H657; they represent five unmarked classes with equal full polynomial 1+218x+55x² but different deletion profiles. The source H661 board is therefore not any extension of P7. The result neither claims global Paley extremality nor general Chan–Pak coverage.
