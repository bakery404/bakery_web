import { labPreviewUrl } from './labPhotos';

export type ShopCategory = 'cake' | 'merch' | 'gift';
export type ShopProduct = {
  slug: string; name: string; category: ShopCategory; intro: string;
  description: string; code: number; status: string; codeExplanation: string;
  photo?: string; gallery?: {src:string;label:string}[]; icon: string; latest?: string; labHref?: string;
  specs: string[]; agent: string; choices?: boolean;
};

export const shopProducts: ShopProduct[] = [
  {
    slug:'cokoladovo-boruvkovy',name:'Čokoládovo-borůvkový',category:'cake',intro:'Proteinový čokoládový koláč s borůvkami.',
    description:'Experimentální čokoládovo-borůvková receptura s piškotovým základem. Nejnovější upečená verze lépe drží tvar a borůvky jsou chuťově výraznější. Receptura je stále ve vývoji.',
    code:206,status:'Partial Content',codeExplanation:'HTTP 206 — server poskytuje jen část požadovaného obsahu.',
    photo:labPreviewUrl('EXP-001'),icon:'🍫',latest:'v5.0',labHref:'/laborator/exp-001',
    specs:['EXP-001','Porce: ½ koláče (orientačně 250 g)','Poslední upečená verze: v5.0','Jiná verze na dotaz','Receptura zatím Experimental'],
    agent:'Pět iterací prokázalo, že výsledný koláč lze opakovaně nalézt. Stabilní vydání zatím nalezeno nebylo.'
  },
  {
    slug:'honey-lemon',name:'Medovo-citronový',category:'cake',intro:'Medovo-citronový laboratorní experiment.',
    description:'Citronový koláč s medem, ovesnou moukou a skyrem. Verze v4.0 přinesla lepší strukturu, citronová chuť ale ještě není tak výrazná, jak by si laboratoř přála.',
    code:202,status:'Accepted',codeExplanation:'HTTP 202 — požadavek byl přijat, ale jeho zpracování nemusí být dokončeno.',
    photo:labPreviewUrl('EXP-002'),icon:'🍋',latest:'v4.0',labHref:'/laborator/exp-002',
    specs:['EXP-002','Porce: ½ koláče (orientačně 250 g)','Poslední upečená verze: v4.0','Jiná verze na dotaz','Receptura zatím Experimental'],
    agent:'Citron byl ke spolupráci vyzván. Jeho odpověď byla zaznamenána jako nedostatečně výrazná.'
  },
  {
    slug:'jahodovo-vanilkovy',name:'Jahodovo-vanilkový',category:'cake',intro:'Vanilkový základ s jahodovou vrstvou.',
    description:'Jahodovo-vanilkový koláč, jehož druhá verze získala výborné chuťové hodnocení. Výzkum struktury jahodové vrstvy však pokračuje.',
    code:200,status:'OK',codeExplanation:'HTTP 200 — požadavek byl úspěšně zpracován.',
    photo:labPreviewUrl('EXP-003'),icon:'🍓',latest:'v2.0',labHref:'/laborator/exp-003',
    specs:['EXP-003','Porce: ½ koláče (orientačně 250 g)','Poslední upečená verze: v2.0','Jiná verze na dotaz','Chuť v2.0 hodnocena 10/10; stále Experimental'],
    agent:'Chuťové oddělení udělilo deset bodů z deseti. Konstrukční oddělení nadále požaduje dodatečné testy.'
  },
  {
    slug:'bananovo-arasidovy',name:'Banánovo-arašídový',category:'cake',intro:'Banán, arašídové máslo a tvaroh.',
    description:'Výzkumná řada s cílem zvýraznit banán a arašídy a potlačit chuť mouky. U druhé verze se podařilo zlepšit moučnou chuť, ale banán stále potřebuje posílit.',
    code:203,status:'Non-Authoritative Information',codeExplanation:'HTTP 203 — odpověď obsahuje informace upravené zprostředkujícím prvkem.',
    photo:labPreviewUrl('EXP-004'),icon:'🍌',latest:'v2.0',labHref:'/laborator/exp-004',
    specs:['EXP-004','Porce: ½ koláče (orientačně 250 g)','Poslední upečená verze: v2.0','Jiná verze na dotaz','Receptura zatím Experimental'],
    agent:'Banán byl přítomen. Oddělení senzoriky jej však v zápisu označilo za neochotného spolupracovníka.'
  },
  {
    slug:'pomerancovo-mandarinkovy',name:'Pomerančovo-mandarinkový',category:'cake',intro:'Krupicový upside-down citrusový experiment.',
    description:'Výzkumný citrusový koláč. Dosavadní dvě verze byly chuťově neúspěšné kvůli výrazné hořkosti. Tato položka je archivní koncept, nikoli doporučení ke konzumaci.',
    code:422,status:'Unprocessable Content',codeExplanation:'HTTP 422 — server rozumí požadavku, ale nemůže zpracovat jeho obsah.',
    photo:labPreviewUrl('EXP-005'),icon:'🍊',latest:'v2.0',labHref:'/laborator/exp-005',
    specs:['EXP-005','Porce: ½ koláče (orientačně 250 g)','Poslední upečená verze: v2.0','Jiná verze na dotaz','Chuťově neúspěšný vývojový prototyp'],
    agent:'Citrusy byly vyhodnoceny jako mimořádně iniciativní. Oddělení hořkosti slaví překročení všech limitů.'
  },
  {
    slug:'jablecno-hruskovy',name:'Jablečno-hruškový',category:'cake',intro:'Ovocný tvarohový koláč s jablky a hruškou.',
    description:'První prototyp byl upečen 24. prosince 2026. Drží tvar a má zlatavý povrch; chuťové hodnocení zatím nebylo zaznamenáno.',
    code:201,status:'Created',codeExplanation:'HTTP 201 — požadavek vytvořil nový prostředek.',
    photo:labPreviewUrl('EXP-008'),icon:'🍎',latest:'v1.0',labHref:'/laborator/exp-008',
    specs:['EXP-008','Porce: ½ koláče (orientačně 250 g)','Poslední upečená verze: v1.0','Jiná verze na dotaz','Chuťové hodnocení čeká'],
    agent:'Produkt byl vytvořen. Chuťová komise dosud neoznámila termín jednání.'
  },
  {
    slug:'hrnek-404',name:'Hrnek Pekárna 404',category:'merch',intro:'Laboratorní hrnek ve dvou barvách.',
    description:'Keramický hrnek s měděným motivem našeho ozubeného loga. Navržen v tmavé a pergamenové variantě. Na webu jsou dvě vizualizace barevných variant; nejde o fotografie vyrobeného předmětu.',
    code:418,status:"I'm a teapot",codeExplanation:"HTTP 418 — žertovný kód „I'm a teapot“: server je konvice a odmítá připravovat kávu.",
    photo:'/shop/mug/dark_mug.jpeg',gallery:[{src:'/shop/mug/dark_mug.jpeg',label:'Tmavá varianta'},{src:'/shop/mug/light_mug.jpeg',label:'Pergamenová varianta'}],icon:'☕',specs:['Objem: 340 ml','Šířka: 9 cm · výška: 7,7 cm','Tmavé dřevo #392117','Pergamen #EBD3AA','Vizuální koncept; výroba nepotvrzena'],
    agent:'Oddělení nápojů nadále odmítá rozhodnout, zda se jedná o nádobu na kávu, nebo čaj.'
  },
  {
    slug:'laboratorni-receptar',name:'Laboratorní receptář 404',category:'merch',intro:'Vlastní recepty. Vlastní experimenty. Vlastní poznámky.',
    description:'Osobní laboratorní deník pro zapisování vlastních receptů: ingrediencí, gramáží, postupů, teplot, času, chuti, textury a plánovaných změn. Nejde o hotovou kuchařku s recepty Pekárny 404.',
    code:422,status:'Unprocessable Content',codeExplanation:'HTTP 422 — server požadavku rozumí, ale nedokáže zpracovat jeho obsah.',
    photo:'/shop/notebook/cover.jpeg',gallery:[{src:'/shop/notebook/cover.jpeg',label:'Obálka laboratorního receptáře'},{src:'/shop/notebook/inside.jpeg',label:'Vnitřní stránky receptáře'}],icon:'📖',specs:['Formát: 20 × 15 cm','Formuláře pro vlastní recepty','Design kožené obálky a pergamenových stránek','Počet stran a provedení zatím neurčeny'],
    agent:'Prázdná stránka je dosud jediným výsledkem, který splnil všechny interní normy.'
  },
  {
    slug:'darkovy-set',name:'Dárkový set Pekárny 404',category:'gift',intro:'Vyberte koláč a k němu hrnek, nebo receptář.',
    description:'Dárková sada v laboratorním stylu: půlka vybraného experimentálního koláče a jeden doplněk. Jako doplněk lze zvolit výhradně hrnek, nebo laboratorní receptář. Samostatně lze vybrat světlou nebo tmavou krabičku a při výběru hrnku také jeho barvu. V setu je vždy poslední upečená verze zvoleného koláče. Konfigurátor slouží pouze k ukázce; koláč na fotografii je ilustrační.',
    code:409,status:'Conflict',codeExplanation:'HTTP 409 — požadavek je v konfliktu s aktuálním stavem cílového zdroje.',
    photo:'/shop/gift-set/light_mug.jpeg',gallery:[{src:'/shop/gift-set/light_mug.jpeg',label:'Světlá krabice s hrnkem'},{src:'/shop/gift-set/dark-mug.jpeg',label:'Tmavá krabice s hrnkem'},{src:'/shop/gift-set/light_notebook.jpeg',label:'Světlá krabice s receptářem'},{src:'/shop/gift-set/dark_notebook.jpeg',label:'Tmavá krabice s receptářem'}],icon:'🎁',choices:true,specs:['½ koláče (orientačně 250 g; poslední upečená verze)','1 doplněk: hrnek / laboratorní receptář','Světlá nebo tmavá dárková krabička','U hrnku dvě barevné varianty','Koláč na fotografii pouze ilustrační','Pouze ilustrační konfigurátor; bez objednávky'],
    agent:'Obchodní oddělení potvrzuje, že systém bez objednávek dosud nezaznamenal jedinou reklamaci.'
  },
  {
    slug:'darkovy-sek',name:'Dárkový šek 404',category:'gift',intro:'Poukaz na jeden experimentální koláč.',
    description:'Pergamenový dárkový certifikát s měděnými prvky Pekárny 404. V katalogu pouze jako grafický koncept: skutečná platnost, podmínky vydání ani uplatnění nebyly stanoveny.',
    code:402,status:'Payment Required',codeExplanation:'HTTP 402 — rezervovaný stavový kód bez standardizovaného obecného použití.',
    photo:'/shop/voucher/voucher.jpeg',gallery:[{src:'/shop/voucher/voucher.jpeg',label:'Dárkový šek'},{src:'/shop/voucher/voucher_detail.jpeg',label:'Detail dárkového šeku'}],icon:'🎟️',specs:['Grafický návrh na jeden experimentální koláč','Pergamenový design','Není platný ani uplatnitelný','Případné podmínky teprve ke stanovení'],
    agent:'Držitel šeku získává nezpochybnitelné právo předložit šek. Ostatní podmínky jsou předmětem jednání.'
  }
];

export const categoryLabels: Record<ShopCategory,string> = {cake:'Koláče',merch:'Merch',gift:'Dárky'};
// Polovina koláče je katalogová porce. ~250 g je orientační
// hodnota při původní cílové navážce ~500 g před pečením, nikoli garantovaná hmotnost.
export const shopCakes = shopProducts.filter((product) => product.category === 'cake');
