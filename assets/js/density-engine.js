/* Chemistry Lab Density Lab 0.2106. Apache-2.0. Pure mathematics and curated teaching data. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.ChemistryDensityEngine=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
// Values are illustrative reference densities in g/cm³, not a thermodynamic equation-of-state.
// OpenStax Chemistry, §1.4 https://openstax.org/books/chemistry/pages/1-4-measurements
// NIST measurement school, density at 20°C: https://www.nist.gov/system/files/documents/iaao/Mass_Francisco-Garcia.pdf
// Gas estimates: ideal-gas law rho = pM/(RT), at 293.15 K and 101325 Pa.
// M is in g/mol and density is returned in g/cm³; approximation, not a real-gas EOS.
// RSC periodic table: https://periodic-table.rsc.org/
// PubChem elemental densities: https://pubchem.ncbi.nlm.nih.gov/periodic-table/density/
// Gas teaching reference: https://www.concoa.com/gas_reference
const idealGasDensity=molarMass=>101325*molarMass/(8.31446261815324*293.15*1e6);
const gas=(id,formula,molarMass,atoms,labels,color)=>({
 id,rho:idealGasDensity(molarMass),phase:'gas',structure:'gas',condition:'20°C, 1 atm',
 formula,molarMass,atoms,labels,color
});
const AVOGADRO=6.02214076e23;
const MOLAR_MASSES=Object.freeze({
 water:18.01528,ice:18.01528,ethanol:46.06844,
 aluminum:26.9815385,iron:55.845,copper:63.546,gold:196.96657,
 salt:58.44277,lead:207.2,magnesium:24.305,zinc:65.38,silver:107.8682,
 tungsten:183.84,osmium:190.23,graphite:12.011,diamond:12.011
});
// Wood is heterogeneous: it has no meaningful single particle molar mass.
const MATERIALS=Object.freeze([
 {id:'water',rho:0.998,phase:'liquid',structure:'liquid',condition:'20°C',labels:['Víz','Wasser','Water'],color:'#58c5f5'},
 {id:'ice',rho:0.917,phase:'solid',structure:'ice',condition:'0°C',labels:['Jég','Eis','Ice'],color:'#b6e9fa'},
 {id:'air',rho:0.00120,phase:'gas',structure:'gas',condition:'20°C, 1 atm',formula:'N₂ + O₂ + …',molarMass:28.96,atoms:0,labels:['Száraz levegő','Trockene Luft','Dry air'],color:'#97bbec'},
 {id:'ethanol',rho:0.789,phase:'liquid',structure:'liquid',condition:'20°C',labels:['Etanol','Ethanol','Ethanol'],color:'#ae9af2'},
 {id:'aluminum',rho:2.70,phase:'solid',structure:'fcc',condition:'20°C',labels:['Alumínium','Aluminium','Aluminium'],color:'#c8d2df'},
 {id:'iron',rho:7.87,phase:'solid',structure:'bcc',condition:'20°C',labels:['Vas','Eisen','Iron'],color:'#b9a19a'},
 {id:'copper',rho:8.96,phase:'solid',structure:'fcc',condition:'20°C',labels:['Réz','Kupfer','Copper'],color:'#ee9d70'},
 {id:'gold',rho:19.30,phase:'solid',structure:'fcc',condition:'20°C',labels:['Arany','Gold','Gold'],color:'#f5d66c'},
 {id:'salt',rho:2.16,phase:'solid',structure:'ionic',condition:'20°C',labels:['Kősó (NaCl)','Steinsalz (NaCl)','Rock salt (NaCl)'],color:'#d0e8ff'},
 {id:'wood',rho:0.50,phase:'solid',structure:'porous',condition:'száraz, változó / trocken, variabel / dry, variable',labels:['Fenyőfa (példa)','Kiefernholz (Beispiel)','Pine wood (example)'],color:'#c6a078'},
 // Familiar metals + high-density extremes and two carbon allotropes (approximate, at 20°C).
 {id:'lead',rho:11.34,phase:'solid',structure:'fcc',condition:'20°C',labels:['Ólom (Pb)','Blei (Pb)','Lead (Pb)'],color:'#a4aabb'},
 {id:'magnesium',rho:1.74,phase:'solid',structure:'hcp',condition:'20°C',labels:['Magnézium (Mg)','Magnesium (Mg)','Magnesium (Mg)'],color:'#d1e8ed'},
 {id:'zinc',rho:7.134,phase:'solid',structure:'hcp',condition:'20°C',labels:['Cink (Zn)','Zink (Zn)','Zinc (Zn)'],color:'#b1c5d5'},
 {id:'silver',rho:10.5,phase:'solid',structure:'fcc',condition:'20°C',labels:['Ezüst (Ag)','Silber (Ag)','Silver (Ag)'],color:'#f3f5fc'},
 {id:'tungsten',rho:19.3,phase:'solid',structure:'bcc',condition:'20°C',labels:['Volfrám (W)','Wolfram (W)','Tungsten (W)'],color:'#aebcc9'},
 {id:'osmium',rho:22.59,phase:'solid',structure:'hcp',condition:'20°C',labels:['Ozmium (Os)','Osmium (Os)','Osmium (Os)'],color:'#9bbee3'},
 {id:'graphite',rho:2.2,phase:'solid',structure:'layered',condition:'20°C',labels:['Grafit (C)','Graphit (C)','Graphite (C)'],color:'#8f9da9'},
 {id:'diamond',rho:3.513,phase:'solid',structure:'diamond',condition:'20°C',labels:['Gyémánt (C)','Diamant (C)','Diamond (C)'],color:'#b5ecff'},
 // Nine pure gases, at the same temperature and pressure, with comparable number density.
 gas('hydrogen','H₂',2.01588,2,['Hidrogén (H₂)','Wasserstoff (H₂)','Hydrogen (H₂)'],'#f6bd9f'),
 gas('helium','He',4.002602,1,['Hélium (He)','Helium (He)','Helium (He)'],'#ead1ff'),
 gas('nitrogen','N₂',28.0134,2,['Nitrogén (N₂)','Stickstoff (N₂)','Nitrogen (N₂)'],'#9ebdf4'),
 gas('oxygen','O₂',31.998,2,['Oxigén (O₂)','Sauerstoff (O₂)','Oxygen (O₂)'],'#f1a5a5'),
 gas('carbonDioxide','CO₂',44.0095,3,['Szén-dioxid (CO₂)','Kohlenstoffdioxid (CO₂)','Carbon dioxide (CO₂)'],'#ecc1a7'),
 gas('argon','Ar',39.948,1,['Argon (Ar)','Argon (Ar)','Argon (Ar)'],'#adf2d0'),
 gas('methane','CH₄',16.043,5,['Metán (CH₄)','Methan (CH₄)','Methane (CH₄)'],'#b6e2aa'),
 gas('xenon','Xe',131.293,1,['Xenon (Xe)','Xenon (Xe)','Xenon (Xe)'],'#e5aeed'),
 gas('sulfurHexafluoride','SF₆',146.055,7,['Kén-hexafluorid (SF₆)','Schwefelhexafluorid (SF₆)','Sulfur hexafluoride (SF₆)'],'#d9f2a1')
].map(m=>Object.freeze({...m,molarMass:m.molarMass??MOLAR_MASSES[m.id]??null})));

const IDS=new Set(MATERIALS.map(m=>m.id));
function material(id){return MATERIALS.find(m=>m.id===id)||null;}
function finitePositive(value){return typeof value==='number'&&Number.isFinite(value)&&value>0;}
function dimensions(volume,shape='cube'){
 if(!finitePositive(volume)||!['cube','cuboid'].includes(shape))throw new RangeError('Invalid volume or shape');
 const s=Math.cbrt(volume);
 return shape==='cube'?[s,s,s]:[s*1.6,s,s/1.6]; // aspect ratio changes, product remains V
}
function compute(leftId,rightId,mode='volume',quantity=1000,shape='cube'){
 if(!IDS.has(leftId)||!IDS.has(rightId))throw new RangeError('Unknown material');
 if(!['volume','mass'].includes(mode)||!finitePositive(quantity)||!['cube','cuboid'].includes(shape))throw new RangeError('Invalid comparison');
 const toBody=id=>{
  const m=material(id),volume=mode==='volume'?quantity:quantity/m.rho;
  const mass=mode==='volume'?m.rho*quantity:quantity;
  return {id,material:m,density:m.rho,mass,volume,dimensions:dimensions(volume,shape)};
 };
 const a=toBody(leftId),b=toBody(rightId);
 return {left:a,right:b,mode,quantity,shape,densityRatio:a.density/b.density,volumeRatio:a.volume/b.volume,massRatio:a.mass/b.mass};
}
function waterResult(id){
 const m=material(id);if(!m)return null;
 if(id==='salt')return 'dissolves';
 if(m.phase!=='solid')return 'not-applicable';
 return m.rho<0.998?'floats':m.rho>0.998?'sinks':'neutral';
}
// Deterministic positions illustrating arrangement, never used in density calculations.
// Each point is a pictogram; count/diameter is NOT proportional to true atomic number density.
function particles(id){
 const m=material(id);if(!m)throw new RangeError('Unknown material');
 const out=[];const add=(x,y,z,type=0)=>out.push({x,y,z,type});
 if(m.structure==='fcc'){
  // Show face-centred sites and corner sites in a schematic repeating cube.
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){
   add(.12+a*.38,.12+b*.38,.12+c*.38,0);
   if(a<2&&b<2)add(.31+a*.38,.31+b*.38,.12+c*.38,0);
   if(a<2&&c<2)add(.31+a*.38,.12+b*.38,.31+c*.38,0);
   if(b<2&&c<2)add(.12+a*.38,.31+b*.38,.31+c*.38,0);
  }
 }else if(m.structure==='bcc'){
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){
   add(.12+a*.38,.12+b*.38,.12+c*.38);
   if(a<2&&b<2&&c<2)add(.31+a*.38,.31+b*.38,.31+c*.38);
  }
 }else if(m.structure==='hcp'){
  // Close-packed, staggered hexagonal layers (schematic, not a crystallographic unit cell).
  for(let layer=0;layer<4;layer++)for(let row=0;row<4;row++)for(let col=0;col<4;col++)
   add(.12+col*.2+(row%2)*.075+(layer%2)*.03,.12+row*.22,.12+layer*.245);
 }else if(m.structure==='layered'){
  // Graphite: sheets with relatively larger gaps between layers.
  for(let layer=0;layer<3;layer++)for(let row=0;row<5;row++)for(let col=0;col<5;col++)
   if((col+row)%3!==0)add(.13+col*.18+(row%2)*.06,.12+row*.18,.14+layer*.36);
 }else if(m.structure==='diamond'){
  // Diamond: offset, interconnected tetrahedral network (schematic).
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let d=0;d<3;d++){
   add(.13+a*.34,.13+b*.34,.13+d*.34);
   if(a<2&&b<2&&d<2)add(.30+a*.34,.30+b*.34,.30+d*.34);
  }
 }else if(m.structure==='ionic'){
  for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)add(.1+.2*a,.1+.2*b,.1+.2*c,(a+b+c)%2);
 }else if(m.structure==='ice'){
  // Open network: stylized H₂O centres, not crystallographic coordinates of ice Ih.
  for(let layer=0;layer<3;layer++)for(let row=0;row<4;row++)for(let col=0;col<4;col++)
   if((row+col+layer)%4!==0)add(.13+.24*col+(row%2)*.055,.13+row*.22,.16+layer*.33);
 }else if(m.structure==='porous'){
  for(let a=0;a<6;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
   if(a%3===2||b===2&&c%2===1)continue;
   add(.13+a*.13,.14+b*.21,.15+c*.23);
  }
 }else{
  let seed=Array.from(id).reduce((s,ch)=>(Math.imul(s,31)+ch.charCodeAt(0))>>>0,47);
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const count=m.phase==='gas'?26:85;
  for(let i=0;i<count;i++)add(.08+.84*rand(),.08+.84*rand(),.08+.84*rand(),i%4===0?1:0);
 }
 return out;
}

const MAX_MARKERS=250;
// Each dot represents a known (rounded) amount of substance, NOT one literal atom.
// Use one common physical particle count scale across gases, liquids and solids.
function particleCategory(m){return m.phase==='gas'?'gas':m.id==='wood'?'structure':'condensed';}
function particleMoles(body){return body.material.molarMass?body.mass/body.material.molarMass:null;}
function niceScale(minimum){
 if(!(minimum>0))return 1;
 const exponent=Math.floor(Math.log10(minimum)),base=10**exponent;
 return [1,2,5,10].map(x=>x*base).find(x=>x>=minimum-1e-12)||10*base;
}
function particlePlan(comparison){
 const bodies=[comparison.left,comparison.right],plans={},scales={};
 // A marker is always the SAME number of physical particle units (moles)
 // in BOTH specimens, even if one is a gas and the other is a solid.
 // Choosing a different scale for gases makes them falsely look denser.
 const molecular=bodies.filter(body=>particleCategory(body.material)!=='structure');
 const referenceMoles=Math.max(0,...molecular.map(body=>{
  const upperMass=comparison.mode==='mass'?5000:5000*body.density;
  return upperMass/body.material.molarMass;
 }));
 const sharedScale=niceScale(referenceMoles/MAX_MARKERS);
 scales.condensed=sharedScale;
 scales.gas=sharedScale;
 const wood=bodies.filter(body=>particleCategory(body.material)==='structure');
 scales.structure=wood.length?niceScale(Math.max(...wood.map(body=>
  (comparison.mode==='mass'?5000/body.density:5000)/25
 ))/MAX_MARKERS):null;
 for(const [index,body] of bodies.entries()){
  const category=particleCategory(body.material);
  const units=category==='structure'?body.volume/25:particleMoles(body);
  const perMarker=category==='structure'?scales.structure:sharedScale;
  const equivalent=units/perMarker;
  const rounded=Math.round(equivalent);
  const count=Math.min(MAX_MARKERS,Math.max(1,rounded));
  const moles=particleMoles(body);
  plans[index===0?'left':'right']={
   count,units,moles,perMarker,category,equivalent,
   approximate:rounded===0,capped:rounded>MAX_MARKERS,
   // One faint illustrative symbol represents less than a whole common-scale
   // marker; the caption always displays its fractional equivalent.
   markerOpacity:rounded===0?Math.max(0.08,Math.min(.32,equivalent)):1,
   particleCount:moles===null?null:moles*AVOGADRO
  };
 }
 return Object.freeze({left:plans.left,right:plans.right,scales:Object.freeze(scales)});
}


/*
 * Classroom density model for ages 12–14.
 * Every drawn dot represents the SAME MASS of bulk material in either cube,
 * not an atom, molecule, quantum state, crystallographic site or actual packing.
 * This deliberately visualizes the macroscopic equation rho = mass / volume.
 * Switch to particlePlan() for the separate advanced molecular illustration.
 */
function teachingPlan(comparison){
 const bodies=[comparison.left,comparison.right];
 const maxGrams=comparison.mode==='mass'?5000:5000*Math.max(...bodies.map(b=>b.density));
 const gramsPerMarker=niceScale(maxGrams/MAX_MARKERS);
 const make=body=>{
  const equivalent=body.mass/gramsPerMarker;
  const rounded=Math.round(equivalent),approximate=rounded<1;
  return Object.freeze({
   category:'teaching',perMarker:gramsPerMarker,gramsPerMarker,
   equivalent,count:Math.max(1,Math.min(MAX_MARKERS,rounded)),
   approximate,capped:rounded>MAX_MARKERS,
   markerOpacity:approximate?Math.max(.1,Math.min(.35,equivalent)):1
  });
 };
 return Object.freeze({left:make(comparison.left),right:make(comparison.right),gramsPerMarker});
}
function teachingMarkers(count){
 if(!Number.isSafeInteger(count)||count<1||count>MAX_MARKERS)throw new RangeError('Invalid teaching marker count');
 const halton=(n,base)=>{let f=1,v=0;while(n){f/=base;v+=f*(n%base);n=Math.floor(n/base);}return v;};
 // Identical spatial sites for either material and stable sites as quantity grows.
 return Array.from({length:count},(_,i)=>({
  x:.085+.83*halton(i+1,2),
  y:.085+.83*halton(i+1,3),
  z:.085+.83*halton(i+1,5),
  type:0
 }));
}

function particleMarkers(id,count){
 const m=material(id);if(!m)throw new RangeError('Unknown material');
 if(!Number.isSafeInteger(count)||count<1||count>MAX_MARKERS)throw new RangeError('Invalid marker count');
 const structured=!['gas','liquid','porous'].includes(m.structure);
 const side=Math.ceil(Math.cbrt(MAX_MARKERS*1.28)); // stable lattice geometry as quantity changes
 const out=[];
 if(structured){
  const sites=[];
  for(let x=0;x<side;x++)for(let y=0;y<side;y++)for(let z=0;z<side;z++){
   const stagger=m.structure==='hcp'||m.structure==='layered'?((y+z)%2)*.25:0;
   const px=Math.min(.94,(x+.5+stagger)/side),py=(y+.5)/side,pz=(z+.5)/side;
   sites.push({x:px,y:py,z:pz,type:m.structure==='ionic'?(x+y+z)%2:0});
  }
  let state=Array.from(id).reduce((a,ch)=>(Math.imul(a,33)+ch.charCodeAt(0))>>>0,7);
  for(let i=sites.length-1;i>0;i--){
   state=(Math.imul(state,1664525)+1013904223)>>>0;
   const j=state%(i+1);[sites[i],sites[j]]=[sites[j],sites[i]];
  }
  return sites.slice(0,count);
 }
 const halton=(n,base)=>{let f=1,result=0;while(n>0){f/=base;result+=f*(n%base);n=Math.floor(n/base);}return result;};
 const offset=Array.from(id).reduce((a,ch)=>a+ch.charCodeAt(0),0);
 for(let i=0;i<count;i++){
  const k=i+offset%113+1;
  out.push({x:.08+.84*halton(k,2),y:.08+.84*halton(k,3),z:.08+.84*halton(k,5),type:0});
 }
 return out;
}

// Virtual laboratory: cm, cm³, g. Exact ideal readings, not instrument uncertainty.
function measure(id,method,values){const m=material(id);if(!m||!['regular','displacement','liquid'].includes(method))throw new RangeError('Invalid sample or method');if(method==='liquid'?m.phase!=='liquid':m.phase!=='solid'||id==='salt'||id==='wood'||id==='ice')throw new RangeError('Sample incompatible with measurement');if(!Array.isArray(values)||values.length!==(method==='regular'?3:1)||values.some(v=>!finitePositive(v)))throw new RangeError('Invalid dimensions');const volume=method==='regular'?values.reduce((a,b)=>a*b,1):values[0];return {volume,mass:m.rho*volume,density:m.rho,kgM3:m.rho*1000};}
// Hydrostatics: densities g/cm³, volumes cm³, depth m, forces N, pressure Pa.
function buoyancy(bodyDensity,fluidDensity,volume,submerged=1,g=9.81){if(![bodyDensity,fluidDensity,volume,g].every(finitePositive)||!Number.isFinite(submerged)||submerged<0||submerged>1)throw new RangeError('Invalid buoyancy input');const weight=bodyDensity*volume/1000*g,up=fluidDensity*volume*submerged/1000*g,ratio=bodyDensity/fluidDensity;return {weight,up,net:up-weight,displaced:volume*submerged,equilibriumFraction:Math.min(1,ratio),state:Math.abs(ratio-1)<1e-10?'neutral':ratio<1?'floats':'sinks'};}
function hydrostatic(density,depth,surface=101325,g=9.81){if(!finitePositive(density)||!finitePositive(g)||!Number.isFinite(depth)||depth<0||!Number.isFinite(surface)||surface<0)throw new RangeError('Invalid hydrostatic input');const gauge=density*1000*g*depth;return {gauge,absolute:surface+gauge};}

// Dry bulk density, pores filled with gas. Volume fractions, not mass fractions.
function porousDensity(solidDensity,porosity,poreDensity=.0012){if(!finitePositive(solidDensity)||!Number.isFinite(porosity)||porosity<0||porosity>1||!Number.isFinite(poreDensity)||poreDensity<0)throw new RangeError('Invalid porosity');return (1-porosity)*solidDensity+porosity*poreDensity;}
// Dimensionless random walk with reflecting walls. Each coordinate has variance 2 D dt before reflection.
function diffusionStep(particles,D,dt,random=Math.random,barrier=false){if(!Number.isFinite(D)||D<0||!finitePositive(dt))throw new RangeError('Invalid diffusion parameters');const reflect=(x,a,b)=>{const w=b-a,q=((x-a)%(2*w)+2*w)%(2*w);return a+(q<=w?q:2*w-q);};const step=Math.sqrt(6*D*dt);return particles.map(p=>{const lo=barrier&&p.kind===1?.5:0,hi=barrier&&p.kind===0?.5:1;return {...p,x:reflect(p.x+(2*random()-1)*step,lo,hi),y:reflect(p.y+(2*random()-1)*step,0,1)};});}
function mixingStats(particles){const left=particles.filter(p=>p.x<.5),right=particles.filter(p=>p.x>=.5);return {left:left.length?left.filter(p=>p.kind===1).length/left.length:0,right:right.length?right.filter(p=>p.kind===1).length/right.length:0,count:particles.length};}
return Object.freeze({MATERIALS,material,compute,dimensions,particles,waterResult,idealGasDensity,particlePlan,particleMarkers,particleMoles,teachingPlan,teachingMarkers,AVOGADRO,MAX_MARKERS,measure,buoyancy,hydrostatic,porousDensity,diffusionStep,mixingStats});
});
