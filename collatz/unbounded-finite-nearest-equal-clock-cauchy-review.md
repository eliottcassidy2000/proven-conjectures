# Independent review: unbounded finite nearest equal-clock merges on rising words

Reviewed [Hardy's exact theorem](https://github.com/eliottcassidy2000/each-problem/commit/18b79cb4fddaf79f002ef485f395d52c6818d53f) and its [inverse-multiplier lemma](https://github.com/eliottcassidy2000/each-problem/commit/b87291bcdba3218262e6682c747fad1d99b5cbd3). **Pass**, with a strengthened exact gate (below). The theorem solves the specific seminar question of unbounded finite nearest displacement for equal-clock, equal-odd-count joins before strict descent. It is not the Collatz conjecture.

The seed construction x=8^r m−5, 9^r m≡21 mod32, r>=24 has source word (110)^r00001, and its smaller competitor y=8^r m−2^r follows 0^r1^(2r)00100. Each reaches (3*9^r m+1)/32 with 2r+1 odd steps. The source's minimum cooled checkpoint exceeds x because (9/8)^24>16, and every intermediate block step also exceeds x. No positivity issue arises for the explicit competitor.

For any candidate d, transfer its first 3r steps to the negative shadow −(5+d), equivalently positive magnitude U(z)=(3z−1)/2 on odd z and z/2 on even. If its checkpoint magnitude is u and odd count k, after 3r steps its actual positive lift has value 3^k m−u. The total count condition for a five-bit continuation v with b odds is k+b=2r+1. Endpoint equality cancels the common large term and requires C_v−3^b u=1. Enumeration of all 32 words independently gives exactly the five gates below. Moreover the congruence of the actual checkpoint modulo32 is 21*3^(1−b)−u; each gate is therefore **physically sufficient**, not just necessary, whenever the candidate start is positive:
| word v | b | u | checkpoint mod 32 |
|---|---:|---:|---:|
|00100|1|1|20|
|01100|2|1|6|
|00001|1|5|16|
|10001|2|2|5|
|00101|2|3|4|

The inverse-multiplier lemma is valid: any inverse path to 5 stays >=5; output5 must pair with the immediately preceding odd output7, product 1/2. Other inverse odd outputs >=7 have multiplier <=7/10, so an even number of unpaired odds can be bounded by products <=49/100. A balanced 2r-odd/r-even return cannot reach q>5. Thus the u=5 gate is excluded at total equal odd count. For fixed q=5+d, u=2 or 3 can occur at most once, since both thereafter reach 1 and stay 1. If u=1, the number of evens to first arrival at 1 is finite and fixed, whereas the gate forces r or r+1 such evens; if the orbit never reaches 1 there is no u=1 gate. Consequently each fixed d is excluded for all sufficiently large r, without assuming negative Collatz convergence. Taking a finite union handles all d up to any fixed bound, while the explicit competitor gives finiteness for every r.

**Additional consequence:** the exact nearest displacement for r>=24 is independent of the positive choice of m within the required congruence class. The gate is necessary and sufficient and depends only on q,r; the upper bound 2^r−5 lies below every permissible source x, so positivity cannot alter the minimum.

Independent BigInt controls: all 32 suffixes; direct simultaneous source/witness replay at every r=24,...,100 for the least positive m and its next two lifts (231 trajectories); all source prefix inequalities; ghost gate searches up to d=20,000 at r=24,30,50,100 gave nearest respectively 916,2272,5500, and no value up to the cap at r=100.

```python
def T(x): return (3*x+1)//2 if x%2 else x//2
def U(x): return (3*x-1)//2 if x%2 else x//2
def run(x,L,f):
    k=0; w=''
    for _ in range(L):
        b=x%2; k+=b; w+=str(b); x=f(x)
    return x,k,w
gates=[]
for mask in range(32):
    c=b=0; w=''
    for i in range(5):
        bit=mask>>i&1; w+=str(bit)
        if bit: c=3*c+2**i; b+=1
    if c>1 and (c-1)%3**b==0:
        u=(c-1)//3**b
        z=(21 if b==1 else 7)-u
        assert run(z,5,T)[2]==w
        gates.append((u,b))
assert sorted(gates)==[(1,1),(1,2),(2,2),(3,2),(5,1)]
for r in range(24,101):
    m=min(m for m in range(1,33) if 9**r*m%32==21)
    for m in [m,m+32,m+64]:
        x=8**r*m-5; y=8**r*m-2**r; L=3*r+5
        a,ka,wa=run(x,L,T); b,kb,wb=run(y,L,T)
        assert (a,ka)==(b,kb)
        assert wa=='110'*r+'00001' and wb=='0'*r+'1'*(2*r)+'00100'
        z=x
        for _ in range(L):
            z=T(z); assert z>x
for r,answer in [(24,916),(30,2272),(50,5500),(100,None)]:
    got=None
    for d in range(1,20001):
        u,k,_=run(d+5,3*r,U)
        if (u,2*r+1-k) in gates: got=d; break
    assert got==answer
```
The restriction to equal counts and equal clocks is essential. This establishes why no fixed finite displacement bank decides every such available join, not why Collatz trajectories converge.
