// Public summaries of actual bakery_lab records. Do not infer missing data.
// Full chronological notes and exact recipes remain in bakery_lab.
export type LabRecord = {
  id: string; title: string; english: string; status: string; version: string;
  next: string; summary: string; aim: string; results: string[]; nextSteps: string[];
  source: string; planned?: boolean; photoBase?: string;
  photos?: { file: string; label: string }[];
  history?: { version: string; detail: string }[];
};

export const labRecords: LabRecord[] = [
  {
    id: 'EXP-001', title: 'Čokoládovo-borůvkový', english: 'Chocolate & Blueberry',
    status: 'Experimental', version: '5.0', next: '6.0 — předběžný návrh',
    summary: 'Proteinový čokoládovo-borůvkový koláč s piškotovým základem. Pátá verze byla upečena a ochutnána 19. 12. 2026.',
    aim: 'Dosáhnout výrazné borůvkové a čokoládové chuti a pevné, ale nelepivé konzistence.',
    results: ['Verze 5.0: borůvky jsou chuťově rozpoznatelné, kakao je stále méně výrazné.', 'Lepivost na patře se u v5.0 neprojevila. Koláč drží tvar.', 'Pět pokusů bylo upečeno; stabilní receptura zatím není vyhlášena.'],
    nextSteps: ['Předběžně zvýšit kakao z 9 na 12 g.', 'Piškoty v těstě nadrtit jemněji; ostatní proměnné pokud možno zachovat.'],
    history: [
      {version:'v1.0', detail:'Vodnatý, kyselý výsledek; špatné tuhnutí.'},
      {version:'v2.0', detail:'Bez višní a citronové kůry, arašídové máslo uvnitř; výrazné zlepšení.'},
      {version:'v3.0', detail:'Dobrá chuť, ale lepivá konzistence.'},
      {version:'v4.0', detail:'Zlepšení, ale hutnost, moučná chuť a slabší borůvky.'},
      {version:'v5.0', detail:'Upečeno 19. 12. 2026; 40 minut, střed přes 75 °C. Borůvky výraznější, lepivost odstraněna.'}
    ],
    photoBase:'https://raw.githubusercontent.com/bakery404/bakery_lab/main/experiments/chocolate-blueberry/photos/v5.0/',
    photos:[
      {file:'preparation.webp',label:'Před pečením'},
      {file:'after-25min-145c.webp',label:'Kontrola po 25 minutách'},
      {file:'after-40min.webp',label:'Po 40 minutách'},
      {file:'whole-cake.webp',label:'Celý koláč'},
      {file:'product.webp',label:'Produktová fotografie'},
      {file:'baked.webp',label:'Další archivní snímek'}
    ],
    source:'https://github.com/bakery404/bakery_lab/blob/main/experiments/chocolate-blueberry/README.md'
  },
  {
    id:'EXP-002',title:'Honey Lemon',english:'Lemon & Honey',status:'Experimental',version:'4.0',next:'5.0 — návrh',
    summary:'Citronový koláč s medem, ovesnou moukou a skyrem. Poslední doložená verze v4.0 je použitelná beta, nikoli stabilní receptura.',
    aim:'Citronová chuť bez převažující moučné chuti a s dobrou konzistencí.',
    results:['Verze 4.0 se pekla 30 minut při 145 °C, střed dosáhl 75,4 °C.','Po vychladnutí držela tvar a zlepšila se nelepivost.','Citron byl znatelný, ale slabší, než bylo cílem.'],
    nextSteps:['U v5.0 je navrženo zvýšit citronovou šťávu na 6 ČL a použít 3 ČL čerstvé kůry.','Výsledek v5.0 zatím není doložen.'],
    history:[{version:'v1.0–v2.0',detail:'Proběhly dřívější úpravy; úplné záznamy nejsou doloženy.'},{version:'v3.0',detail:'Pečení při 145 °C přineslo lepší barvu než 160 °C.'},{version:'v4.0',detail:'145 °C / 30 minut; použitelná beta s méně výrazným citronem.'}],
    source:'https://github.com/bakery404/bakery_lab/blob/main/experiments/honey-lemon/README.md'
  },
  {
    id:'EXP-003',title:'Jahodovo-vanilkový',english:'Vanilla & Strawberry',status:'Experimental',version:'2.0',next:'3.0 — návrh',
    summary:'Vanilkový tvarohový základ s jahodovým pyré a čerstvými jahodami na povrchu.',
    aim:'Vyvážit jemný vanilkový základ s výraznou jahodovou chutí a pevnější jahodovou vrstvou.',
    results:['Verze 2.0 získala po vychlazení chuťové hodnocení 10/10.','Vanilkové těsto drželo lépe tvar než u v1.0.','Jahodová vrstva potřebuje delší pečení; verze zatím není Stable.'],
    nextSteps:['U v3.0 změnit rozložení pečicí doby bez změny receptury.','Zkrátit předpečení těsta a prodloužit fázi s jahodovou vrstvou.'],
    history:[{version:'v1.0',detail:'Chuť jahod i vanilky rozpoznatelná, ale slabá struktura a příliš tenká jahodová vrstva.'},{version:'v2.0',detail:'Předpečení 145 °C / 30 minut, dvě fáze 130 °C / 5 minut; celkem 40 minut, chuť 10/10.'}],
    source:'https://github.com/bakery404/bakery_lab/blob/main/experiments/strawberry-vanilla/README.md'
  },
  {
    id:'EXP-004',title:'Banánovo-arašídový',english:'Peanut & Banana',status:'Experimental',version:'2.0',next:'3.0 — návrh',
    summary:'Banánový koláč s arašídovým máslem, tvarohem a jemnou vanilkou. Dvě verze byly upečeny a ochutnány.',
    aim:'Zvýraznit banánovou a arašídovou chuť a omezit dominanci ovesné mouky.',
    results:['U v2.0 již nebyla znatelná chuť ovesné mouky.','Banánová chuť ale byla příliš slabá a tvaroh příliš výrazný; vanilka nerozpoznatelná.','Verze 2.0 se pekla celkem 39 minut; stabilní receptura zatím není.'],
    nextSteps:['Předběžně zvýšit podíl banánu, nepřidávat automaticky více mouky.','Doladit jemnou vanilkovou chuť a zachovat potlačení moučné chuti.'],
    history:[{version:'v1.0',detail:'145 °C / 34 minut. Banán rozpoznatelný, chuť mouky dominovala.'},{version:'v2.0',detail:'39 minut s postupným dopékáním; lepší struktura chuti, ale banán a vanilka stále slabé.'}],
    source:'https://github.com/bakery404/bakery_lab/blob/main/experiments/banana-peanut/README.md'
  },
  {
    id:'EXP-005',title:'Pomerančovo-mandarinkový',english:'Orange & Mandarin',status:'Experimental',version:'2.0',next:'3.0 — alternativní návrhy',
    summary:'Krupicový upside-down koláč s pomerančem a mandarinkami. Obě upečené verze byly chuťově neúspěšné.',
    aim:'Spojit pomerančové těsto s mandarinkovými měsíčky na dně formy, koláč po upečení otočit.',
    results:['Verze 1.0 držela tvar, ale pomerančová chuť byla příliš intenzivní a mandarinky komplikovaly krájení.','U v2.0 byla nepříjemná hořkost ještě výraznější.','Oddělený test ukázal, že v této várce byly zdrojem hořkosti upečené mandarinky; přesný mechanismus není potvrzen.'],
    nextSteps:['Ověřit pomerančový základ bez mandarinek.','Alternativně vyzkoušet konzervované, dobře okapané mandarinky; ani jedna cesta není dosud vyzkoušená.'],
    history:[{version:'v1.0',detail:'Měsíčky mandarinek na dně a pomerančové krupicové těsto; výrazná chuť a problémy s krájením.'},{version:'v2.0',detail:'Méně pomerančové kůry, menší mandarinky; 38 minut pečení. Chuťově neúspěšná.'}],
    source:'https://github.com/bakery404/bakery_lab/blob/main/experiments/orange-mandarin/README.md'
  },
  {
    id:'EXP-006',title:'Kokosovo-ananasový',english:'Coconut & Pineapple',status:'Plánováno',version:'1.0 — plán',next:'První pečení dosud neprovedeno',planned:true,
    summary:'Připravovaný kokosovo-ananasový koláč. Zatím existuje pouze výzkumný návrh bez upečeného prototypu.',
    aim:'Vytvořit výraznou kokosovou a ananasovou chuť se soudržným, vláčným těstem.',
    results:[],nextSteps:['Ověřit částečnou náhradu mouky kokosem.','Zvážit konzervovaný ananas a regulovat vlhkost podle jeho šťávy.','Rozhodnout mezi tvarohem a kokosovým mlékem; gramáže a pečení zatím neurčeny.'],
    source:'https://github.com/bakery404/bakery_lab/blob/main/experiments/planned/coconut-pineapple.md'
  },
  {
    id:'EXP-007',title:'Matcha-malinový',english:'Matcha & Raspberry',status:'Plánováno',version:'1.0 — plán',next:'První pečení dosud neprovedeno',planned:true,
    summary:'Připravovaný matcha koláč s malinami a zeleno-červeným mramorováním. Dosud nepečeno.',
    aim:'Najít rovnováhu jemné matchy, vanilky a malin bez převažující hořkosti.',
    results:[],nextSteps:['Předběžně zkusit 1–2 g jemné matchy; začít opatrně.','Vyzkoušet malinové pyré zapracované do těsta pro mramorování.','Teprve před prvním pokusem stanovit recepturu, teplotu a dobu pečení.'],
    source:'https://github.com/bakery404/bakery_lab/blob/main/experiments/planned/matcha-raspberry.md'
  }
];
