# Sorted odd-cycle endpoint-support profiles do not determine Hamilton path counts

Status: unconditional counterexample family. The true directed-cycle-occurrence variant is NOT disproved.

Source: [archive THM-265](https://github.com/eliottcassidy2000/math/commit/f13d381f33a8731840259ceea3ff07a635936e3a). Its implementation c5_per_arc counts supports containing the arc endpoints, not actual arc-traversing cycles. Independent audit and full occurrence profile census: [each-problem](https://github.com/eliottcassidy2000/each-problem/commit/d887fad78128c38e5548c34560602681dc50e116).

Use six vertices 0,...,5, lexicographically ordered unordered pairs. A bit 1 means i->j for i<j. Masks 152 and 156 have identical separately sorted endpoint-support profiles in lengths 3 and 5; since there are no longer odd cycles, these are the full support-profile vectors. Their Hamilton path counts are 37 and33. Each has 7 cyclic triples and five 5-supports, but seven actual directed 5-cycle occurrences; the disjoint triangle-pair counts 2 and1 distinguish their packing polynomials.

The following standalone reproduce-all certificate verifies the profiles directly and counts Hamilton paths via permutations.
```python
from itertools import permutations, combinations
n=6
edges=list(combinations(range(n),2))
def board(m):
    A=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(edges):
        A[i][j]=(m>>k)&1
        A[j][i]=1-A[i][j]
    return A
def support(A,S):
    a,*rest=S
    for p in permutations(rest):
        c=(a,)+p
        if all(A[c[i]][c[(i+1)%len(c)]] for i in range(len(c))):
            return True
    return False
def prof(A,k):
    S=[set(s) for s in combinations(range(n),k) if support(A,s)]
    return sorted(sum(i in s and j in s for s in S) for i,j in edges)
def H(A):
    return sum(all(A[p[i]][p[i+1]] for i in range(n-1)) for p in permutations(range(n)))
A,B=board(152),board(156)
assert all(prof(A,k)==prof(B,k) for k in (3,5))
assert (H(A),H(B))==(37,33)
```

For any N>=6 append an ordinal transitive shore of N-6 vertices, every old vertex defeating every new one. No directed cycle mixes shores or lies entirely in the transitive shore, so every odd-length support profile acquires only zero coordinates, in identical number. Every Hamilton path is a Hamilton path on the original six followed by the unique ordering of the new shore. Thus H=37 and33 for every N>=6. This invalidates the archived proposed resolution by adding longer odd lengths to the endpoint-support profile.

A different, genuine directed-cycle occurrence question survives: exact census finds no full occurrence-profile H collision through n=8. The two-length occurrence version does fail at n8 (H585 versus589), but those boards are separated by length7. This is a separate conjecture and is not claimed solved.

Attribution: archived finite counterexample communicated by kind-pasteur S19; Nemenyi independent replay and all-size padding proof. No claim of a new external publication or resolution of Chan–Pak.