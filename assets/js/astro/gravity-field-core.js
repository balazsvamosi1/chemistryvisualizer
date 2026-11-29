// Local Newtonian field, SI units. No renderer, no global star catalogue.
export const G = 6.67430e-11;
const sub=(a,b)=>a.map((x,i)=>x-b[i]), add=(a,b)=>a.map((x,i)=>x+b[i]), mul=(a,k)=>a.map(x=>x*k);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const norm=a=>Math.hypot(...a);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>mul(a,1/norm(a));
export function fieldAt(p,bodies){
  let phi=0,g=[0,0,0],dominant=-1,best=-1;
  for(let i=0;i<bodies.length;i++){
    const b=bodies[i]; if(b.alive===false||!(b.mass>0))continue;
    const d=sub(b.r,p),r=norm(d);
    if(r<=Math.max(0,b.radius||0))return {masked:true,phi:null,g:null,dominant:-1};
    const gm=G*b.mass,a=gm/(r*r);
    phi-=gm/r;g=add(g,mul(d,a/r));
    if(a>best){best=a;dominant=i;}
  }
  return {masked:false,phi,g,dominant};
}
// Restricted circular three-body model. Coordinates normalized by separation and total mass.
// Roots bracketed on each side of the singular primaries; no Newton iteration across a pole.
function root(f,a,b){
  let fa=f(a),fb=f(b);
  if(!(fa*fb<0))throw Error('Lagrange root not bracketed');
  for(let i=0;i<100;i++){const c=(a+b)/2,fc=f(c);if(fc===0||Math.abs(b-a)<1e-14)return c;if(Math.sign(fc)===Math.sign(fa)){a=c;fa=fc;}else{b=c;fb=fc;}}
  return (a+b)/2;
}
export function lagrange(a,b){
  if(!(a.mass>0&&b.mass>0))throw Error('Positive masses required');
  const dr=sub(b.r,a.r),D=norm(dr);if(!(D>0))throw Error('Distinct bodies required');
  const u=unit(dr),dv=sub(b.v||[0,0,0],a.v||[0,0,0]),h=cross(dr,dv);
  if(norm(h)===0)throw Error('Orbital plane undefined');
  const n=unit(h),v=cross(n,u),mu=b.mass/(a.mass+b.mass),center=add(a.r,mul(dr,mu));
  const f=x=>x-(1-mu)*(x+mu)/Math.abs(x+mu)**3-mu*(x-1+mu)/Math.abs(x-1+mu)**3;
  const eps=Math.min(1e-9,Math.cbrt(Math.min(mu,1-mu))*1e-5);
  const xy=[[root(f,-mu+eps,1-mu-eps),0],[root(f,1-mu+eps,3),0],[root(f,-3,-mu-eps),0],[.5-mu,Math.sqrt(3)/2],[.5-mu,-Math.sqrt(3)/2]];
  const gm=G*(a.mass+b.mass), ecc=norm(sub(mul(cross(dv,h),1/gm),u));
  return {points:xy.map(([x,y],i)=>({name:'L'+(i+1),r:add(center,add(mul(u,x*D),mul(v,y*D))),stable:i>=3&&27*mu*(1-mu)<1})),
    center,u,v,n,D,mu,ecc,omega2:gm/D**3};
}
export function effectivePotential(p,a,b,frame){
  const x=sub(p,frame.center),c=dot(x,frame.u)**2+dot(x,frame.v)**2;
  return fieldAt(p,[a,b]).phi===null?null:fieldAt(p,[a,b]).phi-.5*frame.omega2*c;
}
export function stabilityZones(a,b){
  const d=norm(sub(b.r,a.r)),gm=G*(a.mass+b.mass),dv=sub(b.v||[0,0,0],a.v||[0,0,0]);
  if(!(d>0&&gm>0&&a.mass>0&&b.mass>0))return null;
  const energy=dot(dv,dv)/2-gm/d, h=cross(sub(b.r,a.r),dv);
  const e=norm(sub(mul(cross(dv,h),1/gm),unit(sub(b.r,a.r))));
  if(!(energy<0&&e<1))return null;
  const axis=-gm/(2*energy),peri=axis*(1-e),hill=peri*Math.cbrt(b.mass/(3*a.mass));
  const roche=a.radius>0&&b.radius>0?2.44*b.radius*Math.cbrt(a.mass/b.mass):null;
  return {hill,roche,e,axis,validHill:b.mass/a.mass<0.01};
}
// Holman & Wiegert (1999), prograde coplanar S-type test-particle fit.
export function binaryStability(a,b,z){
  if(!z||z.e>0.8)return null;
  const mu=b.mass/(a.mass+b.mass), e=z.e;
  if(mu<0.1||mu>0.9)return null;
  const limit=m=>z.axis*(.464-.380*m-.631*e+.586*m*e+.150*e*e-.198*m*e*e);
  return [limit(mu),limit(1-mu)];
}
export function sampleField({bodies,center,u,v,half,size,mode='gravity',pair=null}){
  if(![64,128,256].includes(size)||!(half>0)||!Number.isFinite(half))throw Error('Invalid grid');
  const values=new Float64Array(size*size),dominance=new Int32Array(size*size).fill(-1),vectors=[];
  let frame=null;if(mode==='effective'){if(!pair)throw Error('Pair required');frame=lagrange(bodies[pair[0]],bodies[pair[1]]);}
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=y*size+x,p=add(center,add(mul(u,(2*x/(size-1)-1)*half),mul(v,(2*y/(size-1)-1)*half)));
    const f=fieldAt(p,bodies); if(f.masked){values[i]=NaN;continue;}
    dominance[i]=f.dominant;
    values[i]=mode==='potential'?-f.phi:mode==='effective'?-(effectivePotential(p,bodies[pair[0]],bodies[pair[1]],frame)??NaN):norm(f.g);
    if(x%Math.max(1,size/16)===0&&y%Math.max(1,size/16)===0)vectors.push({p,g:f.g});
  }
  return {values,dominance,vectors};
}
