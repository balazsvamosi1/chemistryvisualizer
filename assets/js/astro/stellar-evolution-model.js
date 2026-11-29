// Original educational scenario data; not a stellar evolution solver. Sources in STELLAR_EVOLUTION.md.
export const stages={
  "cloud": {
    "id": "cloud",
    "title": [
      "Molekulafelhő",
      "Molekülwolke",
      "Molecular cloud"
    ],
    "reason": [
      "A hideg gáz és por gravitációsan összehúzódik; H₂ és CO már jelen lehet.",
      "Kaltes Gas und Staub kollabieren; H₂ und CO können bereits vorhanden sein.",
      "Cold gas and dust collapse under gravity; H₂ and CO may already be present."
    ],
    "products": "—",
    "molecules": "H₂, CO",
    "colour": "#7798be",
    "size": 0.8,
    "kind": "cloud"
  },
  "proto": {
    "id": "proto",
    "title": [
      "Protocsillag",
      "Protostern",
      "Protostar"
    ],
    "reason": [
      "A gravitációs összehúzódás melegíti a magot. A tartós hidrogénfúzió még nem indult meg.",
      "Gravitationskontraktion erwärmt den Kern. Dauerhafte Wasserstofffusion hat noch nicht begonnen.",
      "Gravitational contraction heats the core. Sustained hydrogen fusion has not started."
    ],
    "products": "—",
    "molecules": "H₂, CO (outer disk/envelope)",
    "colour": "#e9a15b",
    "size": 0.62,
    "kind": "proto"
  },
  "red": {
    "id": "red",
    "title": [
      "Vörös törpe",
      "Roter Zwerg",
      "Red dwarf"
    ],
    "reason": [
      "Kis tömeg, alacsonyabb maghőmérséklet, lassú proton–proton fúzió; a kis tömegű példa teljesen konvektív.",
      "Kleine Masse, niedrigere Kerntemperatur, langsame Proton-Proton-Fusion; dieses Beispiel ist voll konvektiv.",
      "Low mass, cooler core, slow proton–proton fusion; this low-mass example is fully convective."
    ],
    "products": "H → He",
    "molecules": "TiO, H₂O (cool atmosphere)",
    "colour": "#e16d43",
    "size": 0.43,
    "kind": "red"
  },
  "sun": {
    "id": "sun",
    "title": [
      "Naphoz hasonló fősorozati csillag",
      "Sonnenähnlicher Hauptreihenstern",
      "Sun-like main-sequence star"
    ],
    "reason": [
      "A magban a proton–proton lánc dominál; sugárzási belső és konvektív külső zóna szállít energiát.",
      "Im Kern dominiert die Proton-Proton-Kette; Strahlungszone innen, Konvektion außen.",
      "The proton–proton chain dominates the core; inner radiative and outer convective zones carry energy."
    ],
    "products": "H → He",
    "molecules": "CO, OH (cooler photospheric regions)",
    "colour": "#ffd078",
    "size": 0.65,
    "kind": "sun"
  },
  "hot": {
    "id": "hot",
    "title": [
      "Nagy tömegű, forró fősorozati csillag",
      "Massereicher heißer Hauptreihenstern",
      "Massive hot main-sequence star"
    ],
    "reason": [
      "A forró magban a CNO-ciklus dominál, nettó H → He. A mag konvektív, a külső rész többnyire sugárzási.",
      "Im heißen Kern dominiert der CNO-Zyklus, netto H → He. Konvektiver Kern, überwiegend radiative Hülle.",
      "Hot core dominated by CNO cycling, net H → He. Convective core and mostly radiative envelope."
    ],
    "products": "H → He",
    "molecules": "—",
    "colour": "#a9cfff",
    "size": 0.79,
    "kind": "hot"
  },
  "giant": {
    "id": "giant",
    "title": [
      "Vörös óriás",
      "Roter Riese",
      "Red giant"
    ],
    "reason": [
      "A mag hidrogénje elfogyott; a hidrogénhéj fúziója felfújja a külső rétegeket. A héliummag kezdetben inert.",
      "Kernwasserstoff erschöpft; H-Schalenbrennen bläht die Hülle auf. Der Heliumkern ist zunächst inert.",
      "Core hydrogen is exhausted; hydrogen shell burning expands the envelope. The helium core is initially inert."
    ],
    "products": "H → He (shell)",
    "molecules": "CO, TiO, H₂O (cool atmosphere)",
    "colour": "#e87841",
    "size": 0.94,
    "kind": "giant"
  },
  "he": {
    "id": "he",
    "title": [
      "Héliumfúzió",
      "Heliumbrennen",
      "Core helium burning"
    ],
    "reason": [
      "Három alfa-részecske szénmagot képez; további alfa-befogás oxigént hozhat létre.",
      "Drei Alpha-Teilchen bilden Kohlenstoff; weiterer Alpha-Einfang kann Sauerstoff erzeugen.",
      "Three alpha particles produce carbon; additional alpha capture can produce oxygen."
    ],
    "products": "3 He → C; C + He → O",
    "molecules": "CO (if cool atmosphere)",
    "colour": "#ffad61",
    "size": 0.71,
    "kind": "he"
  },
  "agb": {
    "id": "agb",
    "title": [
      "AGB óriás",
      "AGB-Riese",
      "AGB giant"
    ],
    "reason": [
      "Inert C/O mag, váltakozó H- és He-héjfúzió; pulzusok, anyagvesztés és felkeveredés.",
      "Inerter C/O-Kern, wechselndes H- und He-Schalenbrennen; Pulse, Massenverlust und Durchmischung.",
      "Inert C/O core, alternating H and He shell burning; pulses, mass loss and dredge-up."
    ],
    "products": "C, O; s-process (some stars)",
    "molecules": "CO; H₂O, SiO, TiO (O-rich); CN, HCN, C₂H₂ (C-rich)",
    "colour": "#ed7745",
    "size": 1,
    "kind": "agb"
  },
  "shell": {
    "id": "shell",
    "title": [
      "Héjfúziós szuperóriás",
      "Schalenbrennender Überriese",
      "Shell-burning supergiant"
    ],
    "reason": [
      "A nagy tömegű csillag egymást követő égési fázisai vas-csoportú magig juthatnak. A rétegek egyszerűsítettek.",
      "Aufeinanderfolgende Brennphasen können einen Eisen-Gruppen-Kern erzeugen. Schichten sind vereinfacht.",
      "Successive burning phases can reach an iron-group core. Layers are simplified."
    ],
    "products": "H→He; He→C/O; C/Ne/O/Si burning → iron group",
    "molecules": "CO, SiO, H₂O (if cool envelope)",
    "colour": "#f18a50",
    "size": 1,
    "kind": "shell"
  },
  "nebula": {
    "id": "nebula",
    "title": [
      "Planetáris köd",
      "Planetarischer Nebel",
      "Planetary nebula"
    ],
    "reason": [
      "A ledobott burokban a forró mag UV-fénye ionizálja a gázt; árnyékolt csomókban molekulák maradhatnak fenn.",
      "UV des heißen Kerns ionisiert die abgestoßene Hülle; in geschützten Knoten können Moleküle überleben.",
      "UV from the hot core ionizes the expelled envelope; molecules may survive in shielded knots."
    ],
    "products": "—",
    "molecules": "H₂, CO (shielded knots)",
    "colour": "#79cbd8",
    "size": 0.95,
    "kind": "nebula"
  },
  "wd": {
    "id": "wd",
    "title": [
      "Fehér törpe",
      "Weißer Zwerg",
      "White dwarf"
    ],
    "reason": [
      "A fúzió megszűnt; elektron-degeneráció tartja fenn a maradványt, amely lassan hűl.",
      "Fusion beendet; Elektronenentartungsdruck stützt den langsam abkühlenden Rest.",
      "Fusion has ceased; electron degeneracy supports the slowly cooling remnant."
    ],
    "products": "C/O (retained, not new)",
    "molecules": "—",
    "colour": "#e0edff",
    "size": 0.2,
    "kind": "wd"
  },
  "future": {
    "id": "future",
    "title": [
      "Jövőbeli kis tömegű maradvány",
      "Künftiger massearmer Rest",
      "Future low-mass remnant"
    ],
    "reason": [
      "A nagyon kis tömegű vörös törpék élettartama meghaladja az Univerzum mai korát. A héliumban gazdag fehér törpe elméleti távoli végállapot.",
      "Sehr massearme rote Zwerge leben länger als das heutige Universum. Ein heliumreicher weißer Zwerg ist ein theoretischer ferner Endzustand.",
      "Very low-mass red dwarfs outlive the current universe. A helium-rich white dwarf is a theoretical distant outcome."
    ],
    "products": "He (retained)",
    "molecules": "—",
    "colour": "#d7e8ff",
    "size": 0.19,
    "kind": "wd"
  },
  "sn": {
    "id": "sn",
    "title": [
      "Magösszeomlásos szupernóva",
      "Kernkollaps-Supernova",
      "Core-collapse supernova"
    ],
    "reason": [
      "A vas-csoportú mag fúziója nem szolgáltat energiát. Összeomlás és bizonyos esetekben robbanás szórja szét az anyagot.",
      "Eisen-Gruppen-Fusion liefert keine Energie. Kollaps und in manchen Fällen Explosion verteilen Materie.",
      "Iron-group fusion cannot supply energy. Collapse and, in some cases, explosion disperse matter."
    ],
    "products": "Explosive nucleosynthesis; dispersed elements",
    "molecules": "CO, SiO can form later in cooling ejecta",
    "colour": "#ffcb78",
    "size": 1,
    "kind": "sn"
  },
  "ns": {
    "id": "ns",
    "title": [
      "Neutroncsillag",
      "Neutronenstern",
      "Neutron star"
    ],
    "reason": [
      "Az összeomlás után kompakt neutronban gazdag maradvány maradhat; nincs normál csillagfúzió.",
      "Nach Kollaps kann ein kompakter neutronenreicher Rest bleiben; keine normale Sternfusion.",
      "Collapse may leave a compact neutron-rich remnant; no ordinary stellar fusion."
    ],
    "products": "—",
    "molecules": "—",
    "colour": "#a7cfff",
    "size": 0.15,
    "kind": "ns"
  },
  "bh": {
    "id": "bh",
    "title": [
      "Fekete lyuk",
      "Schwarzes Loch",
      "Black hole"
    ],
    "reason": [
      "Elég nagy maradványtömegnél eseményhorizont alakulhat ki. Közvetlen összeomlás is lehetséges, fényes szupernóva nélkül.",
      "Bei genügend großer Restmasse kann ein Ereignishorizont entstehen. Direkter Kollaps ohne helle Supernova ist möglich.",
      "Sufficient remnant mass may form an event horizon. Direct collapse without a bright supernova is possible."
    ],
    "products": "—",
    "molecules": "—",
    "colour": "#34394e",
    "size": 0.22,
    "kind": "bh"
  },
  "intermediate": {
    "id": "intermediate",
    "title": [
      "A-típusú fősorozati csillag",
      "A-Hauptreihenstern",
      "A-type main-sequence star"
    ],
    "reason": [
      "A magban jelentős vagy domináns CNO-ciklus, konvektív mag és többnyire sugárzási burok.",
      "Im Kern bedeutender oder dominanter CNO-Zyklus, konvektiver Kern und überwiegend radiative Hülle.",
      "Significant or dominant CNO cycling, convective core and mostly radiative envelope."
    ],
    "products": "H → He",
    "molecules": "—",
    "colour": "#e4edff",
    "size": 0.73,
    "kind": "hot"
  }
};
export const profiles=[
  {
    "id": "M",
    "mass": 0.2,
    "temp": 3200,
    "life": 1000000000000,
    "label": [
      "M – vörös törpe",
      "M – Roter Zwerg",
      "M – red dwarf"
    ],
    "path": [
      "cloud",
      "proto",
      "red",
      "future"
    ]
  },
  {
    "id": "G",
    "mass": 1,
    "temp": 5772,
    "life": 10000000000,
    "label": [
      "G – Nap-típusú",
      "G – Sonnenähnlich",
      "G – Sun-like"
    ],
    "path": [
      "cloud",
      "proto",
      "sun",
      "giant",
      "he",
      "agb",
      "nebula",
      "wd"
    ]
  },
  {
    "id": "A",
    "mass": 2.5,
    "temp": 9500,
    "life": 700000000,
    "label": [
      "A – közepes tömegű",
      "A – mittlere Masse",
      "A – intermediate mass"
    ],
    "path": [
      "cloud",
      "proto",
      "intermediate",
      "giant",
      "he",
      "agb",
      "nebula",
      "wd"
    ]
  },
  {
    "id": "B",
    "mass": 12,
    "temp": 25000,
    "life": 20000000,
    "label": [
      "B – nagy tömegű",
      "B – massereich",
      "B – massive"
    ],
    "path": [
      "cloud",
      "proto",
      "hot",
      "he",
      "shell",
      "sn",
      "ns"
    ]
  },
  {
    "id": "O",
    "mass": 35,
    "temp": 40000,
    "life": 5000000,
    "label": [
      "O – nagyon nagy tömegű",
      "O – sehr massereich",
      "O – very massive"
    ],
    "path": [
      "cloud",
      "proto",
      "hot",
      "he",
      "shell",
      "sn",
      "bh"
    ]
  }
];
export function scenario(id){const p=profiles.find(x=>x.id===id);if(!p)throw RangeError('Unknown stellar scenario');return {...p,stages:p.path.map(k=>stages[k])};}
export const layerSets={
red:[['H/He plasma',1,'#e47843'],['H → He',.38,'#ffe8aa']],
sun:[['Convective envelope',1,'#df853f'],['Radiative zone',.72,'#f9b85b'],['H → He',.29,'#fff3be']],
hot:[['Radiative envelope',1,'#79a9e8'],['Convective H → He core',.46,'#e8f4ff']],
giant:[['H-rich envelope',1,'#d35e38'],['H → He shell',.24,'#f9b052'],['Inert He core',.17,'#fff0a3']],
he:[['Envelope',1,'#d97842'],['H → He shell',.45,'#f6ad52'],['He → C/O core',.30,'#fff0a3']],
agb:[['Envelope',1,'#bb4c35'],['H shell',.30,'#e98a40'],['He shell',.22,'#ffcf68'],['Inert C/O core',.13,'#e9e9ff']],
shell:[['H-rich envelope',1,'#ba4637'],['H → He',.74,'#e67543'],['He → C/O',.57,'#f6b555'],['C burning',.44,'#e4d06e'],['Ne burning',.34,'#80b8ae'],['O burning',.25,'#83a3d7'],['Si burning',.17,'#b4a5dc'],['Fe-group core',.09,'#e6e8f0']]
};

// Representative teaching anchors [mass/Msun, radius/Rsun, Teff/K, age/yr]; not fitted evolution tracks.
// Null means no meaningful stellar photosphere / unavailable age.
export const anchors={
M:{red:[.2,.23,3200,1e9],future:[.19,.025,10000,null]},
G:{proto:[.8,3,4000,1e6],sun:[1,1,5772,4.6e9],giant:[.95,80,3500,1.1e10],he:[.9,10,4800,1.12e10],agb:[.7,180,3000,1.13e10],nebula:[.55,.1,100000,1.131e10],wd:[.55,.013,25000,1.132e10]},
A:{proto:[2,4,5000,1e6],intermediate:[2.5,2.1,9500,3e8],giant:[2.4,45,4200,7.5e8],he:[2.3,15,4800,8e8],agb:[1.5,220,3200,8.5e8],nebula:[.65,.12,100000,8.51e8],wd:[.65,.012,25000,8.52e8]},
B:{proto:[10,7,12000,1e5],hot:[12,5,25000,1e7],he:[11,300,3800,2e7],shell:[10,500,3500,2.1e7],ns:[1.4,12/695700,null,2.101e7]},
O:{proto:[25,10,18000,1e5],hot:[35,10,40000,2e6],he:[25,20,25000,5e6],shell:[15,5,60000,5.5e6],bh:[8,null,null,5.501e6]}
};
export function phaseProperties(profile,stage){const v=anchors[profile]?.[stage];if(!v)return null;const [mass,radius,temp,age]=v;return {mass,radius,temp,age,luminosity:radius&&temp?radius**2*(temp/5772)**4:null};}
export const moleculeGraphs={
'H₂':{atoms:['H','H'],bonds:[[0,1,1]]},'CO':{atoms:['C','O'],bonds:[[0,1,3]]},'H₂O':{atoms:['O','H','H'],bonds:[[0,1,1],[0,2,1]]},'OH':{atoms:['O','H'],bonds:[[0,1,1]]},'TiO':{atoms:['Ti','O'],bonds:[[0,1,1]]},'SiO':{atoms:['Si','O'],bonds:[[0,1,1]]},'CN':{atoms:['C','N'],bonds:[[0,1,3]]},'HCN':{atoms:['H','C','N'],bonds:[[0,1,1],[1,2,3]]},'C₂H₂':{atoms:['H','C','C','H'],bonds:[[0,1,1],[1,2,3],[2,3,1]]}
};
export function moleculesFor(stage){return Object.keys(moleculeGraphs).filter(k=>stage.molecules.split(/[,; ()]+/).includes(k));}
