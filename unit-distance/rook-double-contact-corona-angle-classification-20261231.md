# Exact all-angle double-contact corona of a 3×3 unit rook

See [source audit and transfer](https://github.com/eliottcassidy2000/each-problem/commit/dcde7a1b8e0d304b814dcedacbebe82c3c0d7388). The theorem below is independently proved and replayed. Moore's reported general upper bounds are not independently rerun here.

## New theorem: all-angle 27-point double-contact corona of any unit rook, exact maximum 75

Let A be any full unit 3×3 rook graph K3 □ K3. Every geometric realization is a Minkowski sum T+uT up to congruence, |u|=1: the four-cycle parallelogram identities force z_ij=z_i0+z_0j−z_00. The two axes are equilateral triangles, and u∉μ6 since repeated triangle direction classes would collide. Conversely for these nonaligned angles all nine sums are distinct and no cross-coordinate extra unit edges exist.

Every external point with two or more unit contacts to A actually has exactly two, and they must be adjacent in the rook. Indeed a nonadjacent pair already has two common neighbors in A, and three pairwise adjacent neighbors plus the outside point would be a planar unit K4. For each of its 18 edges there is exactly one existing triangle apex in A. The other intersection of the two endpoint unit circles is the reflection of that apex, and is an external point (otherwise the rook would have a second common neighbor on an edge). These 18 reflections are distinct since coincidence for two edges would give at least three contacts. Writing T*={1−ζ, ζ−1,1+ζ}, the complete outside double-contact set is (T*+uT)∪(T+uT*). Thus the complete 27-point corona consists of exactly those two 9-site sets and the rook itself. This is the first-layer exact contact bank, not the full two-layer 36-point E+uE used in Moore's deeper proof.

Its angle-independent edge count is 72, and for exactly six permitted rotations it gains three:
u=ζ^{2j}(5±i√11)/6, j=0,1,2.
Hence its maximum over ALL faithful angles is 75. No realization of this complete corona reaches the 81-edge Hamming cube, even though every site in the corona was added by a maximal contact to the rook.

Proof/replay. Each of its 351 pairs has a literal difference a+ub, a,b∈R. If either coordinate is zero, the unit test is constant. Otherwise put C=conj(a)b, H=1−N(a)−N(b), D=4N(a)N(b)−H². The unit equation is Re(Cu)=H/2, hence the only candidate rotations are u=(H±i√D)/(2C) when D≥0, counting one sign at D=0. Write C=(x+i√3 y)/2 with x=2C_0+C_1, y=C_1 in integer Eisenstein coordinates. The real numerator of u is Hx±y√(3D), the imaginary numerator −Hy√3±x√D, both divided by 4N(C). Splitting each square root into integer square factor times squarefree part gives exact canonical keys (rational coefficients on distinct squarefree radicals). No numerical tolerance or missing-angle assumption is needed. Exclude the six forbidden roots μ6. The finite bank returns 72 constant pairs and 18 allowed additional pair incidences, grouped into six rotations each with multiplicity three. The result is independently verified by a separate exact enumeration. This gives a small angle-complete marked-contact theorem for one of the key objects of Moore's proof, not an alternative proof of its global maxima.

```js
const P=[[0,0],[1,0],[0,1]],Q=[[1,-1],[-1,1],[1,1]],Z=[0,0];
const sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]],conj=a=>[a[0]+a[1],-a[1]],N=a=>a[0]*a[0]+a[0]*a[1]+a[1]*a[1],gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function rad(r){if(r===0)return [0,1];let c=1;for(let p=2;p*p<=r;p++)while(r%(p*p)===0){c*=p;r/=p*p;}return [c,r];}
function key(terms,den){let m=new Map();for(let [c,r] of terms){let [s,t]=rad(r);m.set(t,(m.get(t)||0)+c*s)}return [...m].filter(([t,c])=>c).sort((a,b)=>a[0]-b[0]).map(([r,c])=>{let d=gcd(c,den);return [r,c/d,den/d].join(":")}).join(",")}
function angle(a,b,H,D,sign){let C=mul(conj(a),b),x=2*C[0]+C[1],y=C[1],den=4*N(C);return key([[H*x,1],[sign*y,3*D]],den)+"|"+key([[-H*y,3],[sign*x,D]],den);}
let V=[];for(let a of P)for(let b of P)V.push([a,b]);for(let a of Q)for(let b of P)V.push([a,b]);for(let a of P)for(let b of Q)V.push([a,b]);
let aligned=new Set([[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]].map(([a,b])=>key([[2*a+b,1]],2)+"|"+key([[b,3]],2)));
let constant=0,M=new Map(),rows=0;
for(let i=0;i<V.length;i++)for(let j=0;j<i;j++){let a=sub(V[i][0],V[j][0]),b=sub(V[i][1],V[j][1]),A=N(a),B=N(b);if(A===0||B===0){if(A+B===1)constant++;continue;}let H=1-A-B,D=4*A*B-H*H;if(D<0)continue;for(let s of (D===0?[1]:[-1,1])){let k=angle(a,b,H,D,s);if(aligned.has(k))continue;M.set(k,(M.get(k)||0)+1);rows++;}}
let hist={};for(let v of M.values())hist[v]=(hist[v]||0)+1;let max=Math.max(...M.values()),winners=[...M].filter(x=>x[1]===max);
console.log({constant,angles:M.size,rows,hist,max,edges:constant+max,winners});
```


Independent mathematical and exact radical enumeration review agreed on the six allowed rotations, 72 constant edges and maximum 75.
