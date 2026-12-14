# Pal Art – quality-concept.ro

Site de portofoliu pentru atelierul de mobilier la comandă Pal Art (Cluj), construit cu [Astro](https://astro.build).

## Comenzi

```sh
npm install
npm run dev      # server local pe http://localhost:4321
npm run build    # site static în ./dist
npm run preview  # previzualizare build
```

## Structură

- `src/data/projects.ts` – lista proiectelor (titlu, categorie, descriere, servicii, imaginea de copertă)
- `src/assets/projects/<slug>/NN.jpg` – fotografiile fiecărui proiect (ordinea = numele fișierului)
- `src/data/site.ts` – date de contact, etape de lucru, testimoniale, servicii, materiale
- `src/content/blog/*.md` – articolele din Jurnal
- `src/content/legal/*.md` – politica de confidențialitate și termenii
- `src/data/services.ts` – paginile de servicii (`/mobila-bucatarie-cluj/` etc.): titlu SEO, meta, texte, proiecte, FAQ
- `src/scripts/motion.ts` – animațiile (smooth scroll, reveal pe imagini și titluri, parallax, header)

Designul urmează machetele din Figma Make „Portofoliu Pal Art” (Montserrat, paletă ink / paper / bronze).

Fonturile sunt în `public/fonts/`: Montserrat Variable, redus la diacriticele românești și la grosimile 200–700 (≈74 KB în loc de ≈220 KB), ca titlul din prima pagină să apară repede pe mobil. Se regenerează din `@fontsource-variable/montserrat` cu fontTools (`instancer` pe axa wght + `subset` pe Latin-1 și ĂăȘșȚțŞşŢţ).

### Adăugarea unui proiect nou

1. Creează folderul `src/assets/projects/<slug>/` cu pozele numite `01.jpg`, `02.jpg`, ...
2. Adaugă o intrare în `projects` din `src/data/projects.ts` (setează `cover` = numărul pozei de copertă).

## Formular de contact

Setează `PUBLIC_FORM_ENDPOINT` (ex. un endpoint Formspree) în variabilele de mediu ale hostingului.
Fără el, formularul deschide clientul de email cu mesajul precompletat către office.palart@gmail.com.

## Redirect-uri

Vechile adrese WordPress (`/darwin/`, `/proiecte-comerciale/`, `/work/...` etc.) redirecționează către noile pagini (vezi `astro.config.mjs`).
Build-ul static le face ca pagini meta-refresh și scrie în plus `dist/_redirects` cu reguli 301 reale (Netlify, Cloudflare Pages).
Pe alt hosting (Vercel, Apache) regulile trebuie copiate în configurația lui.

## SEO și GEO

**Înainte de lansare site-ul nu se indexează:** fără variabila `PUBLIC_INDEXABLE=true`, build-ul pune `noindex` pe toate paginile, `robots.txt` cu `Disallow: /` și antet `X-Robots-Tag: noindex`. La lansare setează `PUBLIC_INDEXABLE=true` în Cloudflare Pages (Settings → Variables) și refă deploy-ul.

**Hosting:** Cloudflare Pages, proiectul `quality-concept`. Ramura de producție este `main`: orice merge în `main` se publică automat pe https://quality-concept.pages.dev/. Celelalte ramuri primesc previzualizări separate. Build: `npm run build`, output `dist`, `NODE_VERSION=22.23.5`.


- Fiecare pagină are title, meta description, canonical, Open Graph și date structurate (`FurnitureStore` + `HomeAndConstructionBusiness`, `BreadcrumbList`, `Service`, `FAQPage`, `HowTo`, `BlogPosting`, `CreativeWork`).
- `public/robots.txt` permite explicit crawlerii de căutare și AI; `public/llms.txt` descrie firma și paginile principale.
- Planul complet de cuvinte cheie și backlog-ul sunt în planul SEO/GEO al proiectului (în afara repo-ului).

**Formularul de contact:** trimite JSON la `https://quality-concept.ro/pal-form-send.php` (pe hostingul Romarg, sursa în `server/pal-form-send.php`), care trimite emailul la office.palart@gmail.com cu Reply-To clientul, prin SMTP la Exim-ul local (localhost:25), pentru că `mail()`/sendmail e blocat pe contul de hosting. Fișierul se urcă manual din cPanel. În `.htaccess` de pe hosting, calea e exclusă din redirectul spre www. Se poate înlocui cu alt endpoint prin `PUBLIC_FORM_ENDPOINT`.

**WhatsApp:** butonul flotant duce la `site.whatsapp` din `src/data/site.ts` (Alina, +40 744 191 474).
