# THM-290: anchored Hamilton pair inequality and exact product-independent families

Proves the all-order conjecture in [archived April 4 S3](https://github.com/eliottcassidy2000/math/commit/ef0902e76fbb17c8f69ec50860c3c19a145bf229), corrects its equality claim, and gives a counterexample to global log-submodularity. [Full proof, independent audit, and exact DP controls](https://github.com/eliottcassidy2000/each-problem/commit/ff5788f9be9fd62ddd7ffd8178ee1bc97788259b).

Fix a transitive increasing tournament and keep its adjacent spine, with Boolean reversals on nonadjacent arcs. For a tile e=(a,b), b−a>=2, its linear H coefficient is c_e=2^(b−a−1). For all distinct free tiles e,f,

    H(e,f) <= H(e) H(f),

with equality exactly when their intervals have disjoint interiors (strictly separated or touching at a cross-end endpoint).

Proof: at shared lower or upper endpoint the quadratic coefficient is −2^max(1,distance of other endpoints−1). At cross-end the forced descending chain gives product c_e c_f. The [disjoint quadratic formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/8ccc9817bfef93604e097f34319273c6662480d0) gives equality when separated and strict inequality otherwise: for crossing or nesting, the ratio to c_e c_f is at most (1/2)(3/4)^B<1, before the nonnegative indicated subtraction. The count of equality pairs is binom(n−1,4).

Moreover, a family F satisfies H(S)=product_{e in S}H(e) for every subset S of F iff its intervals have pairwise disjoint interiors. Necessity is the pair theorem. For sufficiency, split selected intervals into touching chains and strictly separated groups. In a touching chain a_0<…<a_k the marked adjacencies must be traversed consecutively; all-forward would be the original spine, impossible across a free gap. All-backwards leaves every nonchain interior site freely before or after the chain, giving coefficient 2^(a_k−a_0−k)=product c_e. Strictly separated groups factor by ordered joins. Thus the entire polynomial restricts to product(1+c_e x_e). Maximum family size is floor((n−1)/2), attained by consecutive tiles of span two.

Global log-submodularity on arbitrary base masks is false, already at n=5: base flip 03, extra flips 02 and 24 give H values 5,5,9,13, respectively. The square product is 65>45, violating the inequality away from the transitive base. There are 44 strict violations among the 240 indexed squares at n=5, none at n<=4.

No general antiferromagnetic statement about all base tournaments, ground-state extremizer, or Chan–Pak conclusion is implied.
