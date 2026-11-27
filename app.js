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
        ${DICAS.map((d) => `<div class="course-card tip-card" style="padding:22px"><h3 style="margin-bottom:8px">${esc(d.t)}</h3><p class="card-desc">${esc(d.d)}</p></div>`).join("")}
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

document.getElementById("brandMark").innerHTML = `<img src="data:image/png;base64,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e+m5xW88Xrl/f/3xI7UTI/mP3cmoFMvz15VfekH3q57Xs35l4e6dA7/5v/auXN7zqXddAOwY8cV/8L3ff905N1zUowT9nwcH/vSfdr7lmsUfeMMGJfGup0b/4+GRu54a2X+i5jyfvj/Jafv9EMKqLn3umsJlGwrXby32TeRv/szxSgZ3/M0NaxeFw6NVdh4FMYC33llDRM4aIaVnTirVWj1Dtkt6o6HJ5Na7T9320Mik4dRMJY+6pkZ12NyJSQrMLL/9hhV/dGPHozuPHTk4ftlVa8fiRbfddWznk32//yvnLFva/sQzg6996YZ0cKSSSyElCN2zuO1DNz/9N/++Z+PS8NyV0R1PTU4kC+yyRn+eQihKhTBQKAUws7U+yWy1busWa4lZkBPlWL7s4sXvvrF324rwfV949plB9bfv3F4O4duP9G9Z1b5hWemz3z562337P/uujSt7iv9456kvfK/vycOV08zoAE2NYjdQBIBoHWcWjIX89MWM5Ui8ZFuxkvjbn6pcubXrK39y9WjFmcyQEIhksozZe2eTeqK09sw2N9VKfeXq6GP/uu/+J8fHEmYC48C29l7xcypkGspJCTAWrr5oye+9du3iyE648u/81f1HTyXlMggGIuAcfu31W667YmVvTCNDlXIxOjCUXf/f77POG8tNwX7o6dCrl5bOWlnetKZ71ZL25b3d7SVZjIJisSjYykALqaxxaZIkFmqZHx6tHD81suvZvqf3Dz55YPh46+khhFde1vWRN63Zc2Ty648l737llliTlPStnf3HTw387suX33Lf0F99/eSxobTh3TjmxmOsWhxsWd2xeXXHhpXtK5Z2dxRVGKhCoCR5EMoaU6vV6/WkkthTg5X+0eRIX+XIqfEjg/VTo6bayhYtKbf+k7954SuvWHVyYFJJKYRk74wxiOCsS9M8y9IsNat648Oj2W/81WMpQW4xb1g+Te0cfWsn7dluWISgBNQMlANav7ZjpH+iUrdSomcWCIIg0MS5X9ouPvPhl3S4epba//a/dt/5xEjjQ9Yt1ltXlS7avOj8TYs2rl3as6hDaw2krGUQygNaj+AsqkiFMQlspJmzywSyQKeiGGzCeT44Unli16E7Hz5x270H9vWlU/ig5zig//GGFReuiY9Ohuet6+4frVcqY11F/N0vHntof6WRsuGZJcKlZ5VfeNHyKy9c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" alt="EducaFuturo" />`;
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
