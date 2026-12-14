// ==================== DATOS DEL RANKING ====================
const ranking = [
  { rank: 1, franchise: "Mob Psycho 100", points: 2723, anilistId: 21507 },
  { rank: 2, franchise: "March comes in like a lion", points: 2646, anilistId: 21366 },
  { rank: 3, franchise: "Frieren: Beyond Journey’s End", points: 2299, anilistId: 154587 },
  { rank: 4, franchise: "Vinland Saga", points: 2261, anilistId: 101348 },
  { rank: 5, franchise: "Orb: On the Movements of the Earth", points: 2045, anilistId: 151514 },
  { rank: 6, franchise: "Sonny Boy", points: 1814, anilistId: 132126 },
  { rank: 7, franchise: "Kaguya-sama: Love is War", points: 1756, anilistId: 101921 },
  { rank: 8, franchise: "Made in Abyss", points: 1734, anilistId: 97986 },
  { rank: 9, franchise: "The Apothecary Diaries", points: 1727, anilistId: 161645 },
  { rank: 10, franchise: "Journal with Witch", points: 1666, anilistId: 177385 },
  { rank: 11, franchise: "BOCCHI THE ROCK!", points: 1619, anilistId: 130003 },
  { rank: 12, franchise: "A Silent Voice", points: 1576, anilistId: 20954 },
  { rank: 13, franchise: "A Place Further Than the Universe", points: 1515, anilistId: 99426 },
  { rank: 14, franchise: "Sound! Euphonium", points: 1455, anilistId: 100178 },
  { rank: 15, franchise: "Land of the Lustrous", points: 1443, anilistId: 98707 },
  { rank: 16, franchise: "LOOK BACK", points: 1434, anilistId: 174788 },
  { rank: 17, franchise: "Re:ZERO", points: 1403, anilistId: 21355 },
  { rank: 18, franchise: "Showa Genroku Rakugo Shinju", points: 1333, anilistId: 20972 },
  { rank: 19, franchise: "Mushoku Tensei", points: 1300, anilistId: 108465 },
  { rank: 20, franchise: "Girls' Last Tour", points: 1284, anilistId: 99420 },
  { rank: 21, franchise: "Monogatari Series", points: 1215, anilistId: 21400 },
  { rank: 22, franchise: "Chainsaw Man", points: 1211, anilistId: 127230 },
  { rank: 23, franchise: "ODDTAXI", points: 1211, anilistId: 128547 },
  { rank: 24, franchise: "86 EIGHTY-SIX", points: 1180, anilistId: 116589 },
  { rank: 25, franchise: "Delicious in Dungeon", points: 1151, anilistId: 153518 },
  { rank: 26, franchise: "KONOSUBA", points: 1139, anilistId: 21202 },
  { rank: 27, franchise: "Cyberpunk: Edgerunners", points: 1125, anilistId: 120377 },
  { rank: 28, franchise: "Umamusume", points: 1124, anilistId: 172420 },
  { rank: 29, franchise: "My Dress-Up Darling", points: 1003, anilistId: 132405 },
  { rank: 30, franchise: "Your Name.", points: 982, anilistId: 21519 },
  { rank: 31, franchise: "Devilman Crybaby", points: 971, anilistId: 98460 },
  { rank: 32, franchise: "PLUTO", points: 969, anilistId: 99088 },
  { rank: 33, franchise: "JoJo's Bizarre Adventure", points: 943, anilistId: 21450 },
  { rank: 34, franchise: "Ranking of Kings", points: 934, anilistId: 113717 },
  { rank: 35, franchise: "Laid-Back Camp", points: 931, anilistId: 98444 },
  { rank: 36, franchise: "Violet Evergarden", points: 889, anilistId: 21827 },
  { rank: 37, franchise: "Fruits Basket", points: 879, anilistId: 105334 },
  { rank: 38, franchise: "The Dangers in My Heart", points: 867, anilistId: 153152 },
  { rank: 39, franchise: "Tengoku Daimakyo", points: 855, anilistId: 155783 },
  { rank: 40, franchise: "100 METERS", points: 854, anilistId: 177687 },
  { rank: 41, franchise: "Miss Kobayashi's Dragon Maid", points: 817, anilistId: 21776 },
  { rank: 42, franchise: "The Heike Story", points: 805, anilistId: 138714 },
  { rank: 43, franchise: "Attack on Titan", points: 796, anilistId: 20958 },
  { rank: 44, franchise: "Jujutsu Kaisen", points: 783, anilistId: 113415 },
  { rank: 45, franchise: "OSHI NO KO", points: 740, anilistId: 150672 },
  { rank: 46, franchise: "Jaadugar: A Witch in Mongolia", points: 740, anilistId: 190569 },
  { rank: 47, franchise: "Little Witch Academia (TV)", points: 734, anilistId: 21858 },
  { rank: 48, franchise: "Keep Your Hands Off Eizouken!", points: 721, anilistId: 109298 },
  { rank: 49, franchise: "SHOSHIMIN", points: 719, anilistId: 173295 },
  { rank: 50, franchise: "Revue Starlight", points: 716, anilistId: 98658 },
  { rank: 51, franchise: "Dr. STONE", points: 713, anilistId: 105333 },
  { rank: 52, franchise: "ZOMBIE LAND SAGA", points: 702, anilistId: 103871 },
  { rank: 53, franchise: "Mobile Suit Gundam", points: 663, anilistId: 139274 },
  { rank: 54, franchise: "Fate", points: 646, anilistId: 166617 },
  { rank: 55, franchise: "Medalist", points: 642, anilistId: 165171 },
  { rank: 56, franchise: "One Piece", points: 640, anilistId: 182469 },
  { rank: 57, franchise: "Takopi's Original Sin", points: 640, anilistId: 185407 },
  { rank: 58, franchise: "SSSS.Gridman / Dynazenon", points: 635, anilistId: 99424 },
  { rank: 59, franchise: "Makeine: Too Many Losing Heroines!", points: 631, anilistId: 171457 },
  { rank: 60, franchise: "Tatami Galaxy", points: 623, anilistId: 97917 },
  { rank: 61, franchise: "Demon Slayer", points: 620, anilistId: 101922 },
  { rank: 62, franchise: "NIPPON SANGOKU: The Three Nations of the Crimson Sun", points: 595, anilistId: 206914 },
  { rank: 63, franchise: "Rascal Does Not Dream", points: 593, anilistId: 101291 },
  { rank: 64, franchise: "DAN DA DAN", points: 590, anilistId: 171018 },
  { rank: 65, franchise: "My Hero Academia", points: 579, anilistId: 21459 },
  { rank: 66, franchise: "You and I Are Polar Opposites", points: 563, anilistId: 184951 },
  { rank: 67, franchise: "Botan Kamiina Fully Blossoms When Drunk", points: 559, anilistId: 187869 },
  { rank: 68, franchise: "Girls Band Cry", points: 558, anilistId: 164212 },
  { rank: 69, franchise: "Steins;Gate 0", points: 555, anilistId: 21127 },
  { rank: 70, franchise: "Dororo", points: 549, anilistId: 101347 },
  { rank: 71, franchise: "Apocalypse Hotel", points: 506, anilistId: 180675 },
  { rank: 72, franchise: "Skip and Loafer", points: 493, anilistId: 141911 },
  { rank: 73, franchise: "A Hundred Scenes of AWAJIMA", points: 485, anilistId: 177501 },
  { rank: 74, franchise: "Summer Time Rendering", points: 470, anilistId: 129201 },
  { rank: 75, franchise: "THE FIRST SLAM DUNK", points: 466, anilistId: 128207 },
  { rank: 76, franchise: "Call of the Night", points: 461, anilistId: 141391 },
  { rank: 77, franchise: "Run with the Wind", points: 458, anilistId: 101903 },
  { rank: 78, franchise: "Evangelion", points: 447, anilistId: 3786 },
  { rank: 79, franchise: "Akebi’s Sailor Uniform", points: 446, anilistId: 131548 },
  { rank: 80, franchise: "Hi Score Girl", points: 438, anilistId: 20574 },
  { rank: 81, franchise: "In This Corner of the World", points: 421, anilistId: 15227 },
  { rank: 82, franchise: "BEASTARS", points: 410, anilistId: 107660 },
  { rank: 83, franchise: "Days with My Stepsister", points: 403, anilistId: 152681 },
  { rank: 84, franchise: "Golden Kamuy", points: 402, anilistId: 99699 },
  { rank: 85, franchise: "CITY THE ANIMATION", points: 385, anilistId: 181841 },
  { rank: 86, franchise: "ERASED", points: 383, anilistId: 21234 },
  { rank: 87, franchise: "DEAD DEAD DEMONS DEDEDEDE DESTRUCTION", points: 368, anilistId: 177697 },
  { rank: 88, franchise: "The Ancient Magus' Bride", points: 368, anilistId: 98436 },
  { rank: 89, franchise: "Do It Yourself!!", points: 362, anilistId: 131516 },
  { rank: 90, franchise: "Witch Hat Atelier", points: 362, anilistId: 147105 },
  { rank: 91, franchise: "Link Click", points: 362, anilistId: 126403 },
  { rank: 92, franchise: "ONIMAI: I'm Now Your Sister!", points: 362, anilistId: 147864 },
  { rank: 93, franchise: "The Ramparts of Ice", points: 362, anilistId: 186497 },
  { rank: 94, franchise: "Ruri Rocks", points: 359, anilistId: 180929 },
  { rank: 95, franchise: "Ascendance of a Bookworm", points: 353, anilistId: 108268 },
  { rank: 96, franchise: "Bloom Into You", points: 345, anilistId: 101573 },
  { rank: 97, franchise: "The Summer Hikaru Died", points: 339, anilistId: 177689 },
  { rank: 98, franchise: "BANANA FISH", points: 337, anilistId: 100388 },
  { rank: 99, franchise: "Asobi Asobase - workshop of fun -", points: 336, anilistId: 101001 },
  { rank: 100, franchise: "HINAMATSURI", points: 336, anilistId: 100077 },
  { rank: 101, franchise: "ON-GAKU: OUR SOUND", points: 328, anilistId: 111944 },
  { rank: 102, franchise: "Vivy -Fluorite Eye's Song-", points: 319, anilistId: 128546 },
  { rank: 103, franchise: "Dorohedoro", points: 318, anilistId: 105228 },
  { rank: 104, franchise: "The Disastrous Life of Saiki K.", points: 315, anilistId: 21804 },
  { rank: 105, franchise: "Goodbye, Lara", points: 312, anilistId: 177637 },
  { rank: 106, franchise: "Assassination Classroom Second Season", points: 309, anilistId: 21170 },
  { rank: 107, franchise: "Gintama", points: 306, anilistId: 114129 },
  { rank: 108, franchise: "Inu-Oh", points: 305, anilistId: 109928 },
  { rank: 109, franchise: "Cosmic Princess Kaguya!", points: 305, anilistId: 201903 },
  { rank: 110, franchise: "Precure", points: 302, anilistId: 100661 },
  { rank: 111, franchise: "THE GHOST IN THE SHELL", points: 298, anilistId: 177699 },
  { rank: 112, franchise: "Grand Blue Dreaming", points: 291, anilistId: 100922 },
  { rank: 113, franchise: "Wotakoi: Love is Hard for Otaku", points: 291, anilistId: 99578 },
  { rank: 114, franchise: "Bungo Stray Dogs", points: 287, anilistId: 21311 },
  { rank: 115, franchise: "Children of the Sea", points: 284, anilistId: 103221 },
  { rank: 116, franchise: "Megalobox", points: 284, anilistId: 100298 },
  { rank: 117, franchise: "Kakushigoto", points: 284, anilistId: 113311 },
  { rank: 118, franchise: "Saga of Tanya the Evil", points: 283, anilistId: 21613 },
  { rank: 119, franchise: "Pretty Boy Detective Club", points: 282, anilistId: 113428 },
  { rank: 120, franchise: "Welcome to Demon School! Iruma-kun", points: 282, anilistId: 107693 },
  { rank: 121, franchise: "The 100 Girlfriends Who Really, Really, Really, Really, REALLY Love You", points: 278, anilistId: 162694 },
  { rank: 122, franchise: "FLIP FLAPPERS", points: 270, anilistId: 21714 },
  { rank: 123, franchise: "Lupin III", points: 268, anilistId: 110413 },
  { rank: 124, franchise: "Kubikiri Cycle: The Blue Savant and the Nonsense User", points: 264, anilistId: 21803 },
  { rank: 125, franchise: "Dance Dance Danseur", points: 260, anilistId: 132171 },
  { rank: 126, franchise: "Teasing Master Takagi-san", points: 260, anilistId: 99468 },
  { rank: 127, franchise: "Lycoris Recoil", points: 259, anilistId: 143270 },
  { rank: 128, franchise: "Stars Align", points: 258, anilistId: 104052 },
  { rank: 129, franchise: "I Want to Eat Your Pancreas", points: 258, anilistId: 99750 },
  { rank: 130, franchise: "Great Pretender", points: 256, anilistId: 110349 },
  { rank: 131, franchise: "The Colors Within", points: 254, anilistId: 158166 },
  { rank: 132, franchise: "SPY x FAMILY", points: 254, anilistId: 140960 },
  { rank: 133, franchise: "Love Live!", points: 253, anilistId: 114979 },
  { rank: 134, franchise: "After the Rain", points: 252, anilistId: 98385 },
  { rank: 135, franchise: "ACCA: 13-Territory Inspection Dept.", points: 250, anilistId: 21823 },
  { rank: 136, franchise: "Chihayafuru 3", points: 250, anilistId: 101215 },
  { rank: 137, franchise: "To Be Hero X", points: 247, anilistId: 156092 },
  { rank: 138, franchise: "Kageki Shojo!!", points: 246, anilistId: 125446 },
  { rank: 139, franchise: "HAIKYU!!", points: 246, anilistId: 21698 },
  { rank: 140, franchise: "Tsukigakirei", points: 233, anilistId: 98202 },
  { rank: 141, franchise: "BanG Dream!", points: 233, anilistId: 101633 },
  { rank: 142, franchise: "The Fragrant Flower Blooms With Dignity", points: 232, anilistId: 181444 },
  { rank: 143, franchise: "ReLIFE", points: 224, anilistId: 21049 },
  { rank: 144, franchise: "91 Days", points: 223, anilistId: 21711 },
  { rank: 145, franchise: "The Elusive Samurai", points: 223, anilistId: 162896 },
  { rank: 146, franchise: "Legend of the Galactic Heroes", points: 223, anilistId: 20628 },
  { rank: 147, franchise: "WONDER EGG PRIORITY", points: 222, anilistId: 124845 },
  { rank: 148, franchise: "False Memory (2026)", points: 222, anilistId: 141953 },
  { rank: 149, franchise: "given", points: 219, anilistId: 108430 },
  { rank: 150, franchise: "Fire Force", points: 219, anilistId: 105310 },
  { rank: 151, franchise: "Fool Night", points: 214, anilistId: 213457 },
  { rank: 152, franchise: "Wandering Witch: The Journey of Elaina", points: 213, anilistId: 112609 },
  { rank: 153, franchise: "Doukyuusei -Classmates-", points: 210, anilistId: 21096 },
  { rank: 154, franchise: "The Great Passage", points: 202, anilistId: 21703 },
  { rank: 155, franchise: "The Promised Neverland", points: 201, anilistId: 101759 },
  { rank: 156, franchise: "Welcome to the Ballroom", points: 200, anilistId: 98005 },
  { rank: 157, franchise: "Aoashi", points: 194, anilistId: 134732 },
  { rank: 158, franchise: "Wistoria: Wand and Sword", points: 192, anilistId: 174576 },
  { rank: 159, franchise: "To Your Eternity", points: 191, anilistId: 114535 },
  { rank: 160, franchise: "Sarazanmai", points: 190, anilistId: 101261 },
  { rank: 161, franchise: "The Boy and the Heron", points: 185, anilistId: 109979 },
  { rank: 162, franchise: "Josee, the Tiger and the Fish", points: 184, anilistId: 113596 },
  { rank: 163, franchise: "Mononoke", points: 181, anilistId: 151117 },
  { rank: 164, franchise: "SHADOWS HOUSE", points: 181, anilistId: 125038 },
  { rank: 165, franchise: "The Quintessential Quintuplets", points: 178, anilistId: 103572 },
  { rank: 166, franchise: "The Eminence in Shadow", points: 174, anilistId: 130298 },
  { rank: 167, franchise: "YATAGARASU: The Raven Does Not Choose Its Master", points: 174, anilistId: 170503 },
  { rank: 168, franchise: "Black Clover", points: 173, anilistId: 97940 },
  { rank: 169, franchise: "NEEDY GIRL OVERDOSE", points: 170, anilistId: 202102 },
  { rank: 170, franchise: "DRIFTERS", points: 169, anilistId: 21123 },
  { rank: 171, franchise: "No Game, No Life Zero", points: 164, anilistId: 21875 },
  { rank: 172, franchise: "Blue Period", points: 164, anilistId: 128705 },
  { rank: 173, franchise: "Undead Unluck", points: 163, anilistId: 154116 },
  { rank: 174, franchise: "DECA-DENCE", points: 162, anilistId: 110353 },
  { rank: 175, franchise: "mono", points: 162, anilistId: 176246 },
  { rank: 176, franchise: "Akudama Drive", points: 162, anilistId: 116566 },
  { rank: 177, franchise: "Shangri-La Frontier", points: 161, anilistId: 151970 },
  { rank: 178, franchise: "Draw This, Then Die!", points: 161, anilistId: 188525 },
  { rank: 179, franchise: "A Japanese Boy Who Draws", points: 158, anilistId: 116354 },
  { rank: 180, franchise: "Kono Oto Tomare!: Sounds of Life", points: 157, anilistId: 103302 },
  { rank: 181, franchise: "Carole & Tuesday", points: 156, anilistId: 101281 },
  { rank: 182, franchise: "Blue Giant", points: 155, anilistId: 140499 },
  { rank: 183, franchise: "That Time I Got Reincarnated as a Slime", points: 152, anilistId: 101280 },
  { rank: 184, franchise: "Gushing Over Magical Girls", points: 152, anilistId: 162780 },
  { rank: 185, franchise: "INUYASHIKI LAST HERO", points: 151, anilistId: 97922 },
  { rank: 186, franchise: "BLEACH: Thousand-Year Blood War", points: 149, anilistId: 116674 },
  { rank: 187, franchise: "Puella Magi Madoka Magica the Movie -Walpurgisnacht: Rising-", points: 148, anilistId: 133007 },
  { rank: 188, franchise: "Secrets of the Silent Witch", points: 140, anilistId: 179966 },
  { rank: 189, franchise: "Yuri!!! on ICE", points: 139, anilistId: 21709 },
  { rank: 190, franchise: "Toilet-bound Hanako-kun", points: 138, anilistId: 108463 },
  { rank: 191, franchise: "Super Cub", points: 137, anilistId: 113418 },
  { rank: 192, franchise: "Encouragement of Climb", points: 137, anilistId: 131182 },
  { rank: 193, franchise: "BLUE LOCK", points: 134, anilistId: 137822 },
  { rank: 194, franchise: "Descending Stories: Showa Genroku Rakugo Shinju", points: 133, anilistId: 21733 },
  { rank: 195, franchise: "Promare", points: 132, anilistId: 99425 },
  { rank: 196, franchise: "SANDA", points: 130, anilistId: 179302 },
  { rank: 197, franchise: "The Rising of the Shield Hero", points: 129, anilistId: 99263 },
  { rank: 198, franchise: "Sentenced to Be a Hero", points: 128, anilistId: 167152 },
  { rank: 199, franchise: "Scum's Wish", points: 126, anilistId: 21701 },
  { rank: 200, franchise: "NEW GAME!", points: 124, anilistId: 21455 }
];

// ==================== VARIABLES ====================
let fullListLoaded = false;
const CACHE_KEY = 'animeRankingCache_v1';

// ==================== FUNCIONES ====================
function showSection(section) {
  document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  
  document.getElementById(section).style.display = 'block';
  event.target.classList.add('active');

  if (section === 'full' && !fullListLoaded) {
    fullListLoaded = true;
    renderList('full', ranking);
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getCache() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    return cached ? JSON.parse(cached) : {};
  } catch {
    return {};
  }
}

function saveCache(cache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (e) {
    console.warn('No se pudo guardar en caché', e);
  }
}

async function getAnimeData(anilistId) {
  const cache = getCache();
  if (cache[anilistId]) {
    return cache[anilistId];
  }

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

  for (let i = 0; i < 3; i++) {
    try {
      const response = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables: { id: anilistId } })
      });

      if (response.status === 429) {
        await sleep(2500);
        continue;
      }

      const data = await response.json();
      if (data.data && data.data.Media) {
        const media = data.data.Media;
        cache[anilistId] = media;
        saveCache(cache);
        return media;
      }
    } catch (e) {
      if (i === 2) throw e;
      await sleep(1200);
    }
  }
  throw new Error('Failed');
}

async function renderList(containerId, list) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  for (const item of list) {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `<p>Cargando ${item.franchise}...</p>`;
    container.appendChild(card);

    try {
      const anime = await getAnimeData(item.anilistId);
      const title = anime.title.english || anime.title.romaji;
      const malUrl = anime.idMal ? `https://myanimelist.net/anime/${anime.idMal}` : '#';
      const description = anime.description 
        ? anime.description.replace(/<[^>]*>/g, '').substring(0, 300) + '...' 
        : 'Sin descripción disponible.';

      card.innerHTML = `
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
      `;
    } catch (e) {
      card.innerHTML = `<p>Error cargando ${item.franchise}</p>`;
    }

    // Solo espera si no estaba en caché
    const cache = getCache();
    if (!cache[item.anilistId]) {
      await sleep(700);
    }
  }
}

// Cargar solo el Top 50 al inicio
window.onload = function() {
  const top50 = ranking.slice(0, 50).reverse();
  renderList('top50', top50);
};
