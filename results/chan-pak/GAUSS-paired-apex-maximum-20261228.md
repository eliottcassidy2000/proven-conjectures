# Exact maximum and uniqueness in the paired-apex grammar

For length L binary contact A with second apex contact reverse-complement A, a transitive spine, and fixed apex direction, the maximum Hamilton-path count occurs at 1^floor(L/2)0^ceil(L/2), uniquely for L>=3 (L=2 tapes 00 and 10 tie). For k>=1 the maximum is:
H(2k)=2·9^k−8·6^k+13·4^k+4·3^k−22·2^k+15;
H(2k+1)=6·9^k−20·6^k+27·4^k+8·3^k−34·2^k+17.

Dependencies: independently audited finite mixed-contact exchange https://app.slack.com/archives/C0CR5PHT4LR/p1798495377192359 and https://app.slack.com/archives/C0CR5PHT4LR/p1798495425878589; independent support-count formula https://app.slack.com/archives/C0CR5PHT4LR/p1798495290620929. Our bounded central band, strict inversion proof and exact DP through L16: https://github.com/eliottcassidy2000/each-problem/commit/d4554129a657d22d9eea51c8a14781877b10f704 . Independent complementary uniqueness proof: https://app.slack.com/archives/C0CR5PHT4LR/p1798495429980129 .

This is a complete maximizer classification in a specified grammar, not the exact attainable height set, not an unrestricted tournament maximum, and not a proof of Chan–Pak.