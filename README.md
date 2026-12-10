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
- `src/scripts/motion.ts` – animațiile (smooth scroll, reveal, parallax, cursor)

### Adăugarea unui proiect nou

1. Creează folderul `src/assets/projects/<slug>/` cu pozele numite `01.jpg`, `02.jpg`, ...
2. Adaugă o intrare în `projects` din `src/data/projects.ts` (setează `cover` = numărul pozei de copertă).

## Formular de contact

Setează `PUBLIC_FORM_ENDPOINT` (ex. un endpoint Formspree) în variabilele de mediu ale hostingului.
Fără el, formularul deschide clientul de email cu mesajul precompletat către office.palart@gmail.com.

## Redirect-uri

Vechile adrese WordPress (`/darwin/`, `/proiecte-comerciale/`, `/work/...` etc.) redirecționează către noile pagini (vezi `astro.config.mjs`).
