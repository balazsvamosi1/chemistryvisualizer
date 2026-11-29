import {SOLAR} from './solar-data.js';
import {solarElements,orbitPoint,moonGeocentric,KM_PER_SOURCE_AXIS} from './universe3d-math.js';
import {elements,state,random} from './universe3d-smallbodies.js';
export const AU=KM_PER_SOURCE_AXIS,DAY=86400000,J2000=Date.UTC(2000,0,1,12),MIN=Date.UTC(1800,0,1),MAX=Date.UTC(2050,11,31,23,59,59);
export const labels=[['Merkúr','Merkur','Mercury'],['Vénusz','Venus','Venus'],['Föld','Erde','Earth'],['Mars','Mars','Mars'],['Jupiter','Jupiter','Jupiter'],['Szaturnusz','Saturn','Saturn'],['Uránusz','Uranus','Uranus'],['Neptunusz','Neptun','Neptune']];
export const moons=[{parent:2,name:'Hold',a:384400,p:27.321661,phase:0},{parent:4,name:'Io',a:421700,p:1.769,phase:.7},{parent:4,name:'Europa',a:671100,p:3.551,phase:2},{parent:4,name:'Ganymede',a:1070400,p:7.155,phase:3},{parent:4,name:'Callisto',a:1882700,p:16.689,phase:5},{parent:5,name:'Titan',a:1221870,p:15.945,phase:1.5}];
export function positions(ms){return SOLAR.map(row=>{const q=solarElements(row,new Date(Math.max(MIN,Math.min(MAX,ms))));return {q,r:orbitPoint(q.a,q.e,q.I,q.peri,q.node,q.E)};});}
export function moonPosition(m,ms){if(m.name==='Hold')return moonGeocentric(new Date(ms));const a=(ms-J2000)/DAY*2*Math.PI/m.p+m.phase;return [m.a*Math.cos(a),m.a*Math.sin(a),0];}
export function belt(){const rnd=random(321),out=[];for(let i=0;i<240;i++){const a=(2.1+rnd()*1.2)*AU,e=rnd()*.15,I=rnd()*.18,O=rnd()*Math.PI*2;out.push(elements(a,e,{P:[Math.cos(O),Math.sin(O),0],Q:[-Math.sin(O)*Math.cos(I),Math.cos(O)*Math.cos(I),Math.sin(I)]},1,rnd()*Math.PI*2));}return out;}
export const comet=elements(17.8*AU,.967,{P:[1,0,0],Q:[0,-.96,.28]},1,0);
export const smallPosition=(el,ms)=>state(el,(ms-J2000)/DAY).r;
