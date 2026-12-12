const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const search = document.getElementById("search");
const modal = document.getElementById("modal");
const detail = document.getElementById("detail");
const cats = ["All", ...new Set(RECIPES.map(r => r.cat))];
let active = "All";

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderFilters() {
  filters.innerHTML = cats.map(c => `<button class="${c === active ? "active" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
}

function renderGrid() {
  const q = search.value.trim().toLowerCase();
  const list = RECIPES.map((r, i) => ({ r, i })).filter(({ r }) =>
    (active === "All" || r.cat === active) &&
    (!q || (r.name + " " + r.ingredients.join(" ")).toLowerCase().includes(q)));
  grid.innerHTML = list.length ? list.map(({ r, i }) => `
    <article class="card" data-i="${i}" tabindex="0">
      <div class="thumb">${r.emoji}</div>
      <div class="body">
        <span class="tag">${esc(r.cat)}</span>
        <h3>${esc(r.name)}</h3>
        <div class="meta"><span>🔥 ${r.kcal} kcal</span><span>💪 ${r.protein}g protein</span><span>⏱ ${r.time} min</span></div>
      </div></article>`).join("") : `<p id="empty">No recipes found.</p>`;
}

function videoHTML(r) {
  if (r.video) return `<video controls preload="metadata" src="${esc(r.video)}"></video>`;
  if (r.youtube) return `<iframe src="https://www.youtube-nocookie.com/embed/${esc(r.youtube)}" allowfullscreen title="${esc(r.name)} video"></iframe>`;
  return `<div class="vplaceholder"><div><span>🎬</span>AI video for this recipe coming soon</div></div>`;
}

function open(i) {
  const r = RECIPES[i];
  detail.innerHTML = `
    <span class="tag">${esc(r.cat)}</span><h2>${r.emoji} ${esc(r.name)}</h2>
    ${videoHTML(r)}
    <div class="meta" style="margin:.8rem 0"><span>🔥 ${r.kcal} kcal</span><span>💪 ${r.protein}g protein</span><span>⏱ ${r.time} min</span></div>
    <h3>Ingredients</h3><ul>${r.ingredients.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <h3>Steps</h3><ol>${r.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
  modal.showModal();
}

filters.addEventListener("click", e => { if (e.target.dataset.c) { active = e.target.dataset.c; renderFilters(); renderGrid(); } });
search.addEventListener("input", renderGrid);
grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) open(+c.dataset.i); });
grid.addEventListener("keydown", e => { const c = e.target.closest(".card"); if (c && e.key === "Enter") open(+c.dataset.i); });
document.getElementById("close").onclick = () => modal.close();
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
modal.addEventListener("close", () => { detail.innerHTML = ""; });
renderFilters(); renderGrid();
