/* Independent educational models; energies in eV, lengths in nm. */
(function(global){
'use strict';
function bands(k,t1,t2,delta){const d=Math.sqrt(delta*delta+t1*t1+t2*t2+2*t1*t2*Math.cos(k));return [-d,d];}
function dotEnergy(nx,ny,nz,L,m){return 0.37603016*(nx*nx+ny*ny+nz*nz)/(m*L*L);}
function spinSweep(spins,n,J,h,T,rng=Math.random){const k=8.617333262e-5;for(let a=0;a<spins.length;a++){const i=Math.floor(rng()*spins.length),x=i%n,y=Math.floor(i/n),sum=spins[y*n+(x+1)%n]+spins[y*n+(x+n-1)%n]+spins[((y+1)%n)*n+x]+spins[((y+n-1)%n)*n+x],d=2*spins[i]*(J*sum+h);if(d<=0||rng()<Math.exp(-d/(k*T)))spins[i]*=-1;}return spins;}
function spinStats(s,n,J,h){let M=0,E=0,Ms=0;for(let i=0;i<s.length;i++){const x=i%n,y=Math.floor(i/n);M+=s[i];Ms+=((x+y)%2?-1:1)*s[i];E-=J*s[i]*(s[y*n+(x+1)%n]+s[((y+1)%n)*n+x])+h*s[i];}return {M:M/s.length,E:E/s.length,Ms:Ms/s.length};}
// Coherent normal-incidence slab, vacuum on both sides.
function optical(E,E0,gamma,strength,epsInf,thickness){
const d=E0*E0-E*E,den=d*d+gamma*gamma*E*E,re=epsInf+strength*d/den,im=strength*gamma*E/den,mag=Math.hypot(re,im),n=Math.sqrt(Math.max(0,(mag+re)/2)),k=Math.sqrt(Math.max(0,(mag-re)/2));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},abs2=a=>a[0]**2+a[1]**2;
const one=[1,0],N=[n,k],r=div([1-n,-k],[1+n,k]),r2=mul(r,r),phase=2*Math.PI*E*thickness/1239.841984,atten=Math.exp(-k*phase),q=[atten*Math.cos(n*phase),atten*Math.sin(n*phase)],q2=mul(q,q),neg=a=>[-a[0],-a[1]],D=add(one,neg(mul(r2,q2))),rr=div(mul(r,add(one,neg(q2))),D),tt=div(mul(add(one,neg(r2)),q),D);
let R=abs2(rr),T=abs2(tt);if(thickness===0){R=0;T=1;}return {n,k,R,T,A:Math.max(0,1-R-T),alpha:4*Math.PI*k*E/1239.841984};
}
function bcs(T,Tc){const d0=1.764*8.617333262e-5*Tc;return T>=Tc?0:T<=0?d0:d0*Math.tanh(1.74*Math.sqrt(Tc/T-1));}
function inverse(target,Lmin,Lmax,mMin,mMax,bulk){let best=null;for(let i=0;i<=100;i++){const L=Lmin+(Lmax-Lmin)*i/100;for(let j=0;j<=100;j++){const m=mMin+(mMax-mMin)*j/100,E=bulk+2*dotEnergy(1,1,1,L,m),lambda=1239.841984/E,error=Math.abs(lambda-target);if(!best||error<best.error)best={L,m,E,lambda,error};}}return best;}
// Stationary scattering state, normalized to unit incident amplitude.
function barrierWave(E,V,a,m,x){
const k=Math.sqrt(E*m/3.80998212),delta=V-E,q=Math.sqrt(Math.abs(delta)*m/3.80998212);
const C=l=>delta>0?Math.cosh(q*l):Math.cos(q*l),S=l=>q<1e-10?l:(delta>0?Math.sinh(q*l):Math.sin(q*l))/q;
const ca=C(a),sa=S(a),dr=2*ca,di=(q*q*(delta>0?1:-1)/k-k)*sa,den=dr*dr+di*di,tr=2*dr/den,ti=-2*di/den;
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
let w;if(x>=a)w=mul([tr,ti],[Math.cos(k*(x-a)),Math.sin(k*(x-a))]);else if(x>=0){const l=a-x;w=mul([tr,ti],[C(l),-k*S(l)]);}else {const psi0=mul([tr,ti],[ca,-k*sa]),r=[psi0[0]-1,psi0[1]],inc=[Math.cos(k*x),Math.sin(k*x)],ref=mul(r,[Math.cos(k*x),-Math.sin(k*x)]);w=[inc[0]+ref[0],inc[1]+ref[1]];}
return {re:w[0],im:w[1],density:w[0]**2+w[1]**2,T:tr*tr+ti*ti};
}
function fermi(E,mu,T){if(T<=0)return E<mu?1:E>mu?0:.5;const x=(E-mu)/(8.617333262e-5*T);return x>700?0:x< -700?1:1/(1+Math.exp(x));}
function dotDensity(x,y,z,nx,ny,nz,L){if([x,y,z].some(v=>v<0||v>L))return 0;return 8/L**3*(Math.sin(nx*Math.PI*x/L)*Math.sin(ny*Math.PI*y/L)*Math.sin(nz*Math.PI*z/L))**2;}
global.QMMicroModels={barrierWave,fermi,dotDensity,bands,dotEnergy,spinSweep,spinStats,optical,bcs,inverse};
})(typeof globalThis!=='undefined'?globalThis:window);
