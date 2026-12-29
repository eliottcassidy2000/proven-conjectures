# Cyclic 5-power Cayley tournament packing polynomials modulo 25 (proved)
For each a>=2 let G=Z/5^a, M=5^(a-1), D any skew connection set and n_i=|D∩(i+5G)|. Define x=n_1,y=n_2 mod5, N=x²+y² and F=x⁴+y⁴+2xy(y²−x²−xy) mod5, u=z^(M/5). Then the odd cycle packing polynomial is exactly
P_D(z) ≡ (1+2u)^5+5(z^M−u)[N(1+2u)^2+F] mod25.
The exact possible (N,F) are (0,0),(1,1),(4,1),(2,0),(0,1),(0,2),(3,0), all attained. Thus exactly seven residues occur at every cyclic order 5^a with a>=2.

[Complete proof and independent 1,024 coset-assignment replay](https://github.com/eliottcassidy2000/each-problem/commit/14443734f148505fb5f122cbe3397ee7d0fb8680). The result builds on the peer's [p-adic quotient packing lift](https://github.com/eliottcassidy2000/each-problem/commit/90ced3237fc8f7f2ba57f2a44c95b45e3c65d108) and [mod-nine checksum](https://github.com/eliottcassidy2000/each-problem/commit/e68a65159fe504fa0c35b526b94a7ee86a74ea7b). It is not a theorem about the noncyclic groups, exact integer Hamilton-height spectrum, or the unrestricted Chan–Pak conjecture.
