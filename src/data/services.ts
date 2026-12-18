/**
 * Service landing pages, each targeting one search intent (see seo-backlog in README).
 * Only verifiable facts: projects listed here are real portfolio entries.
 */
export interface Faq { q: string; a: string }
export interface Service {
  slug: string;
  /** short label for menus and cards */
  label: string;
  /** <title> without brand suffix */
  seoTitle: string;
  description: string;
  eyebrow: string;
  /** H1, may contain <em> and <br /> */
  h1: string;
  intro: string;
  body: string[];
  includes: string[];
  materialsNote: string;
  projects: string[];
  /** slug of the project whose cover is used as hero */
  hero: string;
  /** optional 1-based image index inside the hero project's gallery (defaults to its cover) */
  heroIndex?: number;
  faq: Faq[];
}

const commonFaq: Record<string, Faq> = {
  avans: { q: 'Cum se plătește o comandă?', a: 'După aprobarea proiectului și a ofertei semnăm un contract cu costurile finale, termenele și specificațiile tehnice. Producția începe după achitarea unui avans de 40% din valoarea comenzii.' },
  zona: { q: 'Unde lucrați?', a: 'Atelierul și echipa de montaj sunt în Cluj-Napoca. Lucrăm în tot județul Cluj; pentru proiecte din alte județe discutăm de la caz la caz.' },
  pret: { q: 'Cât costă?', a: 'Prețul depinde de dimensiuni, materiale, feronerie și complexitatea execuției, de aceea nu lucrăm cu prețuri de catalog. După o primă discuție și măsurători primiți o ofertă detaliată, pe care o puteți ajusta înainte de contract.' },
};

const all: Service[] = [
  {
    slug: 'mobila-bucatarie-cluj',
    label: 'Mobilă de bucătărie',
    seoTitle: 'Mobilă de bucătărie la comandă în Cluj',
    description: 'Bucătării pe colț, cu insulă sau liniare, din PAL, MDF vopsit sau furnir, cu feronerie Blum. Măsurăm, proiectăm 3D, producem și montăm în Cluj.',
    eyebrow: 'Bucătării la comandă · Cluj',
    h1: 'Mobilă de bucătărie<br />la comandă, <em>în Cluj.</em>',
    intro: 'Bucătării proiectate pe dimensiunile reale ale spațiului, produse în atelierul nostru din Cluj-Napoca și montate de aceeași echipă care le-a gândit.',
    body: [
      'O bucătărie bună pornește de la felul în care gătiți și trăiți: unde stă frigiderul, câtă suprafață de lucru vă trebuie, cum se deschid sertarele lângă plită. Pornim de la măsurători și o discuție despre obiceiurile casei, apoi propunem un plan și o vizualizare 3D înainte de orice cost de producție.',
      'Lucrăm cu fronturi din MDF vopsit sau frezat, PAL melaminat, furnir de stejar, blaturi din quarț, Corian sau compozit Rauvisio și feronerie Blum cu închidere lină. Mânerele tip gola, insulele, nișele iluminate și placările cu sticlă se execută pe măsură, nu din module standard.',
    ],
    includes: ['Bucătării pe colț, cu insulă sau liniare', 'Măsurători și proiect 3D', 'Fronturi MDF vopsit, frezat sau furnir', 'Blaturi din quarț, Corian, compozit', 'Insule, cămări, nișe iluminate', 'Montaj și reglaje finale'],
    materialsNote: 'MDF vopsit · Stejar furniruit · PAL melaminat · Quarț · Corian · Rauvisio · Sticlă vopsită · Feronerie Blum',
    projects: ['casa-particulara-1', 'apartament-3', 'casa-particulara-2', 'apartament-2', 'casa-particulara-3', 'sentosa', 'national-instruments'],
    hero: 'casa-particulara-1',
    faq: [
      { q: 'Faceți și proiectul bucătăriei sau doar execuția?', a: 'Ambele. Putem lucra după proiectul arhitectului dumneavoastră sau putem face noi proiectul complet, cu vizualizare 3D, înainte de execuție.' },
      { q: 'Ce blaturi recomandați?', a: 'Depinde de utilizare și buget. Quarțul este rezistent și ușor de întreținut, Corianul permite chiuvete integrate fără îmbinări vizibile, iar compozitele de tip Rauvisio sunt o alternativă mai ușoară. Vă arătăm mostre înainte de alegere.' },
      commonFaq.pret,
      commonFaq.avans,
      commonFaq.zona,
    ],
  },
  {
    slug: 'mobila-living-cluj',
    label: 'Mobilă de living',
    seoTitle: 'Mobilă living la comandă în Cluj',
    description: 'Comode TV, biblioteci, pereți de living cu riflaj și iluminare integrată, făcute pe dimensiunile camerei. Proiect 3D, execuție în atelier și montaj în Cluj.',
    eyebrow: 'Mobilă de living · Cluj',
    h1: 'Mobilă de living<br /><em>pe măsura camerei.</em>',
    intro: 'Comode TV, biblioteci suspendate sau încastrate, pereți placați cu riflaj și corpuri cu iluminare integrată, proiectate pe dimensiunile reale ale living-ului.',
    body: [
      'Living-ul este camera în care mobilierul se vede cel mai mult, așa că îl gândim ca pe un întreg: peretele TV, biblioteca, zona de dining și lumina lucrează împreună. Pornim de la măsurători și de la felul în care folosiți camera, apoi vedeți propunerea în 3D înainte de producție.',
      'Am realizat biblioteci suspendate din stejar furniruit, biblioteci decorative încastrate, placări de perete cu riflaj și sursă de lumină inclusă, mese și colțare de dining făcute pe măsură. Fronturile pot fi din MDF vopsit sau frezat, furnir de stejar ori PAL melaminat.',
    ],
    includes: ['Comode și pereți TV', 'Biblioteci suspendate sau încastrate', 'Placări de perete cu riflaj', 'Iluminare LED ambientală integrată', 'Mese și colțare de dining la comandă', 'Montaj și reglaje'],
    materialsNote: 'Stejar furniruit · MDF vopsit și frezat · Riflaj · PAL melaminat · Sticlă · LED ambiental',
    projects: ['casa-particulara-2', 'casa-particulara-1', 'apartament-3', 'casa-particulara-3', 'apartament', 'casa-particulara-4', 'casa-5-fa'],
    hero: 'casa-particulara-2',
    heroIndex: 10,
    faq: [
      { q: 'Ce pot comanda pentru living?', a: 'Comode și pereți TV, biblioteci suspendate sau încastrate, placări de perete cu riflaj, corpuri cu iluminare integrată, mese și colțare de dining. Toate sunt făcute pe dimensiunile camerei.' },
      { q: 'Se poate integra iluminarea în mobilier?', a: 'Da. Montăm profile LED în nișe, rafturi și placări de perete, ca lumină ambientală. Le stabilim din etapa de proiect, ca traseele electrice să fie pregătite.' },
      commonFaq.pret,
      commonFaq.avans,
      commonFaq.zona,
    ],
  },
  {
    slug: 'mobilier-clinica-cabinet-medical',
    label: 'Mobilier pentru clinici',
    seoTitle: 'Mobilier cabinet medical și stomatologic, Cluj',
    description: 'Recepții, mobilier de cabinet din MDF vopsit și blaturi Kerrock cu chiuvete sudate, ușor de igienizat. Exemplu: clinica Smart Dental din Cluj. Cere o ofertă.',
    eyebrow: 'Mobilier comercial · Clinici',
    h1: 'Mobilier pentru clinici<br />și <em>cabinete stomatologice.</em>',
    intro: 'Recepții, mobilier de cabinet și zone de sterilizare pentru clinici medicale și stomatologice: suprafețe ușor de igienizat, fără îmbinări în care să se adune murdăria.',
    body: [
      'Într-un cabinet medical mobilierul trebuie să fie ușor de curățat, rezistent la dezinfectanți și organizat pentru fluxul de lucru al medicului. Pentru Smart Dental am realizat zona de recepție placată cu piatră naturală și mobilier din MDF vopsit cu blaturi Kerrock și chiuvete sudate, fără îmbinări vizibile.',
      'Lucrăm după proiectul arhitectului clinicii sau propunem noi soluția, cu feronerie Blum cu închidere lină și materiale alese pentru zonele umede. Planificăm execuția și montajul împreună cu ceilalți constructori, ca spațiul să poată fi deschis la termen.',
    ],
    includes: ['Recepții și zone de așteptare', 'Mobilier de cabinet și dulapuri de instrumentar', 'Blaturi Kerrock cu chiuvete sudate', 'Zone de sterilizare', 'Feronerie Blum cu închidere lină', 'Execuție după proiectul clinicii'],
    materialsNote: 'Kerrock · MDF vopsit · Piatră naturală · Quarț · HPL · Feronerie Blum',
    projects: ['smart-dental', 'thomsons', 'sentosa', 'national-instruments'],
    hero: 'smart-dental',
    faq: [
      { q: 'De ce Kerrock pentru blaturile din cabinet?', a: 'Kerrock este un material compact (solid surface) care se poate termoforma și suda, așa că blatul și chiuveta devin o singură piesă, fără rosturi. Se curăță și se dezinfectează ușor.' },
      { q: 'Ați mai lucrat pentru clinici?', a: 'Da, de exemplu pentru clinica Smart Dental: recepție placată cu piatră naturală, mobilier din MDF vopsit, blaturi Kerrock cu chiuvete sudate și feronerie Blum.' },
      commonFaq.avans,
      commonFaq.zona,
    ],
  },
  {
    slug: 'dressing-la-comanda-cluj',
    label: 'Dressinguri și dulapuri',
    seoTitle: 'Dressing la comandă în Cluj, cu uși glisante',
    description: 'Dressinguri deschise, cu uși glisante, mascate sau tip oblon, pe măsură până la tavan. Măsurători în Cluj, proiect 3D, execuție în atelier și montaj.',
    eyebrow: 'Dressinguri la comandă · Cluj',
    h1: 'Dressinguri și dulapuri<br /><em>pe măsura spațiului.</em>',
    intro: 'Dressinguri, dulapuri de hol și de dormitor gândite pentru fiecare centimetru disponibil, de la nișe sub pantă până la pereți întregi cu uși mascate.',
    body: [
      'Un dressing făcut la comandă folosește tot volumul camerei: compartimentăm după hainele și obiectele pe care le aveți, nu după un modul de catalog. Stabilim împreună înălțimile, sertarele, barele și zonele pentru încălțăminte, apoi vedeți totul în 3D.',
      'Fronturile pot fi din PAL melaminat, MDF vopsit, riflaj sau sticlă, cu uși culisante, batante, mascate în perete sau tip oblon. Adăugăm iluminare LED integrată și feronerie cu închidere lină, iar montajul îl face echipa noastră.',
    ],
    includes: ['Măsurători la fața locului', 'Compartimentare personalizată și 3D', 'Uși culisante, batante, mascate sau tip oblon', 'Riflaj, MDF vopsit, sticlă', 'Iluminare LED integrată', 'Montaj și reglaje'],
    materialsNote: 'PAL melaminat · MDF vopsit · Riflaj · Sticlă · Stejar furniruit · Feronerie cu închidere lină',
    projects: ['casa-particulara-3', 'casa-particulara-2', 'sig', 'apartament-2', 'casa-particulara-1', 'apartament'],
    hero: 'casa-particulara-3',
    heroIndex: 8,
    faq: [
      { q: 'Se poate face un dressing într-o nișă sau sub pantă?', a: 'Da. Pentru că lucrăm pe măsură, adaptăm corpurile la pereți strâmbi, nișe, mansarde și spații sub pantă, după măsurătorile făcute la fața locului.' },
      { q: 'Ce tipuri de uși puteți face?', a: 'Uși culisante (inclusiv cu sticlă și ramă subțire), batante, mascate în perete, cu riflaj sau tip oblon. Le alegem în funcție de spațiul din fața dulapului și de stilul camerei.' },
      commonFaq.pret,
      commonFaq.avans,
      commonFaq.zona,
    ],
  },
  {
    slug: 'mobilier-birouri-cluj',
    label: 'Mobilier pentru birouri',
    seoTitle: 'Mobilier birouri la comandă Cluj',
    description: 'Am mobilat birourile Bombardier, National Instruments, Riverbed și Darwin. Recepții, open space, săli de ședință, phonebooth-uri și bucătării de birou, în Cluj.',
    eyebrow: 'Mobilier comercial · Birouri',
    h1: 'Mobilier pentru birouri,<br /><em>executat la comandă.</em>',
    intro: 'Recepții, open space-uri, săli de ședință, phonebooth-uri și bucătării de birou pentru companii precum Bombardier, National Instruments, Thomsons sau Darwin.',
    body: [
      'Un birou bine mobilat spune ceva despre brand încă de la recepție. Executăm după proiectul arhitectului sau al echipei de design interior și venim cu soluții tehnice acolo unde desenul are nevoie de ele: structuri metalice, sticlă riglată, Kerrock termoformat, plăci fonoabsorbante.',
      'Pentru proiectele comerciale contează termenele și coordonarea cu ceilalți constructori. Producem în atelierul propriu, ceea ce ne permite să controlăm calitatea fiecărei piese și să planificăm montajul în etape, astfel încât biroul să poată funcționa cât mai repede.',
    ],
    includes: ['Recepții (Kerrock, quarț, piatră, stejar)', 'Mobilier open space și săli de ședință', 'Phonebooth-uri și banchete tapițate', 'Placări de perete, riflaje, separatoare din sticlă', 'Bucătării de birou', 'Execuție după proiect de arhitectură'],
    materialsNote: 'Kerrock · Quarț · HPL · Stejar furniruit · Sticlă riglată · Structuri metalice · Plută · Tonbeton',
    projects: ['darwin', 'lieve', 'better-qa', 'stables', 'sentosa', 'thomsons', 'riverbed', 'sig', 'national-instruments', 'bombardier'],
    hero: 'darwin',
    faq: [
      { q: 'Lucrați după proiectul arhitectului nostru?', a: 'Da, majoritatea proiectelor comerciale le executăm după proiectul arhitectului sau al designerului de interior. Venim cu detaliere tehnică și propuneri de materiale acolo unde e nevoie.' },
      { q: 'Pentru ce companii ați lucrat?', a: 'Printre clienții noștri se numără Bombardier, National Instruments, Thomsons, Riverbed, SIG, Sentosa, Stables, Better QA, Darwin și LIEVE. Proiectele sunt prezentate în portofoliu, cu fotografii din spațiile finalizate.' },
      { q: 'Puteți monta în afara programului de lucru?', a: 'Planificăm montajul împreună cu clientul și cu ceilalți constructori, în etape, ca să afectăm cât mai puțin activitatea. Detaliile se stabilesc în contract.' },
      commonFaq.avans,
      commonFaq.zona,
    ],
  },
  {
    slug: 'mobilier-horeca-cluj',
    label: 'Mobilier HoReCa',
    seoTitle: 'Mobilier HoReCa la comandă Cluj: cafenele, restaurante',
    description: 'Baruri, tejghele, banchete tapițate și mobilier pentru cafenele și restaurante, produse în Cluj pentru KOHE, KOHE Urban și ReWine. Cere ofertă pentru local.',
    eyebrow: 'Mobilier comercial · HoReCa',
    h1: 'Mobilier HoReCa<br />pentru locuri <em>cu personalitate.</em>',
    intro: 'Baruri, tejghele, banchete și mobilier pentru cafenele, bistrouri și restaurante: piese unicat, gândite să reziste unui flux mare de oameni.',
    body: [
      'Într-o cafenea sau un restaurant mobilierul lucrează din greu: tejgheaua trebuie să fie frumoasă, dar și ușor de curățat, banchetele confortabile și rezistente, iar barul gândit pentru fluxul echipei. Pornim de la conceptul localului și de la felul în care se servește.',
      'Pentru KOHE am executat mobilier din stejar furniruit cu încadramente metalice și sticlă riglată, o tejghea cu blat din quarț și fațadă din corten și un bar din lemn recuperat vechi de 100 de ani. Pentru KOHE Urban am adaptat același limbaj unui spațiu compact.',
    ],
    includes: ['Baruri și tejghele', 'Banchete și mobilier tapițat', 'Rafturi și display-uri', 'Placări de perete și riflaje', 'Materiale rezistente la trafic intens', 'Execuție după conceptul localului'],
    materialsNote: 'Stejar furniruit · Lemn recuperat · Corten · Quarț · Structuri metalice · Sticlă riglată',
    projects: ['kohe', 'kohe-urban', 'rewine', 'smart-dental'],
    hero: 'kohe',
    faq: [
      { q: 'Puteți face piese unicat pentru local?', a: 'Da, toate piesele sunt executate la comandă. Pentru KOHE, de exemplu, am realizat un bar din lemn recuperat de 100 de ani și o tejghea cu fațadă din corten.' },
      { q: 'Ce materiale rezistă cel mai bine în HoReCa?', a: 'Blaturile din quarț și Kerrock, furnirul lăcuit corespunzător, metalul și tapițeriile pentru uz comercial. Recomandăm materialele în funcție de zona în care stă fiecare piesă.' },
      commonFaq.pret,
      commonFaq.avans,
      commonFaq.zona,
    ],
  },
  {
    slug: 'amenajari-interioare-cluj',
    label: 'Amenajări interioare',
    seoTitle: 'Amenajări interioare Cluj, de la proiect la montaj',
    description: 'Pornim de la proiectul de design și livrăm mobilierul montat, fără intermediari: design interior, randări 3D și mobilier produs în atelierul nostru din Cluj.',
    eyebrow: 'Design interior · Rezidențial',
    h1: 'Amenajări interioare,<br /><em>de la schiță la montaj.</em>',
    intro: 'Pentru case și apartamente facem tot drumul: design interior și randări 3D, mobilier executat în atelierul propriu și montaj, cu o singură echipă responsabilă.',
    body: [
      'Spre deosebire de un studio de design obișnuit, avem controlul întregului proces. Proiectăm spațiul, alegem împreună materialele, transpunem propunerea în vizualizări 3D și apoi producem mobilierul în atelierul nostru din Cluj-Napoca. Ce vedeți în randare este ce se montează.',
      'Amenajăm bucătării, living-uri, dormitoare, dressinguri, holuri și băi, cu piese care se potrivesc între ele: biblioteci încastrate, placări de perete cu riflaj sau sticlă, iluminare ambientală integrată și mobilier tapițat realizat pe măsură.',
    ],
    includes: ['Consultanță și concept', 'Randări 3D și detaliere tehnică', 'Alegerea materialelor și finisajelor', 'Mobilier la comandă pentru toată casa', 'Placări de perete și iluminare integrată', 'Montaj și predare'],
    materialsNote: 'Stejar furniruit · MDF vopsit și frezat · Riflaj · Sticlă vopsită · Quarț · Tapițerii · LED ambiental',
    projects: ['casa-particulara-2', 'apartament', 'casa-particulara-1', 'apartament-2', 'apartament-3', 'casa-particulara-3', 'casa-particulara-4', 'casa-5-fa'],
    hero: 'apartament',
    faq: [
      { q: 'Faceți și designul interior?', a: 'Da. Oferim consultanță în proiectare, concept, randări 3D și detaliere tehnică, iar apoi executăm și montăm mobilierul. Putem lucra și după proiectul unui designer ales de dumneavoastră.' },
      { q: 'Care sunt etapele unei amenajări?', a: 'Consultare inițială, propunere și aprobare, proiectare detaliată și 3D, ofertare și contractare, execuție în atelier, apoi livrare și montaj. Fiecare etapă e descrisă pe pagina Proces.' },
      commonFaq.pret,
      commonFaq.avans,
      commonFaq.zona,
    ],
  },
];

const order = ['mobila-bucatarie-cluj', 'mobila-living-cluj', 'dressing-la-comanda-cluj', 'mobilier-birouri-cluj', 'mobilier-horeca-cluj', 'mobilier-clinica-cabinet-medical', 'amenajari-interioare-cluj'];
export const services: Service[] = order.map((slug) => all.find((x) => x.slug === slug)!);
export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
