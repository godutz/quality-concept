// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const projectRedirects = Object.fromEntries(
  [
    ['darwin', 'darwin'], ['kohe', 'kohe'], ['better-qa', 'better-qa'], ['stables', 'stables'],
    ['sentosa', 'sentosa'], ['thomsons', 'thomsons'], ['riverbed', 'riverbed'], ['sig', 'sig'],
    ['national-instruments', 'national-instruments'], ['kohe-urban', 'kohe-urban'],
    ['smart-dental', 'smart-dental'], ['revine-2', 'revine'], ['bombardier', 'bombardier'],
    ['casa-particulara-1', 'casa-particulara-1'], ['casa-particulara-2', 'casa-particulara-2'],
    ['casa-particulara-3', 'casa-particulara-3'], ['casa-particulara-4', 'casa-particulara-4'],
    ['casa-5-fa', 'casa-5-fa'], ['apartament', 'apartament'], ['apartament-2', 'apartament-2'],
  ].map(([from, to]) => [`/${from}`, `/proiecte/${to}/`]),
);

export default defineConfig({
  site: 'https://quality-concept.ro',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: {
    responsiveStyles: true,
  },
  redirects: {
    ...projectRedirects,
    '/proiecte-comerciale': '/proiecte/comerciale/',
    '/proiecte-rezidential': '/proiecte/rezidentiale/',
    '/mobila-bucatarie': '/blog/mobila-bucatarie/',
    '/mobilier-de-bucatarie-la-comanda': '/blog/mobilier-de-bucatarie-la-comanda/',
    '/work': '/proces/',
    ...Object.fromEntries(
      ['1-consultare-initiala', '2-propunere-si-aprobare', '3-proiectare-detaliata-si-vizualizare-3d',
       '4-ofertare-si-contractare', '5-executia', '6-livrare-si-montaj'].map((s) => [`/work/${s}`, '/proces/']),
    ),
    '/category/architecture': '/blog/',
    '/category/interio': '/blog/',
  },
});
