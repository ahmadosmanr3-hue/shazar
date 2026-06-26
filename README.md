# SHAZAR — Premium Clothing Brand

A luxury, minimalist landing page built with **React**, **Vite**, and **Tailwind CSS**.

## Features

- Dark luxury theme with coffee/mocha accents
- Playfair Display (headings) + Inter (body)
- Fully responsive product grid (1 → 2 → 4 columns)
- Multilingual: English, Kurdish (Sorani), Arabic
- RTL/LTR support with logical CSS properties (`ps-`, `pe-`, `start-`, `end-`, `ms-`, `me-`)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── i18n/
│   ├── LanguageContext.jsx   # dir/lang state + document updates
│   └── translations.js       # EN / CKB / AR copy + product data
└── components/
    ├── Navbar.jsx
    ├── Hero.jsx
    ├── ProductGrid.jsx
    ├── ProductCard.jsx
    ├── LanguageSwitcher.jsx
    └── Footer.jsx
```

## Next.js Migration

Copy `src/i18n/` and `src/components/` into your Next.js `app/` or `components/` folder. Wrap your layout with `LanguageProvider` and import `index.css` styles (or merge Tailwind config colors/fonts).
