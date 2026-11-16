/* EducaFuturo — versão em HTML, CSS e JavaScript puros */

/* ---------------- Ícones ---------------- */
const ICON_SEARCH = `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>`;
const ICON_CHEVRON = `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`;
const ICON_MOON = `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`;
const ICON_SUN = `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2.5 12H5M19 12h2.5M4.2 19.8L6 18M18 6l1.8-1.8"/></svg>`;
const ICON_EXTERNAL = `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>`;
const ICON_HAT = `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>`;

/* ---------------- Utilidades ---------------- */
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const iconOf = (c) => ICONS[c.icon] || ICONS.computacao;
const gradOf = (c) => GRADIENTS[c.icon] || GRADIENTS.computacao;
const cursoTemPublica = (c) => c.universidades.some((o) => (INSTITUTIONS[o.instId] || {}).tipo === "Pública");
const coursesOf = (instId) => COURSES.filter((c) => c.universidades.some((u) => u.instId === instId));
const byNome = (a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" });

/* ---------------- Filtros ---------------- */
let filters = { q: "", modalidade: "todas", tipo: "todas", preco: "todas" };

const norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/* Uma oferta (curso + faculdade + cidade) passa nos filtros só se TODOS os critérios valem para a mesma oferta. */
function ofertaPassa(c, u, f) {
  const inst = INSTITUTIONS[u.instId];
  if (!inst) return false;
  if (f.q) {
    const q = norm(f.q);
    const hit =
      norm(c.nome).includes(q) ||
      norm(inst.nome).includes(q) ||
      norm(inst.nomeCompleto).includes(q) ||
      norm(u.cidade).includes(q) ||
      (!u.cidade && (inst.cidades || []).some((x) => norm(x).includes(q)));
    if (!hit) return false;
  }
  if (f.modalidade !== "todas" && u.modalidade !== f.modalidade) return false;
  if (f.tipo === "publica" && inst.tipo !== "Pública") return false;
  if (f.tipo === "privada" && inst.tipo !== "Privada") return false;
  if (f.preco === "gratuito" && u.precoOrdem !== 0) return false;
  if (f.preco === "ate800" && !(u.precoOrdem != null && u.precoOrdem > 0 && u.precoOrdem <= 800)) return false;
  if (f.preco === "mais800" && !(u.precoOrdem != null && u.precoOrdem > 800)) return false;
  return true;
}
const ofertasFiltradas = (c, f) => c.universidades.filter((u) => ofertaPassa(c, u, f));

function applyFilters(f, list) {
  return (list || COURSES).filter((c) => ofertasFiltradas(c, f).length > 0);
}

/* Oferta exibida no cartão: a primeira que atende aos filtros (e, se pedido, pública); senão a primeira cadastrada */
function pickOffer(c, f, preferPublica) {
  const lista = ofertasFiltradas(c, f || {});
  const base = lista.length ? lista : c.universidades;
  if (preferPublica) {
    const pub = base.find((u) => (INSTITUTIONS[u.instId] || {}).tipo === "Pública");
    if (pub) return pub;
  }
  return base.find((u) => INSTITUTIONS[u.instId]) || c.universidades[0];
}

/* Texto de preço sem repetir "/mês" quando o texto já traz (estimativas, "Consulte a instituição"...) */
const precoComMes = (u) => (u.precoOrdem == null || /\/\s*mês|^consulte|^estimativa/i.test(u.preco) ? u.preco : u.preco + "/mês");

function filterBarHTML() {
  return `
    <div class="field">
      <label for="searchInput">Buscar</label>
      <div class="search-input">
        ${ICON_SEARCH}
        <input id="searchInput" type="text" placeholder="Buscar curso, faculdade ou cidade..." value="${esc(filters.q)}" />
      </div>
    </div>
    <div class="field select-wrap">
      <label for="modalidadeSelect">Modalidade</label>
      <select id="modalidadeSelect">
        ${["todas:Todas", "Presencial:Presencial", "Semipresencial:Semipresencial", "EAD:EAD"]
          .map((o) => o.split(":"))
          .map(([v, l]) => `<option value="${v}"${filters.modalidade === v ? " selected" : ""}>${l}</option>`)
          .join("")}
      </select>
    </div>
    <div class="field select-wrap">
      <label for="tipoSelect">Tipo de instituição</label>
      <select id="tipoSelect">
        ${[["todas", "Pública e Privada"], ["publica", "Somente pública"], ["privada", "Somente privada"]]
          .map(([v, l]) => `<option value="${v}"${filters.tipo === v ? " selected" : ""}>${l}</option>`)
          .join("")}
      </select>
    </div>
    <div class="field select-wrap${filters.tipo === "privada" ? "" : " hidden"}" id="precoField">
      <label for="precoSelect">Faixa de preço</label>
      <select id="precoSelect">
        ${[["todas", "Todas"], ["gratuito", "Gratuito"], ["ate800", "Até R$ 800/mês"], ["mais800", "Acima de R$ 800/mês"]]
          .map(([v, l]) => `<option value="${v}"${filters.preco === v ? " selected" : ""}>${l}</option>`)
          .join("")}
      </select>
    </div>
    <button class="btn-primary" id="btnBuscar">${ICON_SEARCH} Buscar cursos</button>`;
}

function bindFilterBar() {
  const input = document.getElementById("searchInput");
  const mod = document.getElementById("modalidadeSelect");
  const tipo = document.getElementById("tipoSelect");
  const preco = document.getElementById("precoSelect");
  const precoField = document.getElementById("precoField");
  const btn = document.getElementById("btnBuscar");
  if (!input) return;

  const buscar = () => {
    filters = {
      q: input.value.trim(),
      modalidade: mod.value,
      tipo: tipo.value,
      preco: tipo.value === "privada" ? preco.value : "todas",
    };
    if (location.hash.replace(/^#/, "") === "/cursos") render();
    else location.hash = "#/cursos";
  };

  tipo.addEventListener("change", () => precoField.classList.toggle("hidden", tipo.value !== "privada"));
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") buscar(); });
  btn.addEventListener("click", buscar);
}

/* ---------------- Blocos reutilizáveis ---------------- */
function courseCardHTML(c, preferPublica) {
  const o = pickOffer(c, filters, preferPublica);
  const inst = INSTITUTIONS[o.instId];
  const badge = inst.tipo === "Pública" ? "publica" : "privada";
  const media = c.imagem
    ? `<img src="${esc(c.imagem)}" alt="Curso de ${esc(c.nome)}" class="media-img" loading="lazy" referrerpolicy="no-referrer" data-icon="${esc(c.icon)}" />`
    : `<span class="media-icon">${iconOf(c)}</span>`;
  const preco = o.precoOrdem === 0
    ? `<span class="price">Gratuito</span>`
    : o.precoOrdem == null || /\/\s*mês|^consulte|^estimativa/i.test(o.preco)
    ? `<span class="price">${esc(o.preco)}</span>`
    : `<span class="price paid">${esc(o.preco)}<small>/mês</small></span>`;
  const cidade = o.cidade || (o.modalidade === "EAD" ? "EAD" : inst.cidades[0]);
  return `
    <a href="#/curso/${c.id}" class="course-card">
      <div class="card-media" style="background:${gradOf(c)}">
        ${media}
        <span class="badge ${badge}">${inst.tipo === "Pública" ? "PÚBLICA" : "PRIVADA"}</span>
      </div>
      <div class="card-body">
        <h3>${esc(c.nome)}</h3>
        <div class="card-inst">${esc(inst.nome)}</div>
        <div class="card-meta">${esc(o.duracao)}${/^consulte/i.test(cidade) ? "" : " · " + esc(cidade)}</div>
        <p class="card-desc">${esc(c.resumo)}</p>
        <div class="card-foot">${preco}<span class="tag-tipo">${inst.tipo}</span></div>
      </div>
    </a>`;
}

function courseTileHTML(c) {
  const media = c.imagem
    ? `<img src="${esc(c.imagem)}" alt="${esc(c.nome)}" class="media-img" loading="lazy" referrerpolicy="no-referrer" data-icon="${esc(c.icon)}" />`
    : `<span>${iconOf(c)}</span>`;
  return `
    <a href="#/curso/${c.id}" class="course-tile">
      <div class="tile-icon" style="background:${gradOf(c)}">${media}</div>
      <span class="tile-name">${esc(c.nome)}</span>
    </a>`;
}

function breadcrumbHTML(items) {
  return `<div class="breadcrumb">${items
    .map(
      (it, i) =>
        `<span class="breadcrumb-item">${it.href ? `<a href="${it.href}">${esc(it.label)}</a>` : `<span>${esc(it.label)}</span>`}${
          i < items.length - 1 ? ICON_CHEVRON : ""
        }</span>`,
    )
    .join("")}</div>`;
}

/* ---------------- Carrossel do hero ---------------- */
const HERO_IMAGES = [
  { src: "https://blog.pensarcursos.com.br/wp-content/uploads/2024/05/Concurso-pessoas-estudando-na-Biblioteca-Salomao-Malina.jpg", alt: "Estudantes estudando em biblioteca" },
  { src: "https://www.estudarfora.org.br/wp-content/uploads/2019/03/formatura.jpg", alt: "Formatura de universitários" },
  { src: "https://imgs.jusbr.com/publications/images/70bdce60693f2345273c96fea61fab2a", alt: "Estudante universitário" },
];
let heroTimer = null;

function heroHTML() {
  return `<div class="hero-art hero-carousel">
    ${HERO_IMAGES.map((i, n) => `<img src="${i.src}" alt="${esc(i.alt)}" class="hero-slide${n === 0 ? " active" : ""}" />`).join("")}
    <div class="hero-dots">
      ${HERO_IMAGES.map((_, n) => `<button type="button" class="hero-dot${n === 0 ? " active" : ""}" data-slide="${n}" aria-label="Imagem ${n + 1}"></button>`).join("")}
    </div>
  </div>`;
}

function bindHero() {
  const slides = [...document.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll(".hero-dot")];
  if (!slides.length) return;
  let i = 0;
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
    dots.forEach((d, k) => d.classList.toggle("active", k === i));
  };
  dots.forEach((d) => d.addEventListener("click", () => { go(Number(d.dataset.slide)); restart(); }));
  const restart = () => { clearInterval(heroTimer); heroTimer = setInterval(() => go(i + 1), 4000); };
  restart();
}

/* ---------------- Proporção das imagens ---------------- */
// "cover" preenche o quadro, mas corta. Se o corte passaria de ~8% (ou for um PNG de logo/símbolo),
// a imagem é mostrada inteira com "contain" (classe .fit-contain). A proporção original nunca é alterada.
function fitImg(img) {
  const box = img.parentElement;
  if (!box || !img.naturalWidth || !box.clientWidth || !box.clientHeight) return;
  const r = img.naturalWidth / img.naturalHeight, c = box.clientWidth / box.clientHeight;
  img.classList.toggle("fit-contain", Math.max(r / c, c / r) > 1.08 || /\.png(\?|$)/i.test(img.currentSrc || img.src));
}
// Imagem que não carregou (link quebrado/bloqueado): troca pelo ícone/iniciais em vez de mostrar o ícone de erro.
function imgFailed(img) {
  if (img.dataset.failed) return;
  img.dataset.failed = "1";
  const icon = ICONS[img.dataset.icon];
  const swap = (cls, html) => { const el = document.createElement("div"); el.className = cls; el.innerHTML = html; return el; };
  if (img.classList.contains("hero-slide")) img.style.display = "none";
  else if (img.closest(".logo-frame")) img.closest(".logo-frame").replaceWith(swap("detail-hero-icon-big", ICON_HAT));
  else if (img.closest(".uni-mark")) img.parentElement.textContent = img.alt.slice(0, 5);
  else if (img.classList.contains("detail-hero-img")) img.replaceWith(swap("detail-hero-icon-big", icon || ICON_HAT));
  else if (img.closest(".card-media, .tile-icon")) { const sp = document.createElement("span"); sp.className = "media-icon"; sp.innerHTML = icon || ICON_HAT; img.replaceWith(sp); }
  else img.style.display = "none";
}
function checkImages() {
  document.querySelectorAll("#app img").forEach((i) => {
    if (!i.complete) return;
    if (i.naturalWidth) { if (i.matches(".media-img:not(.logo-img)")) fitImg(i); } else imgFailed(i);
  });
}
document.addEventListener("load", (e) => { const t = e.target; if (t.matches && t.matches("#app .media-img:not(.logo-img)")) fitImg(t); }, true);
document.addEventListener("error", (e) => { const t = e.target; if (t.matches && t.matches("#app img, .hero-slide")) imgFailed(t); }, true);

/* ---------------- Páginas ---------------- */
const MARKS = { unioeste: "#0f1e3d", unila: "#2f5ff6", utfpr: "#b45309", uniamerica: "#0e7490", ifpr: "#166534" };
const DESTAQUE_INST = ["unioeste", "unila", "utfpr", "uniamerica", "ifpr"];

function pageHome() {
  const filtrados = applyFilters(filters).filter(cursoTemPublica);
  const destaques = (filtrados.length ? filtrados : COURSES.filter(cursoTemPublica)).slice(0, 4);
  return `
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-copy">
          <h1>Encontre o curso<br />que combina com<br /><span class="accent">o seu futuro</span></h1>
          <p>Explore cursos de faculdades públicas e privadas perto de Santa Terezinha de Itaipu, compare preços, conheça as profissões no mercado e escolha o melhor caminho para seu futuro!</p>
        </div>
        ${heroHTML()}
      </div>
    </section>

    <div class="search-panel"><div class="search-card">${filterBarHTML()}</div></div>

    <section class="section">
      <div class="section-head"><h2>Cursos em destaque</h2><a href="#/cursos" class="link-all">Ver todos os cursos</a></div>
      <div class="course-grid">${destaques.map((c) => courseCardHTML(c, true)).join("")}</div>
    </section>

    <section class="section">
      <div class="section-head"><h2>Faculdades em destaque</h2><a href="#/faculdades" class="link-all">Ver todas</a></div>
      <div class="uni-grid">
        ${DESTAQUE_INST.filter((k) => INSTITUTIONS[k]).map((k) => {
          const inst = INSTITUTIONS[k];
          const mark = inst.imagem
            ? `<img src="${esc(inst.imagem)}" alt="${esc(inst.nome)}" class="media-img logo-img" referrerpolicy="no-referrer" />`
            : esc(inst.nome.slice(0, 5));
          return `<a href="#/faculdade/${k}" class="uni-card">
            <div class="uni-mark${inst.imagem ? " has-logo" : ""}"${inst.imagem ? "" : ` style="background:${MARKS[k]}"`}>${mark}</div>
            <strong>${esc(inst.nome)}</strong>
            <span>${inst.tipo} · ${esc(inst.cidades[0])}</span>
          </a>`;
        }).join("")}
      </div>
    </section>`;
}

function pageCursos() {
  const list = applyFilters(filters).slice().sort(byNome);
  return `
    <section class="section" style="padding-top:40px">
      <div class="section-head"><h1>Todos os cursos</h1></div>
      <div class="search-card" style="margin-bottom:8px">${filterBarHTML()}</div>
      <p class="result-count">${list.length} curso${list.length === 1 ? "" : "s"} encontrado${list.length === 1 ? "" : "s"} no Paraná</p>
      ${list.length
        ? `<div class="course-icon-grid">${list.map(courseTileHTML).join("")}</div>`
        : `<div class="empty-state">Nenhum curso encontrado com esses filtros.</div>`}
    </section>`;
}

function instChipHTML(id) {
  const inst = INSTITUTIONS[id];
  if (!inst) return "";
  return `<a href="#/faculdade/${id}" class="inst-chip" title="${esc(inst.nomeCompleto || inst.nome)}">
    <span class="inst-chip-dot ${inst.tipo === "Pública" ? "publica" : "privada"}" aria-hidden="true"></span>
    <span class="inst-chip-name">${esc(inst.nome)}</span>
  </a>`;
}

/* Seção "Não encontrou o curso?" da página de cada faculdade: usa o campo "site" da própria instituição */
function siteOficialSectionHTML(inst) {
  if (!inst.site) return "";
  return `<div class="more-courses">
    <h2>Não encontrou o curso que procura?</h2>
    <p>Confira todos os cursos disponíveis no site oficial desta faculdade.</p>
    <div class="more-courses-links">
      <a href="${esc(inst.site)}" target="_blank" rel="noopener noreferrer" class="more-courses-link" aria-label="Site oficial de ${esc(inst.nome)} (abre em nova aba)">
        Site oficial ${ICON_EXTERNAL}
      </a>
    </div>
  </div>`;
}

/* Formas de ingresso (dados em INSTITUTIONS[id].ingresso) */
function ingressoHTML(ids, mostrarNomes = true) {
  const grupos = ids.map((id) => INSTITUTIONS[id]).filter((i) => i && i.ingresso && i.ingresso.length);
  if (!grupos.length) return "";
  return `<div class="detail-block">
    <h2>Formas de ingresso</h2>
    ${grupos.map((i) => `${mostrarNomes ? `<h3 class="inst-group-title" style="font-size:15px;margin:18px 0 10px">${esc(i.nome)}</h3>` : ""}
      <div class="chip-list">${i.ingresso.map((f) => `<span class="chip">${esc(f)}</span>`).join("")}</div>`).join("")}
  </div>`;
}

function pageFaculdades() {
  const extras = (tipo, ordem) => Object.keys(INSTITUTIONS).filter((k) => INSTITUTIONS[k].tipo === tipo && !ordem.includes(k));
  const pubIds = [...PUBLICAS_ORDER, ...extras("Pública", PUBLICAS_ORDER)];
  const privIds = [...PRIVADAS_ORDER, ...extras("Privada", PRIVADAS_ORDER)];
  return `
    <section class="section" style="padding-top:40px">
      <div class="section-head"><h1>Faculdades no Paraná</h1></div>
      <h2 class="inst-group-title">🏛️ Públicas</h2>
      <div class="inst-list">${pubIds.map(instChipHTML).join("")}</div>
      <h2 class="inst-group-title">🏢 Privadas</h2>
      <div class="inst-list">${privIds.map(instChipHTML).join("")}</div>
    </section>`;
}

/* Ofertas do curso sem repetir faculdade quando modalidade e mensalidade são iguais (mantém a primeira duração cadastrada) (a cidade não é exibida) */
function ofertasUnicas(c) {
  const vistos = new Set();
  const lista = c.universidades.filter((u) => {
    if (!INSTITUTIONS[u.instId]) return false;
    const k = [u.instId, u.modalidade, u.precoOrdem === 0 ? "gratuito" : u.preco].join("|");
    if (vistos.has(k)) return false;
    vistos.add(k);
    return true;
  });
  // mantém as ofertas da mesma faculdade juntas, na ordem em que aparecem
  const ordem = [...new Set(lista.map((u) => u.instId))];
  return lista.slice().sort((a, b) => ordem.indexOf(a.instId) - ordem.indexOf(b.instId));
}

function pageCurso(id) {
  const c = COURSES.find((x) => x.id === id);
  if (!c) return `<div class="empty-state">Curso não encontrado. <a href="#/cursos">Voltar</a></div>`;
  const hero = c.imagem
    ? `<img src="${esc(c.imagem)}" alt="Curso de ${esc(c.nome)}" class="detail-hero-img" referrerpolicy="no-referrer" data-icon="${esc(c.icon)}" />`
    : `<div class="detail-hero-icon-big">${iconOf(c)}</div>`;
  return `
    ${breadcrumbHTML([{ label: "Início", href: "#/" }, { label: "Cursos", href: "#/cursos" }, { label: c.nome }])}
    <div class="detail-hero">
      <div class="detail-hero-card-v2">${hero}<h1>${esc(c.nome)}</h1></div>
    </div>
    <div class="detail-body-simple">
      <div class="detail-block"><h2>Resumo</h2><p>${esc(c.resumo)}</p></div>
      <div class="detail-block">
        <h2>Universidades disponíveis</h2>
        <div class="uni-offer-list">
          ${ofertasUnicas(c).map((u) => {
            const inst = INSTITUTIONS[u.instId];
            const gratuito = u.precoOrdem === 0;
            const valor = esc(precoComMes(u));
            return `<a href="#/faculdade/${u.instId}" class="uni-offer-card">
              <div><strong>${esc(inst.nome)}</strong></div>
              <div class="uni-offer-meta"><span>${esc(u.modalidade)}</span><span>${esc(u.duracao)}</span><span>${gratuito ? "Gratuito" : "Pago"}</span>${gratuito ? "" : `<span>${valor}</span>`}</div>
            </a>`;
          }).join("")}
        </div>
      </div>
      ${ingressoHTML([...new Set(c.universidades.map((u) => u.instId))])}
      <div class="detail-block">
        <h2>Profissões relacionadas</h2>
        <div class="chip-list">${c.profissoes.map((p) => `<span class="chip">${esc(p)}</span>`).join("")}</div>
      </div>
    </div>`;
}

function pageFaculdade(id) {
  const inst = INSTITUTIONS[id];
  if (!inst) return `<div class="empty-state">Faculdade não encontrada. <a href="#/faculdades">Voltar</a></div>`;
  const cursos = coursesOf(id).slice().sort(byNome);
  const hero = inst.imagem
    ? `<div class="logo-frame"><img src="${esc(inst.imagem)}" alt="${esc(inst.nome)}" class="logo-img" referrerpolicy="no-referrer" /></div>`
    : `<div class="detail-hero-icon-big">${ICON_HAT}</div>`;
  return `
    ${breadcrumbHTML([{ label: "Início", href: "#/" }, { label: "Faculdades", href: "#/faculdades" }, { label: inst.nome }])}
    <div class="detail-hero">
      <div class="detail-hero-card-v2">
        ${hero}
        <h1>${esc(inst.nome)}</h1>
        ${inst.nomeCompleto ? `<p class="detail-hero-sub">${esc(inst.nomeCompleto)}</p>` : ""}
        <span class="badge ${inst.tipo === "Pública" ? "publica" : "privada"}" style="position:static;display:inline-block;margin-top:10px">${inst.tipo === "Pública" ? "PÚBLICA" : "PRIVADA"}</span>
      </div>
    </div>
    <div class="detail-body-simple">
      <div class="detail-block"><h2>Sobre a faculdade</h2><p>${esc(inst.bio)}</p>${inst.aviso ? `<p style="margin-top:10px;font-weight:600">${esc(inst.aviso)}</p>` : ""}</div>
      ${ingressoHTML([id], false)}
      <div class="detail-block"><h2>Cidades onde tem</h2><div class="chip-list">${inst.cidades.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div></div>
      <div class="detail-block">
        <h2>Cursos nessa faculdade</h2>
        ${cursos.length
          ? `<div class="course-icon-grid">${cursos.map(courseTileHTML).join("")}</div>`
          : `<p style="color:var(--slate);font-size:14px">Nenhum curso cadastrado ainda para esta instituição.</p>`}
      </div>
      ${siteOficialSectionHTML(inst)}
    </div>`;
}

const DICAS = [
  { t: "Como escolher entre pública e privada", d: "Compare tempo de preparação para vestibular/ENEM, custo total do curso e bolsas disponíveis (FIES, Prouni) antes de decidir." },
  { t: "Aproveite a Tríplice Fronteira", d: "Cursos como Turismo e Relações Internacionais na UNILA têm forte conexão com o polo de Foz do Iguaçu, Puerto Iguazú e Ciudad del Este." },
  { t: "Fique de olho nos vestibulares regionais", d: "UNIOESTE, UNILA e UTFPR têm processos seletivos próprios além do SISU — verifique os editais de cada campus." },
];

function pageDicas() {
  return `
    <section class="section" style="padding-top:40px">
      <div class="section-head"><h1>Dicas para estudantes da região</h1></div>
      <div class="course-grid">
        ${DICAS.map((d) => `<div class="course-card" style="padding:22px"><h3 style="margin-bottom:8px">${esc(d.t)}</h3><p class="card-desc">${esc(d.d)}</p></div>`).join("")}
      </div>
    </section>`;
}

/* ---------------- Roteador por hash ---------------- */
const TITLES = {
  inicio: "EducaFuturo — Cursos e faculdades perto de você",
  cursos: "Todos os cursos — EducaFuturo",
  faculdades: "Faculdades no Paraná — EducaFuturo",
  dicas: "Dicas para estudantes — EducaFuturo",
};

function render() {
  clearInterval(heroTimer);
  const path = (location.hash || "#/").replace(/^#/, "");
  const app = document.getElementById("app");
  let html = "";
  let nav = "inicio";

  if (path === "/" || path === "") { html = pageHome(); nav = "inicio"; document.title = TITLES.inicio; }
  else if (path === "/cursos") { html = pageCursos(); nav = "cursos"; document.title = TITLES.cursos; }
  else if (path === "/faculdades") { html = pageFaculdades(); nav = "faculdades"; document.title = TITLES.faculdades; }
  else if (path === "/dicas") { html = pageDicas(); nav = "dicas"; document.title = TITLES.dicas; }
  else if (path.startsWith("/curso/")) {
    const id = path.slice("/curso/".length);
    html = pageCurso(id); nav = "cursos";
    const c = COURSES.find((x) => x.id === id);
    document.title = c ? `${c.nome} — EducaFuturo` : "Curso não encontrado — EducaFuturo";
  } else if (path.startsWith("/faculdade/")) {
    const id = path.slice("/faculdade/".length);
    html = pageFaculdade(id); nav = "faculdades";
    const i = INSTITUTIONS[id];
    document.title = i ? `${i.nome} — EducaFuturo` : "Faculdade não encontrada — EducaFuturo";
  } else { html = `<div class="empty-state">Página não encontrada. <a href="#/">Voltar ao início</a></div>`; }

  app.innerHTML = html;
  document.querySelectorAll("#mainNav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === nav));
  bindFilterBar();
  bindHero();
  checkImages();
  window.scrollTo({ top: introScrollEnd, left: 0, behavior: "instant" }); // topo do site (depois da introdução)
}

/* ---------------- Introdução cinematográfica controlada por scroll ---------------- */
// Uma "pista" de scroll (#introRunway) fica no topo da página. Enquanto o usuário rola por ela
// (0 → introScrollEnd), o progresso 0..1 comanda: título → livro 3D → giro 360° → abertura →
// zoom nas páginas → site. Nada é autoplay; rolar para cima reverte tudo.
let introScrollEnd = 0; // px de scroll ocupados pela introdução (o site começa depois)
const pageScrollY = () => Math.max(0, (window.scrollY || window.pageYOffset || 0) - introScrollEnd);

function setupIntro() {
  const root = document.documentElement;
  if (!root.classList.contains("has-intro")) return;
  const $ = (id) => document.getElementById(id);
  const runway = $("introRunway"), stage = $("introStage"), scene = $("introScene"), rig = $("introRig");
  const book = $("introBook"), cover = $("introCover"), shadow = $("introShadow");
  const title = $("introTitle"), skip = $("introSkip");
  const shell = document.querySelector(".site-shell");
  if (!runway || !stage || !book || !shell) return;
  document.querySelectorAll(".intro-emblem").forEach((el) => (el.innerHTML = ICON_HAT));

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const D2R = Math.PI / 180, PITCH = -13;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = (t) => t * t * (3 - 2 * t);

  // Luz fixa (cima/esquerda/frente): escurece cada face conforme ela gira.
  const LIGHT = [-0.43, -0.66, 0.62];
  const lit = (nx, ny, nz, yaw, pitch) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const z = -sy * nx + cy * nz;
    const d = (cy * nx + sy * nz) * LIGHT[0] + (cp * ny - sp * z) * LIGHT[1] + (sp * ny + cp * z) * LIGHT[2];
    return (clamp((0.6 - d) / 0.9) * 0.5).toFixed(3);
  };

  let R = 1, bw = 1, zoomK = 1, p0 = 0.9, lastW = 0, lastH = 0;
  function measure() {
    const vw = (lastW = window.innerWidth), vh = (lastH = window.innerHeight);
    R = Math.max(2400, Math.round(vh * 6));
    runway.style.height = R + "px";
    introScrollEnd = R;
    bw = book.offsetWidth;
    zoomK = Math.max((vw * 1.3) / (2 * bw), (vh * 1.15) / book.offsetHeight); // páginas abertas preenchem a tela
    p0 = 1 - (vh * 0.55) / R; // início do fundido palco → site
  }

  // Ao entrar no site a intro termina de vez: a pista de scroll é removida (com compensação
  // do scroll, sem salto) e todos os listeners saem — rolar para cima nunca volta ao livro.
  function finish() {
    if (finished) return;
    finished = true;
    const y = window.scrollY;
    cancelTween();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("click", onClick);
    ["wheel", "touchstart", "keydown"].forEach((ev) => window.removeEventListener(ev, cancelTween));
    introScrollEnd = 0;
    root.classList.remove("has-intro", "intro-on");
    shell.style.visibility = shell.style.opacity = "";
    window.scrollTo({ top: Math.max(0, y - R), left: 0, behavior: "instant" });
  }

  function draw(p) {
    if (p >= 1) return finish();

    const out = ease(seg(p, 0, 0.09));            // título some
    const tIn = ease(seg(p, 0.06, 0.17));         // livro aparece
    const spin = ease(seg(p, 0.17, 0.53));        // giro de 360°
    const open = ease(seg(p, 0.53, 0.72));        // capa abre
    const flat = ease(seg(p, 0.66, 0.84));        // câmera fica de frente
    const zoom = ease(seg(p, 0.72, 0.93));        // zoom nas páginas
    const f = ease(seg(p, p0, 1));                // fundido para o site

    title.style.opacity = (1 - out).toFixed(3);
    title.style.transform = `translate3d(0,${(-out * 40).toFixed(1)}px,0) scale(${(1 + out * 0.07).toFixed(3)})`;

    const yaw = spin * 360 + Math.sin(Math.PI * open) * 7, pitch = PITCH * (1 - flat), coverA = -180 * open;
    const s = ((0.82 + 0.18 * tIn) * Math.pow(zoomK, zoom)).toFixed(4);
    scene.style.opacity = tIn.toFixed(3);
    // Translação da abertura vem depois do scale, então a lombada fica sempre no centro da tela.
    rig.style.transform = `translate3d(0,${((1 - tIn) * 46).toFixed(1)}px,0) scale3d(${s},${s},${s}) translate3d(${((bw / 2) * open).toFixed(1)}px,0,0)`;
    book.style.transform = `rotateX(${pitch.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg)`;
    cover.style.setProperty("--cover-a", coverA.toFixed(2) + "deg");

    const yr = yaw * D2R, pr = pitch * D2R, cs = Math.sin(coverA * D2R), cc = Math.cos(coverA * D2R);
    const st = book.style;
    st.setProperty("--s-cover", lit(cs, 0, cc, yr, pr));
    st.setProperty("--s-cin", lit(-cs, 0, -cc, yr, pr));
    st.setProperty("--s-front", lit(0, 0, 1, yr, pr));
    st.setProperty("--s-back", lit(0, 0, -1, yr, pr));
    st.setProperty("--s-spine", lit(-1, 0, 0, yr, pr));
    st.setProperty("--s-fore", lit(1, 0, 0, yr, pr));
    st.setProperty("--s-top", lit(0, -1, 0, yr, pr));
    st.setProperty("--s-bot", lit(0, 1, 0, yr, pr));

    const sx = (0.55 + 0.45 * Math.abs(Math.cos(yr))) * (1 + open * 0.95);
    shadow.style.opacity = (tIn * (1 - zoom * 1.6 > 0 ? 1 - zoom * 1.6 : 0)).toFixed(3);
    shadow.style.transform = `translateX(${(-(bw / 2) * open).toFixed(1)}px) scale(${sx.toFixed(3)},1)`;

    stage.style.opacity = skip.style.opacity = (1 - f).toFixed(3);
    shell.style.visibility = f > 0 ? "visible" : "hidden";
    shell.style.opacity = f.toFixed(3);
  }

  // Progresso-alvo vem do scroll; o exibido o persegue com inércia (movimento fluido, nos dois sentidos).
  let target = 0, cur = 0, raf = 0, tween = 0, finished = false;
  function tick() {
    raf = 0;
    cur += (target - cur) * (reduce ? 1 : 0.14);
    if (Math.abs(target - cur) < 0.0003) cur = target;
    draw(cur);
    if (cur !== target) raf = requestAnimationFrame(tick);
  }
  function onScroll() {
    target = clamp(window.scrollY / R);
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function onResize() {
    if (Math.abs(window.innerWidth - lastW) < 1 && Math.abs(window.innerHeight - lastH) < 120) return; // ignora barra de endereço
    const oldR = R, y = window.scrollY;
    measure();
    window.scrollTo({ top: y >= oldR ? y - oldR + R : (y / oldR) * R, left: 0, behavior: "instant" });
    onScroll();
  }

  // Cliques também conduzem a sequência: rolam suavemente até o próximo "marco" da timeline
  // (livro visível → giro de 360° completo → abertura + zoom + entrada no site).
  const STOPS = [0.17, 0.53, 1];
  function cancelTween() {
    if (tween) cancelAnimationFrame(tween);
    tween = 0;
  }
  function goTo(p) {
    const from = window.scrollY, to = p * R, dur = Math.max(1400, (Math.abs(to - from) / R) * 8000);
    if (reduce) return window.scrollTo({ top: to, left: 0, behavior: "instant" });
    const t0 = performance.now();
    const step = (now) => {
      const t = clamp((now - t0) / dur);
      window.scrollTo({ top: from + (to - from) * ease(t), left: 0, behavior: "instant" });
      tween = t < 1 ? requestAnimationFrame(step) : 0;
    };
    tween = requestAnimationFrame(step);
  }
  function onClick(e) {
    if (tween || e.target.closest(".intro-skip")) return;
    const next = STOPS.find((s) => s > window.scrollY / R + 0.01);
    if (next) goTo(next);
  }

  measure();
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const home = ["", "#", "#/"].includes(location.hash);
  window.scrollTo({ top: home ? 0 : R, left: 0, behavior: "instant" }); // links diretos (#/cursos…) pulam a intro
  target = cur = clamp(window.scrollY / R);
  draw(cur);
  if (finished) return;

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  document.addEventListener("click", onClick);
  ["wheel", "touchstart", "keydown"].forEach((ev) => window.addEventListener(ev, cancelTween, { passive: true }));
  skip.addEventListener("click", () => window.scrollTo({ top: R, left: 0, behavior: "instant" }));
}

/* ---------------- Textura de papel envelhecido: partículas de tinta + parallax ---------------- */
function setupPaperEffects() {
  const vignette = document.getElementById("paperVignette");
  const stains = document.getElementById("paperStains");
  const inkLayer = document.getElementById("inkLayer");
  if (!vignette || !inkLayer) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  // Gerador pseudo-aleatório com semente fixa: mesma composição orgânica a
  // cada carregamento, em vez de partículas re-sorteadas a cada refresh.
  function seeded(seed) {
    const x = Math.sin(seed * 999) * 10000;
    return x - Math.floor(x);
  }

  const DOT_COUNT = 55;
  const dots = [];
  for (let i = 0; i < DOT_COUNT; i++) {
    const r = seeded(i * 3.1);
    const isBlot = r > 0.86; // manchas maiores e mais suaves, tipo borrão de tinta
    const size = isBlot ? 7 + seeded(i * 4.2) * 14 : 2 + seeded(i * 2.7) * 4;
    const baseOpacity = isBlot ? 0.10 + seeded(i * 5.5) * 0.10 : 0.32 + seeded(i * 1.9) * 0.38;
    const el = document.createElement("div");
    el.className = "ink-dot";
    el.style.setProperty("--size", size.toFixed(1) + "px");
    el.style.left = (seeded(i * 7.3) * 100).toFixed(2) + "%";
    el.style.top = (seeded(i * 11.7) * 100).toFixed(2) + "%";
    el.style.opacity = baseOpacity.toFixed(2);
    inkLayer.appendChild(el);
    dots.push({
      el,
      baseOpacity,
      speedY: 0.03 + seeded(i * 6.4) * 0.12,
      speedX: (seeded(i * 13.2) - 0.5) * 0.06,
      phase: seeded(i * 8.8) * Math.PI * 2,
      driftY: 14 + seeded(i * 9.6) * 30,
      driftX: 8 + seeded(i * 14.4) * 16,
    });
  }

  if (reduceMotion) return; // camadas ficam estáticas, sem listener/loop de scroll

  // Posição alvo (derivada do scroll) e posição suavizada (com inércia),
  // interpoladas a cada frame para um movimento fluido em vez de brusco.
  let targetY = 0;
  let targetX = 0;
  let curY = 0;
  let curX = 0;

  function computeTargets() {
    const scrollY = pageScrollY();
    const scrollX = window.scrollX || window.pageXOffset || 0;
    // Amplitude claramente perceptível, mas limitada para nunca revelar a
    // borda da camada (que é maior que a viewport via `inset: -18%`).
    targetY = Math.max(-90, Math.min(90, scrollY * 0.14));
    targetX = Math.max(-40, Math.min(40, Math.sin(scrollY / 900) * 40 + scrollX * 0.05));
  }

  function frame() {
    computeTargets();
    curY += (targetY - curY) * 0.08;
    curX += (targetX - curX) * 0.08;

    root.style.setProperty("--paper-y", curY.toFixed(1) + "px");
    root.style.setProperty("--paper-x", curX.toFixed(1) + "px");
    root.style.setProperty("--paper-y-slow", (curY * 0.45).toFixed(1) + "px");
    root.style.setProperty("--paper-x-slow", (curX * 0.45).toFixed(1) + "px");

    const scrollY = pageScrollY();
    dots.forEach((d) => {
      const travelY = ((scrollY * d.speedY) % (d.driftY * 2)) - d.driftY;
      const travelX = Math.sin(scrollY / 400 + d.phase) * d.driftX;
      const pulse = 0.65 + 0.35 * Math.sin(scrollY / 240 + d.phase);
      d.el.style.transform = `translate3d(${travelX.toFixed(1)}px, ${travelY.toFixed(1)}px, 0)`;
      d.el.style.opacity = (d.baseOpacity * pulse).toFixed(2);
    });

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

document.getElementById("brandMark").innerHTML = ICON_HAT;
setupPaperEffects();
/* Menu, marca e "Ver todos" mostram tudo: filtros de uma busca anterior não ficam escondendo cursos */
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("#mainNav a, .brand, .link-all");
  if (!a) return;
  filters = { q: "", modalidade: "todas", tipo: "todas", preco: "todas" };
  // já estando na mesma rota o hash não muda: redesenha para limpar a busca anterior
  if (a.getAttribute("href") === (location.hash || "#/")) render();
});
window.addEventListener("hashchange", render);
render();
setupIntro();
