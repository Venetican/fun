# Carbonara per due

Statická, mobile-first pozvánka na carbonara večeři. Web nepoužívá framework ani build krok a je připravený pro GitHub Pages.

## Lokální spuštění

Otevři `index.html` přímo v prohlížeči nebo spusť jednoduchý statický server:

```bash
python3 -m http.server 8000
```

Potom otevři `http://localhost:8000`.

## GitHub Pages

1. Nahraj repozitář na GitHub.
2. V `Settings → Pages` zvol `Deploy from a branch`.
3. Vyber větev `main` a složku `/ (root)`.

Stránka používá pouze relativní cesty, takže funguje i jako projektová Pages adresa `https://uzivatel.github.io/nazev-repozitare/`.

Finální tlačítko vede na `https://calendly.com/daniel-srp/30min`.

## Struktura

- `index.html` — obsah a sémantická struktura
- `assets/css/styles.css` — responzivní vizuální systém a animace
- `assets/js/script.js` — interakce, canvas a scroll efekty
- `assets/images/carbonara-universe.png` — originální hero vizuál

Stránka obsahuje `noindex` a `nofollow`, aby nebyla aktivně nabízena vyhledávačům. Nejde však o ochranu přístupu; veřejná GitHub Pages adresa zůstává veřejná.
