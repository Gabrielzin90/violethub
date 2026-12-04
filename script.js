/* ==========================================================
   VioletHub – script.js
   COMO ADICIONAR UM SCRIPT: copie um objeto da lista SCRIPTS,
   edite os campos e faça commit no GitHub.
   - category: Blox Fruits | Brookhaven | Anime | Simulator | FPS
     (uma categoria nova vira um filtro automaticamente)
   - status:   "Working" ou "Atualizado"
   - updated:  data no formato AAAA-MM-DD
   - code:     o loadstring (troque SEU-USUARIO/SEU-REPO pelos SEUS links)
   Os itens abaixo são exemplos: nomes, datas e URLs são fictícios.
   ========================================================== */
const SCRIPTS = [
  {
    name: "Fruit Farm Hub", game: "Blox Fruits", category: "Blox Fruits",
    status: "Working", version: "v2.3", updated: "2026-12-02",
    tags: ["Auto Farm", "Keyless"],
    desc: "Farm automático de níveis e missões, com interface simples.",
    code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/SEU-USUARIO/SEU-REPO/main/blox-fruits/fruit-farm.lua"))()'
  },
  {
    name: "Sea Radar ESP", game: "Blox Fruits", category: "Blox Fruits",
    status: "Atualizado", version: "v1.8", updated: "2026-12-01",
    tags: ["ESP", "GUI"],
    desc: "Destaca frutas e eventos do mar no mapa.",
    code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/SEU-USUARIO/SEU-REPO/main/blox-fruits/sea-radar.lua"))()'
  },
  {
    name: "Brook Utility", game: "Brookhaven RP", category: "Brookhaven",
    status: "Working", version: "v3.0", updated: "2026-11-30",
    tags: ["Teleport", "GUI", "Keyless"],
    desc: "Menu com teleportes e atalhos de utilidade para o mapa.",
    code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/SEU-USUARIO/SEU-REPO/main/brookhaven/utility.lua"))()'
  },
  {
    name: "Summon Helper", game: "Anime Adventures", category: "Anime",
    status: "Atualizado", version: "v1.5", updated: "2026-12-01",
    tags: ["Auto Farm", "Keyless"],
    desc: "Automatiza invocações e a coleta de recompensas diárias.",
    code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/SEU-USUARIO/SEU-REPO/main/anime/summon-helper.lua"))()'
  },
  {
    name: "Pet Collector", game: "Pet Simulator", category: "Simulator",
    status: "Working", version: "v2.1", updated: "2026-11-29",
    tags: ["Auto Collect", "Anti-AFK"],
    desc: "Coleta moedas e orbs automaticamente e evita desconexão por inatividade.",
    code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/SEU-USUARIO/SEU-REPO/main/simulator/pet-collector.lua"))()'
  },
  {
    name: "Arsenal HUD Tweaks", game: "Arsenal", category: "FPS",
    status: "Atualizado", version: "v1.2", updated: "2026-11-28",
    tags: ["GUI", "Keyless"],
    desc: "Ajustes de mira, campo de visão e HUD para o shooter.",
    code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/SEU-USUARIO/SEU-REPO/main/fps/arsenal-hud.lua"))()'
  }
];

/* ---------- Referências e estado ---------- */
const $ = s => document.querySelector(s);
const grid = $('#grid'), chips = $('#jogos'), empty = $('#empty'), count = $('#count');
const modal = $('#modal'), mCode = $('#m-code'), mCopy = $('#m-copy');
let cat = 'Todos', query = '', timer;

const fmt = d => d.split('-').reverse().join('/');   // AAAA-MM-DD -> DD/MM/AAAA
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Filtros por jogo/categoria ---------- */
function renderChips() {
  const cats = ['Todos', ...new Set(SCRIPTS.map(s => s.category))];
  chips.innerHTML = cats.map(c =>
    `<button class="chip" aria-pressed="${c === cat}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
}

/* ---------- Cards do catálogo ---------- */
function render() {
  const q = query.trim().toLowerCase();
  const list = SCRIPTS.map((s, i) => ({ ...s, i })).filter(s =>
    (cat === 'Todos' || s.category === cat) &&
    (!q || [s.name, s.game, s.category, ...s.tags].join(' ').toLowerCase().includes(q)));

  grid.innerHTML = list.map(s => `
    <article class="card">
      <div><h3>${esc(s.name)}</h3><span class="game">${esc(s.game)}</span></div>
      <div class="row"><span class="status">${esc(s.status)}</span><span>${esc(s.version)}</span></div>
      <p class="muted small">${esc(s.desc)}</p>
      <div class="tags">${s.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      <span class="muted small">Última atualização: ${fmt(s.updated)}</span>
      <button class="btn" data-open="${s.i}">Ver Script / Loadstring</button>
    </article>`).join('');

  empty.hidden = list.length > 0;
  count.textContent = `${list.length} script${list.length === 1 ? '' : 's'} encontrado${list.length === 1 ? '' : 's'}`;
}

chips.addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (!b) return;
  cat = b.dataset.cat;
  renderChips();
  render();
});

/* ---------- Busca (navbar e catálogo ficam sincronizadas) ---------- */
const inputs = document.querySelectorAll('[data-search]');
inputs.forEach(inp => {
  inp.addEventListener('input', () => {
    query = inp.value;
    inputs.forEach(o => { o.value = query; });
    render();
  });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') $('#scripts').scrollIntoView(); });
});

/* ---------- Modal com o loadstring ---------- */
grid.addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (!b) return;
  const s = SCRIPTS[b.dataset.open];
  $('#m-title').textContent = s.name;
  $('#m-meta').innerHTML = [s.game, s.status, s.version, 'Atualizado em ' + fmt(s.updated)]
    .map(t => `<span>${esc(t)}</span>`).join('');
  $('#m-desc').textContent = s.desc;
  mCode.textContent = s.code;
  resetCopy();
  modal.showModal();
});

$('#m-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => {            // clique fora da caixa fecha o modal
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
});

/* ---------- Botão Copiar código ---------- */
function resetCopy() {
  clearTimeout(timer);
  mCopy.textContent = 'Copiar código';
  mCopy.classList.remove('ok');
}

mCopy.addEventListener('click', async () => {
  const text = mCode.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {                                       // plano B para navegadores sem Clipboard API
    const t = document.createElement('textarea');
    t.value = text;
    modal.append(t);                              // dentro do <dialog> para o foco funcionar
    t.select();
    document.execCommand('copy');
    t.remove();
  }
  mCopy.textContent = '✔ Copiado!';
  mCopy.classList.add('ok');
  clearTimeout(timer);
  timer = setTimeout(resetCopy, 2000);
});

/* ---------- Menu mobile ---------- */
const burger = $('#burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

/* ---------- Início ---------- */
renderChips();
render();
