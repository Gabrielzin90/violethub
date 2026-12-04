/* ---------- Referências e estado ---------- */
const $ = (selector) => document.querySelector(selector);

const grid = $("#grid");
const chips = $("#jogos");
const empty = $("#empty");
const count = $("#count");
const modal = $("#modal");
const mTitle = $("#m-title");
const mMeta = $("#m-meta");
const mDesc = $("#m-desc");
const mCode = $("#m-code");
const mClose = $("#m-close");
const mCopy = $("#m-copy");

let activeGame = "Todos";
let searchTerm = "";

function renderChips() {
  const games = ["Todos", ...new Set(SCRIPTS.map((script) => script.category))];

  chips.innerHTML = games.map((game) => `
    <button class="chip ${game === activeGame ? "active" : ""}" data-game="${game}">
      ${game}
    </button>
  `).join("");

  chips.querySelectorAll("[data-game]").forEach((button) => {
    button.addEventListener("click", () => {
      activeGame = button.dataset.game;
      renderChips();
      render();
    });
  });
}

function render() {
  const filtered = SCRIPTS.filter((script) => {
    const matchesGame = activeGame === "Todos" || script.category === activeGame;
    const term = searchTerm.toLowerCase();

    const matchesSearch =
      script.name.toLowerCase().includes(term) ||
      script.game.toLowerCase().includes(term) ||
      script.desc.toLowerCase().includes(term) ||
      script.tags.join(" ").toLowerCase().includes(term);

    return matchesGame && matchesSearch;
  });

  count.textContent = `${filtered.length} scripts`;
  empty.hidden = filtered.length !== 0;

  grid.innerHTML = filtered.map((script) => {
    const index = SCRIPTS.indexOf(script);

    return `
      <article class="card">
        <div class="game">${script.game}</div>
        <h3>${script.name}</h3>
        <div class="row">
          <span class="status">${script.status}</span>
          <span class="muted">${script.updated}</span>
        </div>
        <p>${script.desc}</p>
        <div class="tags">
          ${script.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <button class="btn" data-open="${index}">Ver script</button>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      openModal(Number(button.dataset.open));
    });
  });
}

function openModal(index) {
  const script = SCRIPTS[index];

  mTitle.textContent = script.name;
  mMeta.textContent = `${script.game} • ${script.status} • ${script.version}`;
  mDesc.textContent = script.desc;
  mCode.textContent = script.code;

  modal.showModal();
}

document.querySelectorAll("[data-search]").forEach((input) => {
  input.addEventListener("input", () => {
    searchTerm = input.value;

    document.querySelectorAll("[data-search]").forEach((other) => {
      if (other !== input) other.value = searchTerm;
    });

    render();
  });
});

mClose.addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

mCopy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(mCode.textContent);
    mCopy.textContent = "Copiado!";

    setTimeout(() => {
      mCopy.textContent = "Copiar";
    }, 1500);
  } catch {
    mCopy.textContent = "Erro ao copiar";
  }
});

const burger = $("#burger");
const menu = $("#menu");

if (burger && menu) {
  burger.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
}

renderChips();
render();
