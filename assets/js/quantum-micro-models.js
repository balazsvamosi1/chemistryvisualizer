/* Independent educational models; energies in eV, lengths in nm. */
(function(global){
'use strict';
function bands(k,t1,t2,delta){const d=Math.sqrt(delta*delta+t1*t1+t2*t2+2*t1*t2*Math.cos(k));return [-d,d];}
function dotEnergy(nx,ny,nz,L,m){return 0.37603016*(nx*nx+ny*ny+nz*nz)/(m*L*L);}
function spinSweep(spins,n,J,h,T,rng=Math.random){const k=8.617333262e-5;for(let a=0;a<spins.length;a++){const i=Math.floor(rng()*spins.length),x=i%n,y=Math.floor(i/n),sum=spins[y*n+(x+1)%n]+spins[y*n+(x+n-1)%n]+spins[((y+1)%n)*n+x]+spins[((y+n-1)%n)*n+x],d=2*spins[i]*(J*sum+h);if(d<=0||rng()<Math.exp(-d/(k*T)))spins[i]*=-1;}return spins;}
function spinStats(s,n,J,h){let M=0,E=0;for(let i=0;i<s.length;i++){const x=i%n,y=Math.floor(i/n);M+=s[i];E-=J*s[i]*(s[y*n+(x+1)%n]+s[((y+1)%n)*n+x])+h*s[i];}return {M:M/s.length,E:E/s.length};}
function optical(E,E0,gamma,strength,epsInf,thickness){const d=E0*E0-E*E,den=d*d+gamma*gamma*E*E,re=epsInf+strength*d/den,im=strength*gamma*E/den,mag=Math.hypot(re,im),n=Math.sqrt(Math.max(0,(mag+re)/2)),k=Math.sqrt(Math.max(0,(mag-re)/2)),R=((n-1)**2+k*k)/((n+1)**2+k*k),alpha=4*Math.PI*k*E/1239.841984,T=(1-R)*Math.exp(-alpha*thickness);return {n,k,R,T,A:Math.max(0,1-R-T),alpha};}
function bcs(T,Tc){const d0=1.764*8.617333262e-5*Tc;return T>=Tc?0:T<=0?d0:d0*Math.tanh(1.74*Math.sqrt(Tc/T-1));}
function inverse(target,Lmin,Lmax,mMin,mMax,bulk){let best=null;for(let i=0;i<=100;i++){const L=Lmin+(Lmax-Lmin)*i/100;for(let j=0;j<=100;j++){const m=mMin+(mMax-mMin)*j/100,E=bulk+2*dotEnergy(1,1,1,L,m),lambda=1239.841984/E,error=Math.abs(lambda-target);if(!best||error<best.error)best={L,m,E,lambda,error};}}return best;}
global.QMMicroModels={bands,dotEnergy,spinSweep,spinStats,optical,bcs,inverse};
})(typeof globalThis!=='undefined'?globalThis:window);
