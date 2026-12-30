# The all-zero staircase's logarithmic correction

Let H_k be the Hamilton path count of the staircase T_k, all arcs forward in rank order a_1,...,a_k,b_1,...,b_k except b_i→a_i. The [reviewed first growth exponent](https://github.com/eliottcassidy2000/proven-conjectures/commit/b7d8b5cef2fd7d99b634633d47277b06a904f04e) sharpens to
\[
\log H_k=2k\log k-2k\log\log k+O(k).
\]
Here log is natural; no claimed limiting linear coefficient.

Lower bound: choose s=⌊k/log k⌋. The prior reviewed slot construction gives H≥(s!)²s^{2k−4s}. Already the slot factor gives 2k log s−4s log s=2k log k−2k log log k−O(k).

Upper bound: partition by the exact number r of backward matching edges used. For specified ordered backward edges, a Hamilton path consists of r+1 increasing runs between them, with at most one order for any assignment of the other 2(k−r) vertices to runs. Thus H_{k,r} ≤ binom(k,r)r!(r+1)^{2(k−r)} ≤ k^r(r+1)^{2(k−r)}. This may count impermissible assignments but is an upper bound. Let L=log k. If r+1≤k/L, then the logarithm of this bound is ≤2k log(k/L)+rL≤2k log(k/L)+k. Otherwise set t=(r+1)L/k>1. For sufficiently large k, L−2log(r+1)≤−L/2. Then
\[
\log H_{k,r} \le 2k\log(k/L) + 2k\log t-rL/2
=2k\log(k/L)+k(2\log t-t/2)+L/2.
\]
The continuous function 2log t−t/2 has finite maximum (at t=4). Summing k+1 bounds adds only log(k+1). This proves the formula.

This is the precise logarithmic correction to the initial S577 transfer. It uses the two-shore Ferrers packing and named reverse-pair run bank, not a fitted recurrence. The optimal linear O(k) coefficient still requires the actual run restrictions rather than this relaxation.


**Independent review and narrower linear envelope.** Including the two factorials and Stirling in the lower bound with s=floor(k/log k) gives liminf of the normalized remainder (log H−2k log k+2k log log k)/k at least −2. For the upper bound put t=(r+1)log k/k. When t stays within a fixed positive bounded interval, the normalized upper is 2log t−t+o(1), uniformly, maximized at t=2 with 2log2−2. If t→∞ the proved upper 2log t−t/2 tends to −∞; if t→0 use r log k≤kt and drop the negative term to get 2log t+t→−∞. Therefore the limsup is ≤2log2−2. These bounds do not establish an exact linear coefficient. All counting and asymptotic steps independently reviewed.
