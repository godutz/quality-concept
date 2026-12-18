import type { ImageMetadata } from 'astro';

export type Category = 'comercial' | 'rezidential';

export interface Project {
  slug: string;
  title: string;
  /** Short, display-friendly name (no client initials code) */
  name: string;
  category: Category;
  type: string;
  lede: string;
  services: string[];
  /** 1-based index of the cover image inside the gallery */
  cover: number;
  /** Old WordPress URL, kept for redirects */
  legacy: string;
}

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/projects/*/*.jpg',
  { eager: true },
);

export function imagesFor(slug: string): ImageMetadata[] {
  return Object.entries(files)
    .filter(([path]) => path.includes(`/projects/${slug}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod]) => mod.default);
}

export function coverFor(p: Project): ImageMetadata {
  const imgs = imagesFor(p.slug);
  return imgs[p.cover - 1] ?? imgs[0];
}

export const categoryLabel: Record<Category, string> = {
  comercial: 'Comercial',
  rezidential: 'Rezidențial',
};

export const projects: Project[] = [
  {
    slug: 'darwin', title: 'Darwin', name: 'Darwin', category: 'comercial', type: 'Birouri',
    lede: 'Un spațiu de birouri definit de ritmul riflajelor și de separatoare din metal și sticlă riglată, care împart zonele fără să rupă lumina.',
    services: ['Execuție și montaj', 'Placare de perete cu elemente tip riflaj', 'Elemente delimitatoare de spațiu cu structură metalică și sticlă riglată', 'Banchetă tapițată custom made', 'Placări perete cu Tonbeton'],
    cover: 18, legacy: '/darwin/',
  },
  {
    slug: 'lieve', title: 'Showroom LIEVE', name: 'LIEVE', category: 'comercial', type: 'Birouri & showroom',
    lede: 'Placări din lemn, banchete curbe în albastru, perdele grele în verde și jardiniere integrate în mobilier, într-un birou-showroom cu design interior Studio Contextual.',
    services: ['Execuție și montaj', 'Banchete curbe tapițate cu jardiniere integrate', 'Placări de perete și nișe din lemn', 'Bucătărie de birou cu insulă și blat compozit', 'Recepție și mobilier de depozitare la comandă'],
    cover: 1, legacy: '',
  },
  {
    slug: 'kohe', title: 'KOHE', name: 'KOHE', category: 'comercial', type: 'Cafenea & bistro',
    lede: 'Stejar furniruit, corten și un bar din lemn recuperat vechi de 100 de ani. Piese unicat, gândite pentru un loc cu personalitate.',
    services: ['Execuție și montaj', 'Mobilier din stejar furniruit cu încadramente metalice și sticlă riglată', 'Tejghea cu blat din quarț și fațadă din corten (elemente unicat)', 'Bar din lemn recuperat de 100 de ani'],
    cover: 6, legacy: '/kohe/',
  },
  {
    slug: 'better-qa', title: 'Better QA', name: 'Better QA', category: 'comercial', type: 'Birouri',
    lede: 'Proiectat, executat și montat integral de echipa noastră: blaturi suspendate pe schelet metalic, un bar și o scară din lemn masiv de frasin.',
    services: ['Proiectare, execuție, montaj', 'Blaturi birou suspendate pe schelet metalic', 'Bar din lemn masiv', 'Masă cu placaj multistrat Linoleum Furniture Forbo', 'Scară din lemn masiv de frasin', 'Riflaje decorative din lemn masiv'],
    cover: 1, legacy: '/better-qa/',
  },
  {
    slug: 'stables', title: 'Stables', name: 'Stables', category: 'comercial', type: 'Birouri',
    lede: 'MDF vopsit cu mânere tip gola, tavan decorativ din plută și o masă cu blat de beton. Materiale sincere, puse în valoare de detalii precise.',
    services: ['Execuție și montaj', 'Rafturi decorative metalice', 'Mobilier din MDF vopsit cu mânere tip gola', 'Recepție din MDF vopsit cu blat compozit și elemente tapițate', 'Tavan decorativ din plută', 'Masă cu structură de lemn și blat de beton'],
    cover: 6, legacy: '/stables/',
  },
  {
    slug: 'sentosa', title: 'Sentosa', name: 'Sentosa', category: 'comercial', type: 'Birouri',
    lede: 'O recepție din stejar antichizat și inox gravat, iluminată cu LED, și pereți placați cu blind de stejar periat. Eleganță discretă, de la intrare.',
    services: ['Execuție și montaj', 'Uși culisante cu sticlă vopsită și ramă slim', 'Recepție din stejar antichizat albit și tablă din inox gravat, iluminată cu LED', 'Placare de perete cu blind de stejar periat și albit', 'Separator de spațiu din sticlă', 'Blat bucătărie din Corian'],
    cover: 6, legacy: '/sentosa/',
  },
  {
    slug: 'thomsons', title: 'Thomsons', name: 'Thomsons', category: 'comercial', type: 'Birouri',
    lede: 'O recepție sculpturală din Kerrock solid surface termoformat, gândită ca prima impresie a unui brand cu energie.',
    services: ['Execuție și montaj', 'Recepție din Kerrock solid surface termoformat', 'Mese placate cu HPL'],
    cover: 1, legacy: '/thomsons/',
  },
  {
    slug: 'riverbed', title: 'Riverbed', name: 'Riverbed', category: 'comercial', type: 'Birouri',
    lede: 'Ancadramente metalice, delimitări din sfoară și o recepție din plasă perforată iluminată cu LED: un birou cu textură și caracter.',
    services: ['Execuție și montaj', 'Mobilier cu ancadramente metalice', 'Delimitare de spațiu din sfoară', 'Elemente ornamentale din MDF vopsit', 'Perete placat cu sticlă, bibliotecă încorporată', 'Recepție din plasă perforată iluminată cu LED'],
    cover: 1, legacy: '/riverbed/',
  },
  {
    slug: 'sig', title: 'SIG', name: 'SIG', category: 'comercial', type: 'Birouri',
    lede: 'Placări de perete, dressinguri cu uși culisante și jardiniere realizate pe măsură, pentru un birou luminos și verde.',
    services: ['Execuție și montaj', 'Placări de perete cu PAL melaminat', 'Dressing cu uși culisante', 'Jardiniere custom made'],
    cover: 1, legacy: '/sig/',
  },
  {
    slug: 'national-instruments', title: 'National Instruments', name: 'National Instruments', category: 'comercial', type: 'Birouri',
    lede: 'Recepție placată cu quarț și metal, pereți HPL și o bucătărie de birou cu blat compozit Rauvisio.',
    services: ['Execuție și montaj', 'Recepție placată cu quarț și elemente metalice', 'Placare perete HPL', 'Bucătărie cu blat compozit Rauvisio și perete placat cu sticlă vopsită'],
    cover: 1, legacy: '/national-instruments/',
  },
  {
    slug: 'kohe-urban', title: 'KOHE Urban', name: 'KOHE Urban', category: 'comercial', type: 'Cafenea',
    lede: 'Stejar furniruit, riflaje decorative, quarț și structuri metalice: limbajul KOHE, adaptat unui spațiu urban compact.',
    services: ['Execuție și montaj', 'Mobilier din stejar furniruit', 'Elemente decorative tip riflaj', 'Blat de quarț', 'Structuri metalice decorative'],
    cover: 2, legacy: '/kohe-urban/',
  },
  {
    slug: 'smart-dental', title: 'Smart Dental', name: 'Smart Dental', category: 'comercial', type: 'Clinică',
    lede: 'Recepție placată cu piatră naturală, mobilier medical din MDF vopsit și blaturi Kerrock cu chiuvete sudate, fără îmbinări vizibile.',
    services: ['Execuție și montaj', 'Zonă de recepție placată cu piatră naturală', 'Mobilier din MDF vopsit, blat Kerrock și chiuvete sudate', 'Feronerie Blum soft close'],
    cover: 1, legacy: '/smart-dental/',
  },
  {
    slug: 'rewine', title: 'ReWine', name: 'ReWine', category: 'comercial', type: 'Restaurant',
    lede: 'Un interior cald, cu lemn, lumină joasă și mobilier executat pe măsură pentru ritmul unui restaurant.',
    services: ['Execuție și montaj', 'Zonă de recepție placată cu piatră naturală', 'Mobilier din MDF vopsit, blat Kerrock și chiuvete sudate', 'Feronerie Blum soft close'],
    cover: 4, legacy: '/revine-2/',
  },
  {
    slug: 'bombardier', title: 'Bombardier', name: 'Bombardier', category: 'comercial', type: 'Birouri',
    lede: 'Banchete tapițate și phonebooth-uri din PAL cu plăci fonoabsorbante, pentru concentrare în mijlocul unui birou deschis.',
    services: ['Execuție și montaj', 'Banchete tapițate', 'Phonebooth: structură din PAL cu plăci fonoabsorbante tapițate'],
    cover: 1, legacy: '/bombardier/',
  },
  {
    slug: 'casa-particulara-2', title: 'Casa 2 - TM', name: 'Casa TM', category: 'rezidential', type: 'Casă',
    lede: 'Riflaje, sticlă și lumină integrată în pereți. O casă în care fiecare corp de mobilier pare să fi fost acolo dintotdeauna.',
    services: ['Design, execuție și montaj', 'Elemente decorative tip riflaj', 'Mobilă bucătărie din MDF vopsit și blat de quarț', 'Placări perete cu sticlă', 'Placare de perete în zona living cu sursă de iluminat inclusă', 'Dulap dressing din PAL melaminat cu riflaj și uși mascate'],
    cover: 5, legacy: '/casa-particulara-2/',
  },
  {
    slug: 'apartament', title: 'Apartament 1 - ZS', name: 'Apartament ZS', category: 'rezidential', type: 'Apartament',
    lede: 'MDF frezat și vopsit, riflaje și piese tapițate realizate pe măsură, de la colțarul din dining până la patul din dormitor.',
    services: ['Design, execuție și montaj', 'Mobilier din MDF frezat și vopsit', 'Placări de perete tip riflaj', 'Masă și colțar zona dining custom made', 'Pat dormitor cu elemente tapițate custom made'],
    cover: 1, legacy: '/apartament/',
  },
  {
    slug: 'casa-particulara-1', title: 'Casa 1 - PA', name: 'Casa PA', category: 'rezidential', type: 'Casă',
    lede: 'Bibliotecă suspendată din stejar furniruit și o bucătărie cu insulă și blat de quarț, cu mânere tip gola.',
    services: ['Design, execuție și montaj', 'Bibliotecă suspendată din stejar furniruit', 'Dulap hol cu front din MDF vopsit și mânere frezate', 'Bucătărie cu insulă, blat de quarț și mânere tip gola', 'Fronturi din MDF vopsit'],
    cover: 5, legacy: '/casa-particulara-1/',
  },
  {
    slug: 'apartament-2', title: 'Apartament 2 - SO', name: 'Apartament SO', category: 'rezidential', type: 'Apartament',
    lede: 'Uși tip oblon, sticlă vopsită pictată manual și mobilier tapițat custom: un apartament cu un caracter jucăuș și foarte personal.',
    services: ['Design, execuție și montaj', 'Mobilier bucătărie și baie din MDF frezat și vopsit', 'Uși dulap dormitor tip oblon', 'Canapea și scaune de bar custom made', 'Elemente din sticlă vopsită pictate manual'],
    cover: 1, legacy: '/apartament-2/',
  },
  {
    slug: 'casa-particulara-3', title: 'Casa 3 - DA', name: 'Casa DA', category: 'rezidential', type: 'Casă',
    lede: 'O bibliotecă decorativă încastrată și o bucătărie din PAL și MDF vopsit, cu pereți placați cu sticlă.',
    services: ['Design, execuție și montaj', 'Bibliotecă decorativă încastrată', 'Mobilier de bucătărie din PAL și MDF vopsit', 'Placare de perete cu sticlă'],
    cover: 3, legacy: '/casa-particulara-3/',
  },
  {
    slug: 'casa-particulara-4', title: 'Casa 4 - BC', name: 'Casa BC', category: 'rezidential', type: 'Casă',
    lede: 'Tonuri închise, riflaje și iluminat ambiental cu LED, pentru un interior calm și sofisticat.',
    services: ['Design, execuție și montaj', 'Mobilier din PAL melaminat', 'Elemente decorative și placări de perete tip riflaj', 'Iluminat ambiental cu LED'],
    cover: 4, legacy: '/casa-particulara-4/',
  },
  {
    slug: 'casa-5-fa', title: 'Casa 5 - FA', name: 'Casa FA', category: 'rezidential', type: 'Casă',
    lede: 'Riflaj decorativ și placaj mulabil HPL în ramă de aluminiu: soluții tehnice curate, pentru forme moi.',
    services: ['Proiectare, execuție, montaj', 'Riflaj decorativ', 'Placaj mulabil HPL, ramă de aluminiu'],
    cover: 5, legacy: '/casa-5-fa/',
  },
  {
    slug: 'apartament-3', title: 'Apartament 3', name: 'Apartament 3', category: 'rezidential', type: 'Apartament',
    lede: 'Fronturi verzi frezate, cărămidă aparentă și lemn cald: o bucătărie cu insulă și banchetă tapițată, deschisă spre living.',
    services: ['Execuție și montaj', 'Mobilă de bucătărie din MDF frezat și vopsit', 'Insulă cu blat compozit și banchetă tapițată', 'Comodă TV suspendată cu iluminare LED și vitrină', 'Dulap dressing cu uși tip stejar', 'Mobilier hol cu riflaj și mobilier de baie'],
    cover: 1, legacy: '',
  },
];

export const featuredSlugs = ['darwin', 'kohe', 'casa-particulara-2', 'better-qa', 'sentosa', 'stables'];
