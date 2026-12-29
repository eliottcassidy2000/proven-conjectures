// node verify.js
const terms = [[3,2,-18,3],[4,4,10,5],[5,10,9,9],[5,12,-5,11],[5,41,-3,13],[5,76,-1,15],[6,83,2,17]];
function check(n,mask){
 const out=Array(n).fill(0), ix=Array.from({length:n},()=>Array(n).fill(-1));
 let e=0;
 for(let a=0;a<n;a++) for(let b=a+1;b<n;b++){
  const u=mask>>e&1?a:b,v=u===a?b:a; out[u]|=1<<v; ix[u][v]=e++;
 }
 const counts=Array.from({length:e},()=>[0,0]);
 for(let k of [3,5]) for(let root=0;root<n;root++){
  function visit(v,used,path){
   if(path.length===k){
    if(out[v]>>root&1){
     for(let j=0;j<k-1;j++)counts[ix[path[j]][path[j+1]]][(k-3)/2]++;
     counts[ix[v][root]][(k-3)/2]++;
    }
    return;
   }
   for(let u=root+1;u<n;u++)if((out[v]>>u&1)&&!(used>>u&1))visit(u,used|1<<u,[...path,u]);
  }
  visit(root,1<<root,[root]);
 }
 const h=Array.from({length:1<<n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)h[1<<i][i]=1;
 for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)
  if(h[s][i]&&(out[i]>>j&1)&&!(s>>j&1))h[s|1<<j][j]+=h[s][i];
 return {counts,H:h[(1<<n)-1].reduce((a,b)=>a+b,0)};
}
function assert(v,msg){if(!v)throw Error(msg)}
let pos=1n,neg=1n,pN=0,nN=0,p={},q={};
for(let [n,m,k,expected]of terms){
 const {counts,H}=check(n,m);assert(H===expected,"H");
 let bank=k>0?p:q;for(let v of counts){let key=v.join(",");if(key==="0,0")continue;bank[key]=(bank[key]||0)+Math.abs(k)}
 if(k>0){pos*=BigInt(H)**BigInt(k);pN+=n*k}else{neg*=BigInt(H)**BigInt(-k);nN-=n*k}
}
const keys=[...new Set([...Object.keys(p),...Object.keys(q)])].sort();
for(let k of keys)assert(p[k]===q[k],"profile mismatch "+k);
assert(pN===97&&nN===99&&pos!==neg,"join dimensions/H");
const zeros=99*98/2-Object.values(p).reduce((a,b)=>a+b,0);assert(zeros===4707,"zero bin");
console.log({p,q,pN,nN,zeros,pos:pos.toString(),neg:neg.toString()});
