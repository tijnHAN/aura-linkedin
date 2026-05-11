/**
 * app.js
 * Navigatie en dynamisch renderen van posts voor de AURA LinkedIn website.
 */

/* ─────────────────────────────────────────────
   POST RENDERER
   Bouwt de HTML van een post-card op basis van
   een profiel-key ('elias' of 'marco').
───────────────────────────────────────────── */
function buildPostHTML(profileKey, showActivityLabel = false) {
  const profile = PROFILES[profileKey];
  const post    = POSTS[profileKey];

  // Reactie-icoontjes
  const reactionIcons = post.reactions
    .map(r => `<div class="r-icon" style="background:${r.bg};">${r.emoji}</div>`)
    .join('');

  const activityLabel = showActivityLabel
    ? '<div class="activity-label">Activiteit</div>'
    : '';

  return `
    ${activityLabel}
    <div class="post-header">
      <div class="av ${profile.colorClass}">${profile.initials}</div>
      <div class="post-meta">
        <div class="post-name">${profile.name}</div>
        <div class="post-title">${profile.headline}</div>
        <div class="post-time">${post.time}</div>
      </div>
    </div>

    <div class="post-body">
      <div class="post-body-title">${post.title}</div>
      ${post.bodyHTML}
      <div class="post-tags">${post.tags}</div>
    </div>

    <div class="post-reactions-bar">
      <div class="reaction-icons">${reactionIcons}</div>
      <span class="reaction-count">${post.likes} vind-ik-leuks</span>
    </div>
  `;
}

/* ─────────────────────────────────────────────
   NAVIGATIE
───────────────────────────────────────────── */
function clearAll() {
  // Verberg alle views
  document.getElementById('view-feed').style.display           = 'none';
  document.getElementById('view-profile-elias').style.display  = 'none';
  document.getElementById('view-profile-marco').style.display  = 'none';
  document.getElementById('sidebar-mini').classList.add('hidden');

  // Reset alle knoppen
  ['feed', 'elias', 'marco'].forEach(id => {
    document.getElementById('btn-' + id).classList.remove('active');
    document.getElementById('check-' + id).classList.add('hidden');
  });
}

function showFeed() {
  clearAll();
  document.getElementById('view-feed').style.display = 'block';
  document.getElementById('btn-feed').classList.add('active');
  document.getElementById('check-feed').classList.remove('hidden');
}

function showProfile(who) {
  clearAll();
  document.getElementById('view-profile-' + who).style.display = 'block';
  document.getElementById('btn-' + who).classList.add('active');
  document.getElementById('check-' + who).classList.remove('hidden');

  // Mini-profiel in de sidebar bijwerken
  const p   = PROFILES[who];
  const mini = document.getElementById('sidebar-mini');
  mini.classList.remove('hidden');

  const av = document.getElementById('mini-av');
  av.textContent       = p.initials;
  av.style.background  = p.color;

  document.getElementById('mini-name').textContent  = p.name;
  document.getElementById('mini-title').textContent = p.headline;
  document.getElementById('mini-conn').textContent  = p.conn;
  document.getElementById('mini-views').textContent = p.views;
}

/* ─────────────────────────────────────────────
   INITIALISATIE
   Render alle post-containers bij het laden
   van de pagina, dan start de feed-view.
───────────────────────────────────────────── */
function init() {
  // Feed posts (geen activity-label)
  document.getElementById('feed-post-elias').innerHTML = buildPostHTML('elias');
  document.getElementById('feed-post-marco').innerHTML = buildPostHTML('marco');

  // Profile posts (met activity-label)
  document.getElementById('profile-post-elias').innerHTML = buildPostHTML('elias', true);
  document.getElementById('profile-post-marco').innerHTML = buildPostHTML('marco', true);

  // Start in de feed
  showFeed();
}

document.addEventListener('DOMContentLoaded', init);
