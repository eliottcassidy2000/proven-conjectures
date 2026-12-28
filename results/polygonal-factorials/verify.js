"use strict";
const N=300000;
const ps=[300007,300017,300023,300043,300073,300089,300109,300119,300137,300149,300151,300163,300187,300191,300193,300221,300229,300233,300239,300247,300277,300299,300301,300317,300319,300323];
const expected=[7051033,3526514,1761884,882626,441786,220656,110423,55419,27737,13883,6997,3498,1807,928,480,255,166,111,88,78,69,66,65,65,65,64];
function need(x,msg){if(!x)throw Error(msg)}
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true}
const rows=Array.from({length:48},(_,i)=>({s:i+3,c:Uint8Array.from({length:N},(_,j)=>j>0?1:0)})).filter(x=>x.s!==4);
for(let i=0;i<ps.length;i++){const p=ps[i];need(p>N&&prime(p),"bad prime");let qr=new Uint8Array(p),f=new Uint32Array(N);for(let x=0;x<=(p-1)/2;x++)qr[x*x%p]=1;f[0]=1;for(let n=1;n<N;n++)f[n]=(f[n-1]*n)%p;let count=0;for(let {s,c} of rows)for(let n=1;n<N;n++)if(c[n]){c[n]=qr[((s-4)**2+8*(s-2)*f[n])%p];count+=c[n]}need(count===expected[i],"unexpected count "+p);console.log(p,count)}
function isqrt(x){let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
let extras=[],total=0;for(let {s,c} of rows){let F=1n;let last=c.lastIndexOf(1);need(last<=8,"unexpected survivor above 8");for(let n=1;n<=last;n++){F*=BigInt(n);if(!c[n])continue;let q=BigInt(s-2),d=BigInt(s-4),z=d*d+8n*q*F,r=isqrt(z);if(r*r===z&&(r+d)%(2n*q)===0n&&r+d>0n){let m=(r+d)/(2n*q);need((q*m*m-d*m)/2n===F,"substitution");total++;if(n>1)extras.push([s,n,Number(m)]);else need(m===1n,"bad trivial")}}}
let wanted=[[3,3,3],[3,5,15],[6,3,2],[6,5,8],[9,4,3],[24,4,2],[41,5,3]];
need(extras.length===7&&JSON.stringify(extras)===JSON.stringify(wanted)&&total===54,"bad answer");
console.log(JSON.stringify(extras));console.log("classification complete; square case handled by Bertrand in proof.");
