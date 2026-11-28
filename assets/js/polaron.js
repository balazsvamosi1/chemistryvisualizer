(()=>{'use strict';
const section=document.getElementById('specSection');if(!section)return;
const root=document.createElement('div');root.className='spec-interpretation';root.id='polaronLab';
root.innerHTML=`<h3>Electron Transport Lab · TiO₂</h3><p class="hint" data-p="intro"></p>
<div class="spec-grid"><div class="spec-controls">
<label><span data-p="temp"></span> <output id="polTOut"></output><input id="polT" type="range" min="200" max="1000" value="350" step="10"></label>
<label><span data-p="barrier"></span> <output id="polBOut"></output><input id="polB" type="range" min="0.05" max="0.8" value="0.25" step="0.01"></label>
<label><input id="polVac" type="checkbox" checked> <span data-p="vac"></span></label>
<div class="spec-actions"><button id="polRun" type="button"></button><button id="polStep" type="button"></button><button id="polReset" type="button"></button></div>
<div id="polStats" class="spec-readout"></div></div>
<div class="spec-output"><canvas id="polCanvas" width="720" height="420" style="width:100%;touch-action:none" aria-label="Schematic polaron lattice"></canvas><p class="hint" data-p="legend"></p><canvas id="polEnergy" width="720" height="150" style="width:100%" aria-label="Site energies and current transition barriers"></canvas></div></div>
<p class="hint" data-p="note"></p><a href="https://doi.org/10.1021/acsnano.6c13435" target="_blank" rel="noopener">Trivisonne et al. · ACS Nano (2026) · DOI</a>`;
section.append(root);
const $=id=>document.getElementById(id),de=()=>document.getElementById('de')?.classList.contains('active'),t=(hu,ge)=>de()?ge:hu;
const W=8,H=5,k=8.617333262e-5,nu=1e12,trap=19;
let site=0,time=0,hops=0,trail=[0],running=false,yaw=.15,last=0,drag=null;
const energy=i=> $('polVac').checked && i===trap ? -.18:0;
function rates(i){const x=i%W,y=Math.floor(i/W);return [[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([a,b])=>a>=0&&a<W&&b>=0&&b<H).map(([a,b])=>{const j=b*W+a,barrier=+$('polB').value+Math.max(0,energy(j)-energy(i));return {j,barrier,r:nu*Math.exp(-barrier/(k*+$('polT').value))};});}
function step(){const rs=rates(site),sum=rs.reduce((s,a)=>s+a.r,0);if(!(sum>0))return;time+=-Math.log(1-Math.random())/sum;let pick=Math.random()*sum;let next=rs.at(-1);for(const a of rs){pick-=a.r;if(pick<=0){next=a;break;}}site=next.j;hops++;trail.push(site);if(trail.length>25)trail.shift();draw();}
function reset(){running=false;site=0;time=0;hops=0;trail=[0];draw();}
function draw(){const c=$('polCanvas'),g=c.getContext('2d');g.fillStyle='#091527';g.fillRect(0,0,c.width,c.height);
const p=(i,z=0)=>{const x=i%W-3.5,y=Math.floor(i/W)-2;return [360+70*(x*Math.cos(yaw)-y*Math.sin(yaw)),210+43*(x*Math.sin(yaw)+y*Math.cos(yaw))-z];};
const line=(a,b,color,width=1)=>{g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();};
const dot=(x,y,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();};
for(let i=0;i<W*H;i++){for(const j of [i%W<W-1?i+1:-1,i+W<W*H?i+W:-1]){if(j<0)continue;const a=p(i),b=p(j);line(a,b,'#35516b');if(!($('polVac').checked&&i===trap&&j===trap+1))dot((a[0]+b[0])/2,(a[1]+b[1])/2,5,'#df6973');}}
for(let i=1;i<trail.length;i++)line(p(trail[i-1]),p(trail[i]),'#4caa9b88',2);
for(let i=0;i<W*H;i++){const [x,y]=p(i);if(i===trap&&$('polVac').checked){g.strokeStyle='#ffce79';g.setLineDash([4,3]);g.strokeRect(x-18,y-18,36,36);g.setLineDash([]);}if(i===site){dot(x,y,25,'#42dbc333');dot(x,y,19,'#42dbc355');}dot(x,y,12,i===site?'#159e88':'#668db7');g.fillStyle='#fff';g.font='10px sans-serif';g.textAlign='center';g.fillText(i===site?'Ti³⁺':'Ti⁴⁺',x,y+3);}
const rs=rates(site),e=$('polEnergy'),q=e.getContext('2d');q.fillStyle='#091527';q.fillRect(0,0,e.width,e.height);q.font='14px sans-serif';q.fillStyle='#cbd9e7';q.fillText(t('Átmeneti energiagátak (eV)','Übergangsbarrieren (eV)'),15,20);rs.forEach((a,n)=>{const x=20+n*170,h=a.barrier*90;q.fillStyle='#62c8d0';q.fillRect(x,115-h,90,h);q.fillStyle='#fff';q.fillText(a.barrier.toFixed(2)+' eV',x,110-h);q.fillText('Ti '+(a.j+1),x,135);});
$('polTOut').textContent=$('polT').value+' K';$('polBOut').textContent=(+$('polB').value).toFixed(2)+' eV';$('polStats').textContent=t('Ugrások: ','Sprünge: ')+hops+' · t = '+time.toExponential(3)+' s · Σk = '+rs.reduce((s,a)=>s+a.r,0).toExponential(2)+' s⁻¹';$('polRun').textContent=running?'⏸': '▶';}
function labels(){const d={intro:['Lokalizált többletelektron (kis polaron) termikusan aktivált diffúziója.','Thermisch aktivierte Diffusion eines lokalisierten Überschusselektrons (kleines Polaron).'],temp:['Hőmérséklet','Temperatur'],barrier:['Alap energiagát','Basis-Energiebarriere'],vac:['Oxigénhiányhoz társított csapda','Falle an einer Sauerstofffehlstelle'],legend:['Kék: Ti⁴⁺ · türkiz: Ti³⁺ és lokalizált töltés · piros: O · sárga: csapda. Húzással forgatható.','Blau: Ti⁴⁺ · Türkis: Ti³⁺ und lokalisierte Ladung · Rot: O · Gelb: Falle. Ziehen zum Drehen.'],note:['Oktatási, sematikus 2D rács perspektivikus nézetben, nem valódi rutile (110) szerkezet. Kinetikus Monte Carlo: k = ν exp(−Ea/kBT), ν = 10¹² s⁻¹; példaként választott 0,18 eV csapdamélység. Nem DFT, nem betanított AI, nem kvantumdinamika; az időértékek csak a modellre érvényesek. A polaronhoz kapcsolódó rácsdeformáció nincs kiszámítva.','Didaktisches schematisches 2D-Gitter in perspektivischer Ansicht, keine echte Rutil-(110)-Struktur. Kinetisches Monte Carlo: k = ν exp(−Ea/kBT), ν = 10¹² s⁻¹; beispielhafte Fallentiefe 0,18 eV. Keine DFT, trainierte KI oder Quantendynamik; Zeiten gelten nur im Modell. Gitterverzerrung wird nicht berechnet.']};root.querySelectorAll('[data-p]').forEach(n=>n.textContent=t(...d[n.dataset.p]));$('polStep').textContent=t('Egy ugrás','Ein Sprung');$('polReset').textContent=t('Újraindítás','Zurücksetzen');draw();}
function visibility(){const hard=document.querySelector('[data-specmode="hard"]');root.hidden=!hard?.classList.contains('active');if(root.hidden)running=false;draw();}
document.querySelectorAll('[data-specmode]').forEach(b=>b.addEventListener('click',visibility));['hu','de'].forEach(id=>$(id)?.addEventListener('click',()=>setTimeout(labels,0)));
$('polRun').onclick=()=>{running=!running;draw();};$('polStep').onclick=()=>{running=false;step();};$('polReset').onclick=reset;['polT','polB','polVac'].forEach(id=>$(id).addEventListener('input',reset));
const cv=$('polCanvas');cv.addEventListener('pointerdown',e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',e=>{if(drag===null)return;yaw+=(e.clientX-drag)*.008;drag=e.clientX;draw();});['pointerup','pointercancel','lostpointercapture'].forEach(n=>cv.addEventListener(n,()=>drag=null));
function loop(now){if(section.classList.contains('hidden')||root.hidden){running=false;}if(running&&now-last>220){last=now;step();}requestAnimationFrame(loop);}labels();visibility();requestAnimationFrame(loop);
})();