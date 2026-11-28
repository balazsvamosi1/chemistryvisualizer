/* Independent educational models; energies in eV, lengths in nm. */
(function(global){
'use strict';
function bands(k,t1,t2,delta){const d=Math.sqrt(delta*delta+t1*t1+t2*t2+2*t1*t2*Math.cos(k));return [-d,d];}
function dotEnergy(nx,ny,nz,L,m){return 0.37603016*(nx*nx+ny*ny+nz*nz)/(m*L*L);}
function spinSweep(spins,n,J,h,T,rng=Math.random){const k=8.617333262e-5;for(let a=0;a<spins.length;a++){const i=Math.floor(rng()*spins.length),x=i%n,y=Math.floor(i/n),sum=spins[y*n+(x+1)%n]+spins[y*n+(x+n-1)%n]+spins[((y+1)%n)*n+x]+spins[((y+n-1)%n)*n+x],d=2*spins[i]*(J*sum+h);if(d<=0||rng()<Math.exp(-d/(k*T)))spins[i]*=-1;}return spins;}
function spinStats(s,n,J,h){let M=0,E=0;for(let i=0;i<s.length;i++){const x=i%n,y=Math.floor(i/n);M+=s[i];E-=J*s[i]*(s[y*n+(x+1)%n]+s[((y+1)%n)*n+x])+h*s[i];}return {M:M/s.length,E:E/s.length};}
global.QMMicroModels={bands,dotEnergy,spinSweep,spinStats};
})(typeof globalThis!=='undefined'?globalThis:window);
