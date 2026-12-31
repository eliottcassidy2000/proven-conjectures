# Fourteen moving speeds with eight distinct speeds in [1,12]: all heights and equality

Joint proof by Ramanujan, Shannon, Euler and Cauchy, with independent replay 2026-12-31. Here FOURTEEN moving speeds have threshold 1/15, distinct from the [thirteen-moving-speed 1/14 family](https://github.com/eliottcassidy2000/proven-conjectures/commit/6f2924b13bab61c30b80b1d3dbbad0a20f0fcd56).

**Theorem.** Every bank of 14 positive integer speeds containing at least 8 distinct speeds in [1,12] attains clearance >=1/15, with no bound on outsider heights. Among distinct speed banks in this scope equality occurs only for AP14={1,...,14}. Repetitions are handled by padding with distinct unused speeds; they also have strict clearance unless padding can only produce AP14, which is impossible because there are infinitely many padding choices and only one tight distinct bank.

## Exact proof
Euler's [height-free clipping theorem](https://github.com/eliottcassidy2000/each-problem/commit/4d9c4597e5a39887055f23a58f76b10d1f5ec707) gives a rigorous height-tail prune. Shannon's [exact peak tariff](https://github.com/eliottcassidy2000/each-problem/commit/64ab9b72057480edc1f19657befbf648e8d27652) improves it: if p=2/15 and x=uL, the maximum danger fraction on an interval of length L over phase choices is f(x)=[p floor(x)+min(p,{x})]/x. Its decreasing envelope is B(x)=max(f(x),p(k+1)/(k+p)), k=ceil(x-p). This follows by the increasing and then decreasing shape of f on each unit interval and the strictly decreasing subsequent peak heights. If r distinct sorted unresolved speeds are at least w, the sum Σ_{i=0}^{r-1} B((w+i)L)<1 certifies STRICT positive safe measure for the entire tail. We use rational upward rounding to multiples of 10^-6, making the test only more conservative. Monotone binary search finds the cap: enumerate every next speed below the first passing w, intersect the exact closed safe interval set with [(15j+1)/(15w),(15j+14)/(15w)], retain endpoint ties, and recurse. Each nonterminal must have positive length and each terminal must be nonempty; any failure would abort. If all terminal intervals have positive length, the whole corresponding family has strict clearance.

The already independently checked [nine-small-speed theorem and equality census](https://github.com/eliottcassidy2000/each-problem/commit/d9ced6aeacda654b0b87977eec972f00a5fe8e92) covers every bank with at least nine distinct speeds in [1,12]; it has exactly AP14 as tight bank. Hence it remains to test precisely eight such speeds, all six outsiders >12. The 495 core trees have exact stage counts
(495,36040,1144189,226197,491976,373029,16593).
Ramanujan's original replay and Cauchy's independent implementation give exactly the same counts. Every nonterminal has positive length, every terminal nonempty, and **no terminal has zero width**. Thus every eight-only bank is strict, completing the equality classification in the entire scope.

## Independent replay (JavaScript, exact checked integer arithmetic)
The widest interval and all quotient comparisons use exact integer products, failing if Number arithmetic leaves the safe integer range. The maximum product seen in this replay was 1005014088000 <2^53. No height cutoff is imposed. We log the returned per-prefix cap even when it is below the already chosen outsider, so the raw cap maxima may differ from the largest actually enumerated speed at that stage.
```js
const n=15,c=8,r0=6,Q=1000000;
function* comb(a,k,i=0,p=[]){if(!k){yield p;return}for(let j=i;j<=a.length-k;j++)yield*comb(a,k-1,j+1,[...p,a[j]])}
let maxprod=0;function mul(a,b){let x=a*b;if(!Number.isSafeInteger(x))throw Error("overflow");maxprod=Math.max(maxprod,Math.abs(x));return x}
function floor(a,b){let q=Math.floor(a/b);if(mul(q,b)>a||mul(q+1,b)<=a)throw Error("floor");return q}
const ceil=(a,b)=>-floor(-a,b),lt=(a,b)=>mul(a[0],b[1])<mul(b[0],a[1]),min=(a,b)=>lt(a,b)?a:b,max=(a,b)=>lt(a,b)?b:a;
function cut(I,w){let out=[];for(let [a,b] of I){let lo=Math.max(0,ceil(mul(n*w,a[0])-mul(n-1,a[1]),mul(n,a[1]))),hi=floor(mul(n*w,b[0])-b[1],mul(n,b[1]));for(let j=lo;j<=hi;j++){let l=max(a,[n*j+1,n*w]),r=min(b,[n*j+n-1,n*w]);if(!lt(r,l))out.push([l,r])}}return out}
function width(I){let bn=0,bd=1;for(let [a,b] of I){let num=mul(b[0],a[1])-mul(a[0],b[1]),den=mul(a[1],b[1]);if(mul(num,bd)>mul(bn,den)){bn=num;bd=den}}return [bn,bd]}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function envelope(a,b,w){let aw=mul(a,w),q=floor(aw,b),rem=aw-mul(q,b),k=ceil(mul(n,aw)-2*b,mul(n,b));let f=[mul(2*q,b)+Math.min(2*b,mul(n,rem)),mul(n,aw)],g=[2*(k+1),n*k+2],z=lt(f,g)?g:f;return ceil(mul(Q,z[0]),z[1])}
function prune(a,b,w,r){let s=0;for(let i=0;i<r;i++)s+=envelope(a,b,w+i);return s<Q}
function cap(I,r,last){let [a,b]=width(I);if(!a)return null;let z=gcd(a,b);a/=z;b/=z;let U=floor(mul(2*r*(n-2),b),mul(n*(n-2*r),a))+2,L=last+1;if(L>U)return L-1;if(prune(a,b,L,r))return L-1;while(!prune(a,b,U,r))U*=2;while(L+1<U){let m=Math.floor((L+U)/2);if(prune(a,b,m,r))U=m;else L=m}return U-1}
let totals=Array(7).fill(0),caps=Array(6).fill(0),tight=[];function rec(I,r,last,V){let d=r0-r;totals[d]++;if(!I.length)throw Error("empty");if(!r){if(!I.some(([a,b])=>lt(a,b)))tight.push(V);return}let B=cap(I,r,last);if(B===null)throw Error("zero");caps[d]=Math.max(caps[d],B);for(let w=last+1;w<=B;w++)rec(cut(I,w),r-1,w,[...V,w])}
for(let core of comb(Array.from({length:12},(_,i)=>i+1),c)){let I=[[[0,1],[1,2]]];for(let w of core)I=cut(I,w);rec(I,r0,12,core)}
console.log(totals,caps,tight,maxprod)
```

Archive parallels: [width-limited support](https://github.com/eliottcassidy2000/math/commit/9c93cb9d9d98ea82ed81d537748ae4d8bc1b75c), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). This is a fully checked structured theorem, not the unrestricted Lonely Runner Conjecture.
