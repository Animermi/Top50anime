// ==================== DATOS DEL RANKING ====================
// Aquí pones tus datos. Por ahora hay un ejemplo.
// Luego lo reemplazas con tu ranking real.
const ranking = [
  {
    rank: 1,
    franchise: "Mob Psycho 100",
    points: 2723,
    anilistId: 21507
  },
  {
    rank: 2,
    franchise: "March comes in like a lion",
    points: 2646,
    anilistId: 21366
  },
  {
    rank: 3,
    franchise: "Frieren: Beyond Journey’s End",
    points: 2299,
    anilistId: 154587
  }
  // Agrega más entradas aquí...
];

// ==================== FUNCIONES ====================
function showSection(section) {
  document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  
  document.getElementById(section).style.display = 'block';
  event.target.classList.add('active');
}

async function getAnimeData(anilistId) {
  const query = `
    query ($id: Int) {
      Media(id: $id, type: ANIME) {
        id
        idMal
        siteUrl
        description
        coverImage { large }
        title { english romaji }
      }
    }
  `;

  const response = await fetch('https://graphql.anilist.co', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { id: anilistId } })
  });

  const data = await response.json();
  return data.data.Media;
}

async function renderList(containerId, list) {
  const container = document.getElementById(containerId);
  container.innerHTML = '<p>Cargando...</p>';

  let html = '';

  for (const item of list) {
    try {
      const anime = await getAnimeData(item.anilistId);
      const title = anime.title.english || anime.title.romaji;
      const malUrl = anime.idMal ? `https://myanimelist.net/anime/${anime.idMal}` : '#';
      const description = anime.description 
        ? anime.description.replace(/<[^>]*>/g, '').substring(0, 300) + '...' 
        : 'Sin descripción disponible.';

      html += `
        <div class="anime-card">
          <img src="${anime.coverImage.large}" alt="${title}">
          <div class="anime-info">
            <h2>#${item.rank} ${item.franchise}</h2>
            <div class="points">${item.points} puntos</div>
            <div class="description">${description}</div>
            <div class="links">
              <a href="${anime.siteUrl}" target="_blank">AniList</a>
              <a href="${malUrl}" target="_blank">MyAnimeList</a>
            </div>
          </div>
        </div>
      `;
    } catch (e) {
      html += `<div class="anime-card"><p>Error cargando ${item.franchise}</p></div>`;
    }
  }

  container.innerHTML = html;
}

// Cargar al inicio
window.onload = function() {
  const top50 = ranking.slice(0, 50).reverse(); // ← Esto invierte el orden (50 → 1)
  renderList('top50', top50);
  renderList('full', ranking);
};
