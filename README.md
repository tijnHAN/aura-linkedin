# AURA LinkedIn – Murder Mystery Website

Nep-LinkedIn omgeving voor de AURA murder mystery escape room.
Twee profielen: **Elias van der Meer** (CTO) en **Marco Leone** (CEO).

---

## Projectstructuur

```
aura-linkedin/
├── index.html        ← Hoofd HTML, layout en navigatiestructuur
├── css/
│   └── style.css     ← Alle stijlen (LinkedIn look & feel)
└── js/
    ├── data.js       ← Alle content: teksten, namen, statistieken
    └── app.js        ← Navigatielogica en post-renderer
```

---

## Lokaal draaien

Geen build-stap nodig. Open index.html in een browser, of start een lokale server:

```bash
# Python 3
python -m http.server 8080

# Node (npx)
npx serve .
```

Ga daarna naar http://localhost:8080

---

## Hosten (publiek toegankelijk)

### Netlify Drop (snelst, gratis)
1. Ga naar https://app.netlify.com/drop
2. Sleep de hele map aura-linkedin/ op de pagina
3. Netlify geeft direct een publieke URL

### GitHub Pages
1. Zet de map in een GitHub repository
2. Ga naar Settings > Pages > Branch: main > map: / (root)
3. Na ~1 minuut live op https://<gebruikersnaam>.github.io/<reponaam>

---

## Inhoud aanpassen

Alle teksten staan in js/data.js — je hoeft nooit andere bestanden aan te raken:

- PROFILES.elias / PROFILES.marco: naam, functietitel, connecties, weergaven
- POSTS.elias / POSTS.marco: posttekst (bodyHTML), hashtags, aantal likes, reactie-icoontjes

