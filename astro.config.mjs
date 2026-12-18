// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFileSync } from 'node:fs';

const projectRedirects = Object.fromEntries(
  [
    ['darwin', 'darwin'], ['kohe', 'kohe'], ['better-qa', 'better-qa'], ['stables', 'stables'],
    ['sentosa', 'sentosa'], ['thomsons', 'thomsons'], ['riverbed', 'riverbed'], ['sig', 'sig'],
    ['national-instruments', 'national-instruments'], ['kohe-urban', 'kohe-urban'],
    ['smart-dental', 'smart-dental'], ['revine-2', 'rewine'], ['bombardier', 'bombardier'],
    ['casa-particulara-1', 'casa-particulara-1'], ['casa-particulara-2', 'casa-particulara-2'],
    ['casa-particulara-3', 'casa-particulara-3'], ['casa-particulara-4', 'casa-particulara-4'],
    ['casa-5-fa', 'casa-5-fa'], ['apartament', 'apartament'], ['apartament-2', 'apartament-2'],
  ].map(([from, to]) => [`/${from}`, `/proiecte/${to}/`]),
);

const redirects = {
  ...projectRedirects,
  '/proiecte/revine': '/proiecte/rewine/',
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
};

/** Static builds turn `redirects` into meta-refresh pages; this also writes real 301 rules
 *  for hosts that read `_redirects` (Netlify, Cloudflare Pages). */
const redirectsFile = {
  name: 'pal-art-redirects',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const lines = Object.entries(redirects).flatMap(([from, to]) => [`${from} ${to} 301`, `${from}/ ${to} 301`]);
      writeFileSync(new URL('_redirects', dir), lines.join('\n') + '\n');
      // Pre-launch: block crawlers unless PUBLIC_INDEXABLE=true (see README)
      if (process.env.PUBLIC_INDEXABLE !== 'true') {
        writeFileSync(new URL('robots.txt', dir), 'User-agent: *\nDisallow: /\n');
        writeFileSync(new URL('_headers', dir), '/*\n  X-Robots-Tag: noindex, nofollow\n');
      }
    },
  },
};

export default defineConfig({
  build: { inlineStylesheets: 'always' },
  site: 'https://www.quality-concept.ro',
  trailingSlash: 'always',
  integrations: [sitemap(), redirectsFile],
  image: {
    responsiveStyles: true,
  },
  redirects,
});
