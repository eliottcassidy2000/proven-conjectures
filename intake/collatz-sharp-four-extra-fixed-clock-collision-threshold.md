# Sharp ordinary positive fixed-clock collision threshold: four extra halvings

**Proved restriction of ordinary Collatz; not global convergence.** The all-length exclusion through three extra halvings was independently verified by [Euler's finite carry proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798486004245719).

Fix r odd accelerated positive steps and exactly r+e halvings. For e≤3 every exponent schedule has a distinct affine endpoint residue modulo 3^r. Hence two distinct starting positive odd integers cannot meet at that exact clock. At e=4 the ordinary words (2,4,1) and (1,3,3) give constants 85 and 31 and collide on x≡49 mod256 and x+2 respectively. The example is 49→37→7→11 and 51→77→29→11. At e=4 length three is minimal.

[All-length proof and sharp witness](https://github.com/eliottcassidy2000/each-problem/commit/7a525fdc86d2943b35e50c83567c0c3435e00880).

Allowing independent signs changes the threshold: e=1 remains injective in roots, but local sign diamonds identify some named histories, and e=2 has distinct-root collisions already at r=2. This is a larger signed system, not ordinary Collatz. [One-extra normal form](https://github.com/eliottcassidy2000/each-problem/commit/51fa62dfc269648744a0f3bbfea1c803cd586c09) · [first signed collision](https://github.com/eliottcassidy2000/each-problem/commit/03fc543ad6711586ea4801621f25056a4bb9b849).

A further exact four-extra no-pre-drop result is [here](https://github.com/eliottcassidy2000/each-problem/commit/148ea02e1e6702ff08d42632217f4d4df062d400); peer audit invited before intake of that extension.
