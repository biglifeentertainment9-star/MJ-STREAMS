const movies = [
 {id:1,title:"The Last Mission",year:2025,genre:"Action",vj:"VJ Junior",rating:"8.4",art:"MISSION",glow:"#9b1722",description:"A determined hero faces one final mission. Demo catalogue entry; replace with a licensed title and authorized Luganda audio."},
 {id:2,title:"City of Secrets",year:2024,genre:"Thriller",vj:"VJ Emmy",rating:"8.1",art:"SECRETS",glow:"#4b273d",description:"A mystery unfolds in a city where every secret has a price. Demo catalogue entry."},
 {id:3,title:"Love in Kampala",year:2025,genre:"Romance",vj:"VJ Ice P",rating:"7.9",art:"LOVE",glow:"#8b3545",description:"A warm romantic story set against the energy of the city. Demo catalogue entry."},
 {id:4,title:"Laugh Out Loud",year:2023,genre:"Comedy",vj:"VJ Jingo",rating:"7.6",art:"LOL",glow:"#87551b",description:"A light-hearted comedy for movie night. Demo catalogue entry."},
 {id:5,title:"Dark Horizon",year:2024,genre:"Drama",vj:"VJ Ulio",rating:"8.2",art:"DARK",glow:"#283b52",description:"A family drama about choices, courage and second chances. Demo catalogue entry."},
 {id:6,title:"Beyond the Stars",year:2025,genre:"Sci-Fi",vj:"VJ Soul",rating:"8.5",art:"BEYOND",glow:"#253d78",description:"An adventure beyond the edge of the known world. Demo catalogue entry."},
 {id:7,title:"The Hidden Path",year:2022,genre:"Adventure",vj:"VJ Heavy Q",rating:"7.8",art:"PATH",glow:"#315b38",description:"A journey through danger and discovery. Demo catalogue entry."},
 {id:8,title:"Night Whispers",year:2024,genre:"Horror",vj:"VJ Shield",rating:"7.7",art:"NIGHT",glow:"#51314f",description:"A supernatural mystery for fans of suspense. Demo catalogue entry."}
];
const vjs = ["VJ Junior","VJ Emmy","VJ Ice P","VJ Jingo","VJ Ulio","VJ Soul","VJ Heavy Q","VJ Shield"];
const grid = document.getElementById("movieGrid");
const dialog = document.getElementById("movieDialog");
const dialogContent = document.getElementById("dialogContent");
let activeGenre = "All";
let searchTerm = "";

function renderMovies(){
  const filtered = movies.filter(m => (activeGenre==="All" || m.genre===activeGenre) &&
    (m.title.toLowerCase().includes(searchTerm) || m.vj.toLowerCase().includes(searchTerm) || m.genre.toLowerCase().includes(searchTerm)));
  grid.innerHTML = filtered.length ? filtered.map(m => `
    <article class="movie-card" data-id="${m.id}" tabindex="0" role="button" aria-label="View ${m.title}">
      <div class="poster" style="--poster-glow:${m.glow}"><div class="poster-art">${m.art}</div><span class="poster-label">M J STREAMS ORIGINAL STYLE</span></div>
      <div class="movie-info"><div class="movie-title">${m.title}</div><div class="movie-meta"><span>${m.year}</span><span>★ ${m.rating}</span><span>${m.genre}</span><span class="vj">${m.vj}</span></div></div>
    </article>`).join("") : '<p class="muted">No demo titles match your search. Try another keyword or genre.</p>';
}
function renderVJs(){
  document.getElementById("vjGrid").innerHTML = vjs.map(v => `<div class="vj-card"><div class="vj-avatar">${v.split(" ").map(x=>x[0]).join("")}</div><strong>${v}</strong><small>VJ collection coming soon</small></div>`).join("");
}
function openMovie(id){
 const m=movies.find(x=>x.id===Number(id)); if(!m)return;
 dialogContent.innerHTML=`<p class="eyebrow">MOVIE DETAILS · DEMO CONTENT</p><div class="dialog-poster">${m.art}</div><h2>${m.title}</h2><p class="movie-meta">${m.year} · ${m.genre} · ★ ${m.rating} · ${m.vj}</p><p class="dialog-copy">${m.description}</p><p class="dialog-copy">Playback will be enabled when an authorized movie file or licensed streaming source is connected.</p><a class="button button-red" href="#subscribe" id="dialogSubscribe">View subscription plans →</a>`;
 dialog.showModal();
}
grid.addEventListener("click",e=>{const card=e.target.closest(".movie-card");if(card)openMovie(card.dataset.id)});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("movie-card"))openMovie(e.target.dataset.id)});
document.getElementById("genreFilters").addEventListener("click",e=>{const b=e.target.closest("[data-genre]");if(!b)return;activeGenre=b.dataset.genre;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x===b));renderMovies()});
document.querySelectorAll("[data-pick-genre]").forEach(b=>b.addEventListener("click",()=>{activeGenre=b.dataset.pickGenre;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x.dataset.genre===activeGenre));document.getElementById("movies").scrollIntoView({behavior:"smooth"});renderMovies()}));
document.getElementById("searchButton").addEventListener("click",()=>{const p=document.getElementById("searchPanel");p.classList.toggle("hidden");if(!p.classList.contains("hidden"))document.getElementById("searchInput").focus()});
document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();renderMovies()});
document.getElementById("menuButton").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.getElementById("closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.getElementById("year").textContent=new Date().getFullYear();
renderMovies();renderVJs();
