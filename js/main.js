/* ============================================================
   CONFIGURACIÓN — completá estos datos con los del local.
   ============================================================ */
const CONFIG = {
  // WhatsApp en formato internacional, sin + ni espacios. Ej: "5491112345678"
  whatsapp: "5491139446309",
  instagram: "https://www.instagram.com/vago.cafe/",
  tiktok: "https://www.tiktok.com/@vago.cafe",
  maps: "https://www.google.com/maps/search/?api=1&query=Vago+Caf%C3%A9+Juncal+150+Ituzaing%C3%B3",
  // Horarios. Dejalo vacío ("") si todavía no los tenés.
  hours: "Lunes a sábados de 8 a 21 · Domingos de 9 a 21"
};

{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "$" + n.toLocaleString("es-AR");
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  /* ---------- Links ---------- */
  const waLink = (text) => CONFIG.whatsapp
    ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`
    : CONFIG.instagram;
  $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-ig]").forEach((a) => { a.href = CONFIG.instagram; a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-tiktok]").forEach((a) => { a.href = CONFIG.tiktok; a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-maps]").forEach((a) => { a.href = CONFIG.maps; a.target = "_blank"; a.rel = "noopener"; });
  $("#hours").textContent = CONFIG.hours || "Consultanos por WhatsApp";
  $("#year").textContent = new Date().getFullYear();
  $("#updated").textContent = MENU_UPDATED;

  /* ---------- Combo ---------- */
  $("#combo-name").textContent = COMBO.name;
  $("#combo-desc").textContent = COMBO.desc;
  $("#combo-price").textContent = money(COMBO.price);

  /* ---------- Menú del día ---------- */
  const DAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const today = new Date().getDay();
  let shownDay = today >= 1 && today <= 5 ? today : 1;

  const renderDaily = () => {
    $("#days").innerHTML = [1, 2, 3, 4, 5].map((d) =>
      `<button role="tab" data-day="${d}" aria-selected="${d === shownDay}" class="${d === today ? "today" : ""}">${DAYS[d]}</button>`
    ).join("");
    $("#daily-list").innerHTML = MENU_DEL_DIA[shownDay].map(([name, opts]) =>
      `<li>${esc(name)}${opts ? `<small>${esc(opts)}</small>` : ""}</li>`
    ).join("");
    $("#daily-note").textContent =
      today === 0 || today === 6 ? "Hoy es finde: no hay menú del día, pero salen las hamburguesas."
      : shownDay === today ? "Esto es lo que hay hoy." : "De lunes a viernes, al mediodía.";
  };
  $("#days").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    shownDay = +b.dataset.day; renderDaily();
  });
  renderDaily();

  /* ---------- Menú ---------- */
  let current = MENU[0].id;
  let query = "";

  const hl = (text) => {
    const safe = esc(text);
    if (!query) return safe;
    const n = norm(text), q = norm(query), i = n.indexOf(q);
    if (i < 0) return safe;
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  };

  const itemHTML = ([name, price, desc]) => {
    const variants = Array.isArray(price);
    return `<li class="item">
      <div class="item-row"><span class="item-name">${hl(name)}</span>${variants ? "" : `<span class="price">${money(price)}</span>`}</div>
      ${variants ? `<ul class="variants">${price.map(([v, p]) => `<li><span>${hl(v)}</span><span class="price">${money(p)}</span></li>`).join("")}</ul>` : ""}
      ${desc ? `<p class="item-desc">${hl(desc)}</p>` : ""}
    </li>`;
  };

  const groupHTML = (g, catName) => `<section class="group">
      ${catName ? `<p class="cat">${esc(catName)}</p>` : ""}
      <h3>${esc(g.name)}</h3>
      ${g.note ? `<p class="note">${esc(g.note)}</p>` : ""}
      <ul class="items">${g.items.map(itemHTML).join("")}</ul>
    </section>`;

  const matches = (item, group) => {
    const [name, price, desc] = item;
    const hay = [name, desc || "", group.name, group.note || "", ...(Array.isArray(price) ? price.map((v) => v[0]) : [])].join(" ");
    return norm(hay).includes(norm(query));
  };

  const renderTabs = () => {
    $("#tabs").innerHTML = MENU.map((c) =>
      `<button role="tab" data-id="${c.id}" aria-selected="${!query && c.id === current}">${esc(c.name)}</button>`
    ).join("");
  };

  const renderMenu = () => {
    renderTabs();
    let html = "";
    if (query) {
      MENU.forEach((c) => c.groups.forEach((g) => {
        const groupMatch = norm(g.name + " " + (g.note || "")).includes(norm(query));
        const items = groupMatch ? g.items : g.items.filter((it) => matches(it, g));
        if (items.length) html += groupHTML({ ...g, items }, c.name);
      }));
      if (!html) html = `<p class="empty">No encontramos “${esc(query)}” en el menú. Probá con otra palabra.</p>`;
    } else {
      const c = MENU.find((m) => m.id === current);
      html = c.groups.map((g) => groupHTML(g)).join("");
      if (c.extras) html += `<div class="extras"><b>Adicionales</b>${c.extras.map(([n, p]) => `<span>${esc(n)} <span class="price">+${money(p)}</span></span>`).join("")}</div>`;
    }
    $("#menu-body").innerHTML = html;
  };

  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    current = b.dataset.id; query = ""; $("#q").value = "";
    renderMenu();
    b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });
  $("#tabs").addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = MENU.findIndex((m) => m.id === current);
    const next = MENU[(i + (e.key === "ArrowRight" ? 1 : MENU.length - 1)) % MENU.length];
    current = next.id; renderMenu(); $(`#tabs [data-id="${current}"]`).focus();
  });
  $("#q").addEventListener("input", (e) => { query = e.target.value.trim(); renderMenu(); });

  renderMenu();
}
