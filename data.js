/**
 * data.js
 * Alle content voor de AURA LinkedIn murder mystery website.
 * Pas hier teksten, namen en statistieken aan zonder de app-logica te hoeven aanraken.
 */

const PROFILES = {
  elias: {
    initials : 'EvdM',
    colorClass: 'av-green',
    color    : '#0a7d6a',
    name     : 'Elias van der Meer',
    headline : 'Co-founder & CTO bij AURA Technologies · Systemen die het leven begrijpen',
    location : 'Amsterdam, Noord-Holland, Nederland · 500+ connecties',
    company  : 'AURA Technologies',
    school   : 'Universiteit Utrecht',
    conn     : '512',
    views    : '1.284',
  },
  marco: {
    initials : 'ML',
    colorClass: 'av-blue',
    color    : '#0073b1',
    name     : 'Marco Leone',
    headline : 'CEO & Co-founder bij AURA Technologies · Schalen vanuit visie',
    location : 'Amsterdam, Noord-Holland, Nederland · 500+ connecties',
    company  : 'AURA Technologies',
    school   : 'Universiteit Utrecht',
    conn     : '739',
    views    : '2.071',
  },
};

const POSTS = {
  elias: {
    time    : '8 maanden geleden',
    title   : 'Vertrouwen in technologie',
    likes   : 187,
    reactions: [
      { bg: '#0073b1', emoji: '👍' },
      { bg: '#e06b1a', emoji: '❤️' },
      { bg: '#2d9a4f', emoji: '💡' },
    ],
    // HTML-string voor de post-inhoud (paragrafen, lijsten)
    bodyHTML: `
      <p>Mensen zijn vaak bang voor AI omdat ze denken dat technologie menselijke intuïtie vervangt.</p>
      <p>Ik denk juist dat AI menselijke beperkingen aanvult.</p>
      <p>Waarom zouden we blijven vertrouwen op stress, chaos en impulsieve beslissingen,
         terwijl systemen inmiddels patronen kunnen herkennen die wij zelf missen?</p>
      <p>Binnen AURA werken we al jaren aan technologie die niet alleen reageert, maar vooruitdenkt:</p>
      <ul>
        <li>routines herkennen,</li>
        <li>gezondheid monitoren,</li>
        <li>gedrag analyseren,</li>
        <li>risico's signaleren voordat mensen ze zelf zien.</li>
      </ul>
      <p>En eerlijk gezegd vertrouw ik daarin steeds vaker op systemen dan op menselijke aannames.</p>
      <p>Niet omdat mensen onbelangrijk zijn.<br>Maar omdat technologie simpelweg consistenter is.</p>
      <p>AI wordt vaak behandeld alsof het iets is waar we voorzichtig mee moeten zijn.</p>
      <p>Misschien moeten we het tegenovergestelde doen:<br>
         leren vertrouwen op systemen die ontworpen zijn om ons beter te laten functioneren.</p>
      <p>De toekomst wordt niet mens óf AI.</p>
      <p>De toekomst wordt mens mét AI.</p>
    `,
    tags: '#AI &nbsp;#SmartLiving &nbsp;#Innovation &nbsp;#HealthTech &nbsp;#DigitalTransformation &nbsp;#AURA',
  },

  marco: {
    time    : '4 maanden geleden',
    title   : 'Over keuzes in innovatie',
    likes   : 412,
    reactions: [
      { bg: '#0073b1', emoji: '👍' },
      { bg: '#e06b1a', emoji: '❤️' },
      { bg: '#8b5cf6', emoji: '🔥' },
    ],
    bodyHTML: `
      <p>Sommige beslissingen in business gaan niet meer over cijfers.</p>
      <p>Ze gaan over vertrouwen.</p>
      <p>De afgelopen maanden hebben we binnen AURA intensieve gesprekken gevoerd over de
         volgende fase van het bedrijf. Nieuwe investeringen, internationale uitbreiding en
         strategische keuzes die bepalend zijn voor de toekomst.</p>
      <p>Maar groei vraagt ook commitment.</p>
      <p>En soms merk je dat mensen die ooit exact dezelfde visie hadden, ineens beginnen te
         twijfelen zodra keuzes definitief worden.</p>
      <p>Ik heb altijd geloofd dat innovatie snelheid nodig heeft.<br>
         Dat je op bepaalde momenten moet durven tekenen, durven bewegen en durven loslaten.</p>
      <p>Te lang blijven hangen in controle kan ervoor zorgen dat kansen verdwijnen voordat je ze ziet.</p>
      <p>Toch merk ik dat niet iedereen daar hetzelfde in staat.</p>
      <p>Dat is frustrerend — niet omdat er discussie is, maar omdat stilstand in technologie
         uiteindelijk ook een keuze is.</p>
      <p>En meestal niet de juiste.</p>
    `,
    tags: '#Leadership &nbsp;#Innovation &nbsp;#AI &nbsp;#Entrepreneurship &nbsp;#FutureOfWork &nbsp;#AURA',
  },
};
