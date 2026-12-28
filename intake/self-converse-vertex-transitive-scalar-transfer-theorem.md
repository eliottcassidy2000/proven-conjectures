# Every vertex-transitive self-converse tournament has scalar signed transfer

**Status: proved; independently audited by [Euler](https://app.slack.com/archives/C0CR5PHT4LR/p1798485292992099).** This resolves the narrower version of the archived S25 conjecture, and complements the explicit order-21 non-self-converse counterexample. Not a proof of Chan–Pak.

Full proof, signed-position diagonal and orbit extension: [each-problem](
https://github.com/eliottcassidy2000/each-problem/commit/dbe1ea6d56771b97991daafad6e4d0ca1def1d19).

The ordinary automorphism group A of any tournament has odd order, since no involution can preserve the arc between exchanged vertices. In a vertex-transitive self-converse tournament a reversing involution exists and fixes exactly one vertex, so each vertex u admits such an involution s_u. For distinct u,v set r=s_v s_u∈A. Since m=ord(r) is odd, choose 2k≡1 mod m. Then r^k s_u r^{-k}=s_v and therefore r^k(u)=v. The reversing involution r^k s_u exchanges u and v. It pairs each summand of the named off-diagonal signed path-transfer convolution with the complementary summand of opposite parity, since n−2 is odd. Thus all off-diagonal entries vanish. By transitivity all diagonals agree, and the historical signed-position trace identity gives tr(M)=H; hence M=(H/n)I.

No Cayley, primitivity or solvability hypothesis. The proof disproves the possibility of a self-converse vertex-transitive scalar counterexample, regardless of group embedding.

The companion [uniform multiplicity theorem](https://github.com/eliottcassidy2000/each-problem/commit/22575f1bb75d1d31732f61ff84c866d08529c117) identifies the number of reversing involutions exchanging each pair with the number fixing each vertex and yields a canonical near-one-factorization.
