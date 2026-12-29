# Complete top-degree Hamilton coefficient classification (THM-286b)

The conjecture in [Opus April 4 S1](https://github.com/eliottcassidy2000/math/commit/8e0bc4254ed782395d4f1c3e7ca40a31159a1b99) that all nonzero maximum-degree coefficients are ±2 at odd order is proved, with a complete even-order extension. [Full proof, independent audit, and exact histograms n=4..9](https://github.com/eliottcassidy2000/each-problem/commit/3f7adf6f4a8936a80d4ee09d310095e05ad33213).

In the transitive tournament with adjacent spine arcs fixed forward, free Boolean variables reverse the nonadjacent arcs. The preceding [degree theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8ccc9817bfef93604e097f34319273c6662480d0) gives degree 2 floor((n−1)/2) for n>=4, and the signed oriented-block coefficient formula supported on linear forests.

For odd n>=5, every nonzero top support is exactly a free spanning undirected path. Its two traversals have equal signs, so |c|=2. Every such path occurs.

For even n>=4, a candidate top support must be a linear forest with exactly two path components (including singletons). Pair an order of the two oriented blocks with its global reverse. Exactly one of the two concatenations has the required increasing seam, and their signs agree because the support has even size. The signed sum therefore factors into the independent orientation sign sums of the two component paths, each of which is 0 for even vertex order, ±2 for odd vertex order >1, and 1 for a singleton. Thus a top support is nonzero **exactly when both path components have odd order**. Its coefficient has magnitude 2 if one component is a singleton and magnitude 4 otherwise; the product of the orientation signs gives its sign.

Order 3 has degree one and coefficient 2. No universal assertion about degree or coefficients on an arbitrary base tournament is intended.
