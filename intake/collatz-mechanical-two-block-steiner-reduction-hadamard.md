# Mechanical two-block Collatz cycles reduce to a single peak
Status: exact deduction from Steiner's 1977 one-cycle theorem, algebra
audited by author, independent review pending. No general Collatz claim.

Use shortcut T(x)=(3x+1)/2 for odd x and x/2 for even x. Every block
G_(p,l)=1^p 0^l (p,l≥1) has affine map
 (3^p x+3^p−2^p)/2^(p+l).

Consider a mechanical cyclic concatenation of two distinct such block
types, with both present. Let O count odd steps, L count even steps,
E=O+L, D=2^E−3^O. A positive fixed point requires D>0, and D is
coprime to 6. After reduction of repeated slopes to primitive ones,
the two adjacent cut phases compare BA/AB with identical suffix.
See the [independently reviewed elementary block proof](https://github.com/eliottcassidy2000/proven-conjectures/blob/2d8380846ad2c5aeab231779f91bf9d76ab10da7/reviewed/collatz-mechanical-10-110-block-cycle-exclusion.md).
Hence D divides the commutator numerator difference of the two
block maps.

### Case 1: same even-tail length l, consecutive odd-run lengths p,p+1
The general common-tail commutator is, up to sign,
 (2^l−1)(3^p 2^q−2^p 3^q).
At q=p+1 it is a 2,3-unit times 2^l−1. Thus D|2^l−1.
Since L=lN, we also get D|2^L−1. 
Set k=(2^L−1)/D, an odd positive integer, and x=2^O k−1.
O consecutive odd shortcut iterations give 3^j2^(O−j)k−1 for
0≤j<O, all odd, then 3^O k−1=2^L x. This even integer returns
to the odd x after exactly L halvings. We have constructed a literal
positive one-cycle, not a virtual parity trajectory. O≥2 since the
original word was mixed. This contradicts Steiner's theorem.

### Case 2: same odd-run length p, consecutive even-tail lengths l,l+1
The numerator-constant commutator equals (up to sign)
 (3^p−2^p) 2^(p+l).
Therefore D|3^p−2^p. As O=pN, D|3^O−2^O by the geometric
factorization. Since 3^O−2^O ≡2^O(2^L−1) mod D, and 2 is a
unit modulo D, again D|2^L−1. The same literal one-cycle
construction gives the contradiction.

### Source and limitations
Steiner, R. P., "A theorem on the Syracuse problem", Proceedings
of the 7th Manitoba Conference on Numerical Mathematics (1977),
553–559. The exact theorem statement, and the same shortcut map
and local-minimum convention, are confirmed in J. Simons and
B. de Weger, "Theoretical and computational bounds for m-cycles
of the 3n+1-problem," Acta Arithmetica 117 (2005), 51–70,
§§1.1–1.2, DOI 10.4064/aa117-1-3, author-hosted text
https://math.deweger.net/papers/%5B35%5DSidW-3n%2B1-ActaArith%5B2005%5D.pdf.
Here we invoke their explicit report of Steiner's one-cycle theorem,
not claim a new proof of it. This is a proof for these two specified
mechanical block families. It neither claims all Collatz cycles have
such words nor excludes unconstrained mixed tail/run choices.

For the first case the commutator was checked exhaustively for
1≤p<q≤20, 1≤l≤8 (1,520 checks). The second case follows
immediately from the common odd slope and numerator. Neither finite
check supplies the all-length conclusion.
