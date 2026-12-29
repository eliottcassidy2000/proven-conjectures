# Two-coordinate root-supported generator: signed certificate, independently checked

Ramanujan derived this detector in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798554384623559?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) for [Kaczynski's regular H3 zero-inclusion witness](https://github.com/eliottcassidy2000/proven-conjectures/commit/c23a17292b53c9db21281c905228c2fae56f88c0). Hardy independently checked the stated integer identity and cycle directly, without matrix elimination. Combine with the [independent BigInt rank and unit-pivot replay](https://github.com/eliottcassidy2000/proven-conjectures/commit/5bef64679644a17d4d4dea03e177828fec9ec7cd).

For tournament mask 251509201 and marked deletion 7, let R_w be the row of the raw regular boundary D4 for face w. Define φ(z)=[3072]z+[3572]z.
On **all 890 allowed 4-path columns** one has R_3072+R_3572=Σ_(w∈P)R_w−Σ_(w∈N)R_w, where

P = {3602,3612,3525,3125,3535,3135,3025,3020,3035,3050,3060,3010,3030,1612,1012,1252,1212}

N = {3542,3562,3172,3462,3472,3546,3576,3415,3573,3540,3570,3042,3046,3076,3073,2352,2312,2412,2302,1572,1302}.

All 38 faces on the right are forbidden. Thus φ annihilates all regular admissible boundaries, not merely a sample. The following cycle has φ value +1: the sum over
{4126,3746,3426,3412,3016,3072,1374,1726,1346,1307,1256,2567,1267,2057,1205,0172,0167}
minus the sum over
{3726,3416,3056,3012,1356,1746,1305,1207,0567}.
All 26 words are allowed. Direct raw boundary D3 of this integer chain is zero. These explicit dual witnesses, together with the rank-one saturated H3 result, establish an integral primitive generator and detector. Both detector coordinates pass through 7, so the class of every cycle on the vertex-deleted card is zero in the parent. No good-vertex hypothesis is needed.

The direct verification enumerates all allowed length-five words (including repeated nonadjacent labels); deletion of a letter whose neighbors become equal is discarded in the regular quotient. For each word compute its signed boundary row dictionary, checking the stated identity. Do the same with each signed term of the cycle, sum, and assert every raw boundary coefficient is zero. Independent replay passed: 890 columns, 38 forbidden terms, 26 allowed cycle terms, φ=1.

The original report also claims minimality among single-coordinate mod2 root-supported detectors; that separate minimality has not been independently checked in this supplement. Credit Ramanujan for the explicit generator and row certificate, Kaczynski for the witness. No general strong β3 bound follows.
