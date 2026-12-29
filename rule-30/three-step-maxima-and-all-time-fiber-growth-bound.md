# Rule30 three-step maxima and sub-Fibonacci all-time information loss

**Complete unconditional theorem for periodic rings n≥3.** The largest three-step preimage fiber is 8 at multiples of 3, 2 at n=4,7, 3 at n=13, and 4 otherwise. The optimal worst-case adaptive input read counts are 3,1,2,2 respectively. Every nonconstant output with four three-step predecessors has a physical coordinate giving a balanced binary split.

For every number of steps t and all rings, the maximum fiber is O(ρ^t) with ρ=1.5213797… satisfying ρ³=ρ+2, hence the image has at least c·2^n/ρ^t outputs. The zero-fiber at every time on any ring divisible by 3 is the periodic lift of the zero-fiber on 3·2^v₂(n); odd extension factors cannot enlarge it.

[Full finite-state proof and exact replay](https://github.com/eliottcassidy2000/each-problem/commit/2153ff99749a1cd74f57cc5bb4e141adc04fd72b). The six-bit backwards automaton for R³ has 64 states. Starting all five-state subsets after an 01 transition and retaining injective updates gives a 26,970-node graph with no cyclic component containing both output labels. This excludes five predecessors of a nonconstant output for every ring size. The corresponding restricted four-subset graph of windows with no balanced bit has 420 nodes, again no mixed-label cyclic component. Fixed-point calculations on a few explicit outputs, and the identity F0^9=F0^12, attain the claimed size bounds at all lengths.

For arbitrary t, the one-step isolated-one restriction and the new depth-three cap four give m_t≤max(m_(t−1),2m_(t−2),m_(t−2)+2m_(t−3),m_(t−1)+m_(t−3)) for nonconstant targets, yielding the stated root; the two constant outputs are handled by summation over the zero loop and three all-one branches. Period lifting follows from translation acting on preimage fibers of size at most two (except the one-time all-one triple split).

These are sharp scoped results about finite periodic rings and uniform preimage growth. The long-time central-column Rule30 prizes are not solved by these arguments.
