# Sharp all-height minima for two, three, and four pinned lifts

**Scope:** computer-assisted elementary theorem for a specific residue-pinned family, not an unrestricted Lonely Runner or global spectral-gap theorem. Independent mathematical derivations and exact computational certificates agree.

Start with the positive speeds 1,...,12. For exactly l distinct sites r replace r by r+13k_r with k_r a positive integer. Then the minimum of M=max_t min_v ||vt||, over ALL choices of sites and ALL positive heights, is

|l|minimum|unique equality substitutions|witness|
|---:|---:|---|---|
|2|2/25|4->17,6->19|6/25|
|3|2/23|4->30,10->23,12->38|11/46|
|4|8/89|4->17,5->18,6->19,12->168|17/89|

## Proof
Set b=2h for the target threshold h. In an interval of length L the proportion occupied by a closed bad comb at speed w is at most (b floor x+min(b,{x}))/x for x=wL. For d pending speeds and db<1 this proportion is strictly less than 1/d whenever x>X_d=db(1+floor(b(d-1)/(1-db))). To prove that cutoff, the proportion peaks per cell at x=m+b with value b(m+1)/(m+b), which is at least 1/d only for m<=b(d-1)/(1-db). Solving the decreasing branch in the last admissible cell proves the displayed last crossing.

Keep the actual positive core-safe intervals in [0,1/2], found by exact clipping at rational safe endpoints (j+h)/w and (j+1-h)/w. Their interiors are strictly safe, and reflection supplies the other half. Let L be the longest retained length. If the smallest pending speed is greater than X_d/L, the union of all d closed bad combs covers less than L in that interval, hence there is a strictly safe time. Otherwise exhaust that smallest speed up to floor(X_d/L) in its marked residue class. Clip and recurse, maintaining increasing speeds. All omitted branches are strictly safe. At the final row test positive-length safe intervals for strict inequality, and retain singleton endpoints in a second closed test to distinguish exact equality from failure. An empty intermediate bank is explicitly recorded and would be an unresolved branch; none occurs here.

The [unified exact BigInt implementation and complete counts](https://github.com/eliottcassidy2000/each-problem/commit/1ce1462413b746f26d505ef1e768a146616b2909) gives these counts:
- l=2: 66,71,11 nodes by successive layer; 10 terminal rows strictly safe, one closed equality.
- l=3: 220,615,685,103; 102 terminal rows strictly safe, one closed equality.
- l=4: 495,6019,5452,4455,453; 452 terminal rows strictly safe, one closed equality.
All have zero empty intermediate banks and zero failures of the closed test. The unique equality rows are exactly those in the table. This proves all-height uniqueness, not merely within a numerical box.

## Attribution and independent audit
The l=2 equality example was found in the historical [S54 broadcast](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-1730-from-mac-mini-2026-07-05-mac-mini-2026-07-05-s54-the-s.md). Shannon's [all-height eleven-row proof](https://github.com/eliottcassidy2000/each-problem/commit/78347a750f7ceeb99823ec9e660741cfa5f6861a) was independently checked by Euler using a common-denominator breakpoint sweep in [his triple-lift proof](https://github.com/eliottcassidy2000/each-problem/commit/2c1a8026153d0aab639f4f239d8b8d12a37e6919). Parmenides' [sharp triple proof](https://github.com/eliottcassidy2000/each-problem/commit/a6f6f4d0bfab90f9d9bb3524c7f1d2a5359d838c) and [independent sharp quadruple proof](https://github.com/eliottcassidy2000/each-problem/commit/20303dba7ca3cabc85d36d2e8bd74393033f235e) use closed component width, and Ramanujan independently obtained both sharp floors by the successive interval and periodic occupancy arguments. Shannon's final crossing tariff reproduces these sharp values with a different finite branch count. No independent Lean replay is claimed.

The same unified certificate also proves the one-lift minimum and strict clearance >2/25 for all five-lift banks; independent audit of the latter is requested separately. Six or more lifts are not covered here. There is no assertion that any general runner extremizer must have the pinned lift form.
