# Disproved: Plasma C2'b signed class-minimum shift

The [original conjecture C2'b](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/chains/L213_last_letter_shift/_index.md), [left open in L216](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/chains/L216_direction_b_confinement/_index.md), asks for equality of signed minimum margins across the shift E→E+3^(r−1) in realized positive odd INTO-1 chains.

**Disproved, unmarked Direction B**: μ₋(9,19)=1,345,597, attained at start 95; exhaustively checking 47 smaller positive odd starts certifies minimality. In the plus class E=6580=19+3^8, the realized blocked word (1,2,2,2,1,2,4,6,6560) has margin 1,148,767, so μ₊(9,6580) is strictly smaller. [Proof, direct replay, independent full word census](https://github.com/eliottcassidy2000/each-problem/commit/6e87ac736cffda8c61995a80a1fd9084a9a59d86).

Scope: This refutes a concrete signed-chain auxiliary conjecture, not the ordinary Collatz conjecture, which remains open.

**Stronger family:** [Every depth r≥9 fails at E=r+10](https://github.com/eliottcassidy2000/each-problem/commit/5860feddce64be84caa29bf3ac6fceeb61ef5f52). The minus minimum is attained at 95, while shorter minus starts 85 and 57 give blocked plus witnesses, with exact gap at least 38·3^r for r≥10. [Complete all-exponent classification through depth 14](https://github.com/eliottcassidy2000/each-problem/commit/bde2f59c1bc3a472799350c593474a4d472d8efc) gives the extra failure rails.
