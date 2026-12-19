// RVSP · tienda. Productos, ficha, filtros, interruptor blanco/negro y movimiento.
{
  const IG = "rvsp_____";
  const DM = "https://ig.me/m/" + IG;

  // ---------- Productos ----------
  // Para cada producto: id, cat, name, colors (n = nombre, hex, f = foto en p/), sizes (si tiene),
  // lead = color que se ve primero en el catálogo. Sin precios: siempre «Consultar precio».
  const SHOES = ["37", "38", "39", "40", "41", "42", "43", "44", "45"];
  const ROPA = ["S", "M", "L", "XL"];
  const PHONES = [];
  [15, 16, 17, 18].forEach((n) => ["", " Pro", " Pro Max"].forEach((t) => PHONES.push("iPhone " + n + t)));
  const BW = (k) => [{ n: "Blanco", hex: "#ffffff", f: k + "-blanco" }, { n: "Negro", hex: "#111111", f: k + "-negro" }];

  const P = [
    { id: "af1", cat: "zapatillas", name: "Air Force 1", sizes: SHOES, colors: BW("af1"), lead: 1 },
    { id: "am95", cat: "zapatillas", name: "Air Max 95", sizes: SHOES, colors: BW("am95"), lead: 0 },
    { id: "dunk", cat: "zapatillas", name: "Dunk", sizes: SHOES, colors: BW("dunk"), lead: 1 },
    { id: "shox", cat: "zapatillas", name: "Shox", sizes: SHOES, colors: BW("shox"), lead: 0 },
    { id: "tn", cat: "zapatillas", name: "TN", sizes: SHOES, colors: BW("tn"), lead: 1 },
    { id: "aj1", cat: "zapatillas", name: "Air Jordan 1 Low Travis Scott", sizes: SHOES, colors: [{ n: "Negro", hex: "#111111", f: "aj1-travis" }] },
    // Chaquetas: la talla se confirma por mensaje (askSize), no se elige en la web
    { id: "arcteryx", cat: "chaquetas", name: "Chaqueta Arc'teryx Gore-Tex", askSize: true, colors: [
      { n: "Negra", hex: "#111111", f: "arcteryx-negro" }, { n: "Blanca", hex: "#f2f2f2", f: "arcteryx-blanco" }] },
    { id: "corteiz", cat: "chaquetas", name: "Plumífero Corteiz", askSize: true, colors: [
      { n: "Negro", hex: "#111111", f: "corteiz-negro" }, { n: "Blanco", hex: "#f3efe2", f: "corteiz-blanco" }] },
    { id: "burberry", cat: "chaquetas", name: "Plumífero Burberry", askSize: true, colors: [{ n: "Negro", hex: "#1c1c1c", f: "burberry-negro" }] },
    { id: "stussy", cat: "chaquetas", name: "Plumífero Stüssy", askSize: true, colors: [{ n: "Negro", hex: "#111111", f: "stussy-negro" }] },
    { id: "pantalon", cat: "pantalones", name: "Vaquero ancho", sizes: ROPA, colors: [
      { n: "Negro", hex: "#111111", f: "pantalon-negro" }, { n: "Gris", hex: "#9a9a9a", f: "pantalon-gris" }, { n: "Azul", hex: "#4f7fb8", f: "pantalon-azul" }] },
    { id: "cartera", cat: "carteras", name: "Cartera", note: "Talla única", colors: [
      { n: "Negra", hex: "#1c1c1c", f: "cartera-negra" }, { n: "Blanca", hex: "#f2f2f2", f: "cartera-blanca" },
      { n: "Roja", hex: "#b8262a", f: "cartera-roja" }, { n: "Verde", hex: "#2f6b5e", f: "cartera-verde" },
      { n: "Amarilla", hex: "#e3b21c", f: "cartera-amarilla" }, { n: "Marrón", hex: "#5a3a2a", f: "cartera-marron" }] },
    { id: "funda", cat: "fundas", name: "Funda de iPhone", sizes: PHONES, select: true, colors: [
      { n: "Negra", hex: "#1c1c1c", f: "funda-negra" }, { n: "Blanca", hex: "#f2f2f2", f: "funda-blanca" },
      { n: "Roja", hex: "#c0123c", f: "funda-roja" }, { n: "Verde", hex: "#5c6b3c", f: "funda-verde" },
      { n: "Azul", hex: "#8fa3c8", f: "funda-azul" }, { n: "Rosa", hex: "#f0c8d4", f: "funda-rosa" }] }
  ];

  // Descripciones: de la versión anterior de la web (resumen de fuentes públicas).
  const DESC = {
    af1: { d: "El clásico de corte bajo, pensado para el día a día: cómodo y fácil de combinar.",
      b: ["Piel con perforaciones en la puntera para ventilar", "Amortiguación Air en el talón", "Suela de goma con buen agarre"], s: "Nike, Foot Locker" },
    am95: { d: "Silueta de capas con las unidades de aire visibles en el talón y el antepié.",
      b: ["Mezcla de cuero sintético, malla transpirable y refuerzos", "Amortiguación Air visible, pensada originalmente para correr", "Surcos de flexión en la suela para moverse con libertad"], s: "Nike" },
    dunk: { d: "Corte bajo de estilo retro, con capas cosidas y una suela de goma con dibujo de pivote.",
      b: ["Espuma ligera en la entresuela", "Acolchado en el cuello para comodidad", "El material varía según el modelo: cuero, cuero y ante, o cuero sintético"], s: "Nike, Dick's Sporting Goods" },
    shox: { d: "Columnas de amortiguación visibles en la suela que se comprimen al pisar y devuelven energía al andar.",
      b: ["Placas de estabilización sobre y bajo las columnas", "Suela con dibujo circular para tracción", "Perforaciones láser y malla para ventilar"], s: "Nike, reseñas de clientes" },
    tn: { d: "Amortiguación Max Air en el talón y el antepié, con una sensación de rebote y un ajuste firme.",
      b: ["Materiales sintéticos y textiles, suaves al tacto", "Buena estabilidad y apoyo", "Puede notarse algo rígida al principio: conviene un periodo de adaptación"], s: "Nike, RunRepeat (variante Ultra)" },
    aj1: { d: "Edición especial Travis Scott de la Air Jordan 1 Low, con detalles característicos de la colección.",
      b: ["Cuero y materiales sintéticos en la parte superior", "Logotipo Swoosh invertido en los laterales", "Amortiguación Air en el talón. Los colores cambian según el lanzamiento"], s: "Nike, tiendas de sneakers" },
    arcteryx: { d: "Chaqueta con capucha y membrana GORE-TEX, según su etiqueta.",
      b: ["Capucha ajustable con cordones", "Cremallera frontal y bolsillo con cremallera", "Puños con cierre de velcro"], s: "las fotos del producto" },
    corteiz: { d: "Plumífero acolchado con capucha. En negro, el interior de la capucha es amarillo.",
      b: ["Cierre de botones a presión", "Capucha con cordón ajustable", "Bolsillos laterales, puños elásticos y bajo ajustable"], s: "las fotos del producto" },
    burberry: { d: "Plumífero acolchado negro con el interior de la capucha de cuadros.",
      b: ["Cierre de cremallera y botones a presión", "Bolsillos laterales con cremallera", "Parche con logotipo en la manga"], s: "las fotos del producto" },
    stussy: { d: "Plumífero acolchado negro de acabado brillante, con el interior de la capucha plateado.",
      b: ["Cierre de cremallera", "Capucha amplia", "Bajo ajustable con cordón"], s: "las fotos del producto" },
    pantalon: { d: "Corte ancho y holgado, con cadera y muslo relajados que se abren hacia el bajo.",
      b: ["Algunos modelos de denim rígido, otros con algodón y elastano para más movimiento", "Cómodo de llevar todo el día", "Revisa la composición en la etiqueta antes de pedir"], s: "Tiendas de ropa (Levi's y otros)" },
    cartera: { d: "Cartera con estampado de chevrones, en seis colores. Talla única.", b: [], s: "" },
    funda: { d: "Funda con borde de goma que ayuda a absorber golpes y a sujetar mejor el móvil.",
      b: ["Borde de goma antideslizante", "Protección extra en las esquinas", "Revisa la compatibilidad exacta con tu modelo de iPhone"], s: "Speck, OtterBox (reseñas de clientes)" }
  };

  const CATS = [
    { id: "todo", name: "Todo" },
    { id: "zapatillas", name: "Zapatillas" },
    { id: "chaquetas", name: "Chaquetas" },
    { id: "pantalones", name: "Pantalones" },
    { id: "carteras", name: "Carteras" },
    { id: "fundas", name: "Fundas" }
  ];
  const SIZE_LABEL = { zapatillas: "Talla", pantalones: "Talla", fundas: "Modelo de iPhone" };
  const ACTION = { zapatillas: "Elegir color y talla", pantalones: "Elegir color y talla", carteras: "Elegir color", chaquetas: "Elegir color", fundas: "Elegir color y modelo de iPhone" };
  const SIZE_SUMMARY = { zapatillas: "37–45", pantalones: "S–XL", carteras: "Talla única", chaquetas: "Talla por mensaje", fundas: "iPhone 15–18" };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const img = (f, alt, lazy = true) => {
    const i = new Image(640, 640);
    i.src = "p/" + f + ".webp"; i.alt = alt; i.decoding = "async";
    if (lazy) i.loading = "lazy";
    return i;
  };
  const arrow = () => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 14 14"); s.setAttribute("aria-hidden", "true");
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", "M1 7h11M7.5 2.5 12 7l-4.5 4.5");
    s.appendChild(p);
    return s;
  };
  const byId = (id) => P.find((p) => p.id === id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  // en algunos visores (un iframe sin origen propio) cambiar la dirección puede fallar: no debe romper nada
  const setHash = (h) => { try { history.replaceState(null, "", h); } catch (_) { /* se queda la dirección anterior */ } };
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  let lenis = null; // scroll suave con rueda y trackpad (se crea abajo, junto a GSAP)
  let booted = false; // tras el arranque, los cambios de categoría se animan

  // Ir a una sección: con Lenis la página se desliza con frenada; sin él, el scroll del navegador.
  function goTo(target, instant) {
    if (lenis) lenis.scrollTo(target, instant ? { immediate: true } : { duration: 1.2 });
    else if (typeof target === "number") scrollTo({ top: target, behavior: instant || reduce.matches ? "auto" : "smooth" });
    else target.scrollIntoView({ behavior: instant || reduce.matches ? "auto" : "smooth" });
  }
  // con el menú o la ficha abiertos, la página de detrás no se mueve
  function syncLenis() {
    if (!lenis) return;
    menu.classList.contains("open") || sheet.open ? lenis.stop() : lenis.start();
  }

  // ---------- Instagram: en el móvil intenta abrir la app; si no está, la web ----------
  function openIG(e, url) {
    if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
    e.preventDefault();
    let left = false;
    const onVis = () => { if (document.hidden) left = true; };
    document.addEventListener("visibilitychange", onVis);
    location.href = "instagram://user?username=" + IG;
    setTimeout(() => {
      document.removeEventListener("visibilitychange", onVis);
      if (!left && !document.hidden) location.href = url;
    }, 1600);
  }
  $$("[data-ig]").forEach((a) => {
    a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("click", (e) => openIG(e, a.href));
  });

  // ---------- Aviso flotante (dentro de la ficha si está abierta) ----------
  let toastT;
  function toast(msg) {
    const host = sheet.open ? sheet : document.body;
    let t = $(".toast", host);
    if (!t) { t = el("div", "toast"); t.setAttribute("role", "status"); host.appendChild(t); }
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add("show"));
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 4200);
  }
  function copy(text) {
    const legacy = () => {
      try {
        const t = el("textarea"); t.value = text; t.setAttribute("readonly", "");
        t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
        (sheet.open ? sheet : document.body).appendChild(t);
        t.select(); document.execCommand("copy"); t.remove();
      } catch (err) {}
    };
    try { navigator.clipboard ? navigator.clipboard.writeText(text).catch(legacy) : legacy(); } catch (err) { legacy(); }
  }

  // ---------- Menú móvil ----------
  const burger = $(".burger"), menu = $("#menu");
  const setMenu = (open) => {
    // el menú empieza justo debajo de la barra, esté o no visible el aviso de arriba
    if (open) menu.style.top = Math.max(0, $(".nav").getBoundingClientRect().bottom) + "px";
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.inert = !open;
    syncLenis();
  };
  $$("#menu nav a").forEach((a, i) => a.style.setProperty("--i", i));
  setMenu(false);
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); burger.focus(); } });
  matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  // ---------- Catálogo ----------
  const grid = $("#grid"), filters = $("#filters"), bar = $(".filters__bar"), countEl = $("#cat-count");
  let current = "todo";

  const tabs = CATS.map((c) => {
    const b = el("button", "", c.name);
    b.type = "button"; b.setAttribute("role", "tab"); b.dataset.cat = c.id;
    const n = c.id === "todo" ? P.length : P.filter((p) => p.cat === c.id).length;
    b.appendChild(el("small", "", String(n)));
    b.addEventListener("click", () => setFilter(c.id));
    filters.appendChild(b);
    return b;
  });
  filters.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = tabs.findIndex((t) => t.dataset.cat === current);
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    setFilter(next.dataset.cat); next.focus();
  });
  function moveBar() {
    const t = tabs.find((x) => x.dataset.cat === current);
    if (!t) return;
    // ancho del texto (nombre + número), sin el relleno del botón; vale en una fila y en la rejilla del móvil
    const r = document.createRange();
    r.selectNodeContents(t);
    const tr = r.getBoundingClientRect(), fr = filters.getBoundingClientRect();
    const x = tr.left - fr.left - filters.clientLeft + filters.scrollLeft;
    const y = t.offsetTop + t.offsetHeight - 3;
    bar.style.width = tr.width + "px";
    bar.style.transform = "translate(" + x + "px," + y + "px)";
  }
  addEventListener("resize", moveBar);

  function card(p) {
    const a = el("a", "card");
    a.href = "#" + p.id;
    a.setAttribute("aria-label", p.name + ". " + (p.colors.length > 1 || p.sizes ? ACTION[p.cat] : "Ver y pedir"));
    const tile = el("div", "tile"), media = el("div", "media");
    const lead = p.colors[p.lead || 0];
    media.appendChild(img(lead.f, p.name + " " + lead.n.toLowerCase()));
    const alt = p.colors.find((c) => c !== lead);
    if (alt) { const i2 = img(alt.f, ""); media.appendChild(i2); a.dataset.alt = alt.n.toLowerCase(); }
    tile.appendChild(media);
    tile.appendChild(el("span", "tile__tag", p.colors.length + (p.colors.length === 1 ? " color" : " colores")));
    const go = el("span", "tile__go", p.sizes ? (p.select ? "Elegir modelo" : "Elegir talla") : p.colors.length > 1 ? "Elegir color" : "Ver y pedir");
    go.appendChild(arrow());
    tile.appendChild(go);
    const meta = el("div", "card__meta");
    meta.append(el("h3", "", p.name), el("p", "", "Consultar precio"));
    const dots = el("div", "dots");
    p.colors.forEach((c) => { const d = el("i"); d.style.setProperty("--c", c.hex); d.title = c.n; dots.appendChild(d); });
    dots.appendChild(el("span", "", SIZE_SUMMARY[p.cat]));
    a.append(tile, meta, dots);
    return a;
  }

  function setFilter(cat, opts = {}) {
    current = CATS.some((c) => c.id === cat) ? cat : "todo";
    tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.cat === current));
    tabs.forEach((t) => (t.tabIndex = t.dataset.cat === current ? 0 : -1));
    const list = current === "todo" ? P : P.filter((p) => p.cat === current);
    grid.textContent = "";
    list.forEach((p, i) => { const c = card(p); c.style.setProperty("--i", Math.min(i, 5)); grid.appendChild(c); });
    grid.classList.toggle("is-new", booted);
    countEl.textContent = list.length + (list.length === 1 ? " producto" : " productos") + " · precio por mensaje";
    $$(".nav__links a").forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + current));
    moveBar();
    fxCards();
    if (lenis) lenis.resize();
    if (opts.scroll) {
      // al abrir la web con #categoría, esperar a fuentes y ScrollTrigger para que nada deshaga el salto
      const go = () => goTo($("#catalogo"), opts.instant);
      opts.instant && document.fonts ? document.fonts.ready.then(() => requestAnimationFrame(go)) : go();
    }
  }

  // ---------- Ficha de producto ----------
  const sheet = $("#sheet"), sImg = $("#sheet-img"), sName = $("#sheet-name"), sDesc = $("#sheet-desc");
  const sColor = $("#sheet-color"), sThumbs = $("#sheet-thumbs"), sSizeBox = $("#sheet-size-box");
  const sSizeLabel = $("#sheet-size-label"), sSizes = $("#sheet-sizes"), sOrder = $("#sheet-order");
  const sMore = $("#sheet-more"), sList = $("#sheet-list"), sSrc = $("#sheet-src");
  let st = null; // estado de la ficha abierta

  function message() {
    const p = st.p;
    return "Hola, quiero pedir: " + p.name + " · Color " + st.color.n
      + (st.size ? " · " + (p.select ? "Modelo " : "Talla ") + st.size : "")
      + ". ¿Está disponible?" + (p.askSize ? " ¿Qué tallas tenéis?" : "");
  }
  function refreshOrder() {
    const p = st.p;
    sOrder.textContent = "";
    if (p.sizes && !st.size) {
      sOrder.setAttribute("aria-disabled", "true");
      sOrder.removeAttribute("href");
      sOrder.setAttribute("role", "link");
      sOrder.tabIndex = 0;
      sOrder.textContent = p.select ? "Elige tu modelo de iPhone" : "Elige tu talla";
    } else {
      sOrder.removeAttribute("aria-disabled");
      sOrder.removeAttribute("role");
      sOrder.removeAttribute("tabindex");
      sOrder.href = DM + "?text=" + encodeURIComponent(message());
      sOrder.append("Pedir por Instagram", arrow());
      sOrder.lastChild.classList.add("arr");
    }
  }
  sOrder.addEventListener("click", (e) => {
    if (sOrder.getAttribute("aria-disabled")) {
      e.preventDefault();
      const f = $(".size, .select", sSizes);
      if (f) f.focus();
      toast(st.p.select ? "Elige primero el modelo de iPhone" : "Elige primero tu talla");
      return;
    }
    copy(message());
    toast("Pedido copiado: pégalo en el chat si no aparece escrito");
    openIG(e, sOrder.href);
  });

  function pickColor(i, focus) {
    const p = st.p, c = p.colors[i];
    st.color = c;
    sColor.textContent = c.n;
    $$(".thumb", sThumbs).forEach((t, j) => { t.setAttribute("aria-checked", j === i); t.tabIndex = j === i ? 0 : -1; });
    if (focus) $$(".thumb", sThumbs)[i].focus();
    const src = "p/" + c.f + ".webp";
    if (!sImg.src.endsWith(src)) {
      sImg.classList.add("swap");
      sImg.src = src;
      sImg.alt = p.name + " " + c.n.toLowerCase();
      const show = () => requestAnimationFrame(() => sImg.classList.remove("swap"));
      sImg.complete ? show() : sImg.addEventListener("load", show, { once: true });
    }
    refreshOrder();
  }
  sThumbs.addEventListener("keydown", (e) => {
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!k) return;
    e.preventDefault();
    const n = st.p.colors.length, i = st.p.colors.indexOf(st.color);
    pickColor((i + k + n) % n, true);
  });

  function openSheet(p, colorName) {
    let ci = p.colors.findIndex((c) => colorName && c.n.toLowerCase() === colorName.toLowerCase());
    if (ci < 0) ci = p.lead || 0;
    st = { p, color: p.colors[ci], size: "" };
    sName.textContent = p.name;
    const ds = DESC[p.id] || { d: "", b: [], s: "" };
    sDesc.textContent = ds.d;
    sList.textContent = "";
    ds.b.forEach((t) => sList.appendChild(el("li", "", t)));
    sSrc.textContent = ds.s ? "Información basada en: " + ds.s + ". Materiales y acabados pueden variar: confírmalos antes de pedir." : "";
    sMore.hidden = !ds.b.length;
    sMore.open = false;

    sThumbs.textContent = "";
    p.colors.forEach((c, i) => {
      const b = el("button", "thumb");
      b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-label", c.n);
      b.appendChild(img(c.f, "", false));
      b.addEventListener("click", () => pickColor(i));
      b.addEventListener("pointerenter", () => { new Image().src = "p/" + c.f + ".webp"; }, { once: true });
      sThumbs.appendChild(b);
    });

    sSizes.textContent = "";
    if (p.sizes) {
      sSizeBox.hidden = false;
      sSizeLabel.textContent = SIZE_LABEL[p.cat];
      if (p.select) {
        const sel = el("select", "select");
        sel.setAttribute("aria-label", SIZE_LABEL[p.cat]);
        const o0 = el("option", "", "Elige tu modelo"); o0.value = ""; sel.appendChild(o0);
        p.sizes.forEach((s) => { const o = el("option", "", s); o.value = s; sel.appendChild(o); });
        sel.addEventListener("change", () => { st.size = sel.value; refreshOrder(); });
        sSizes.className = "";
        sSizes.appendChild(sel);
      } else {
        sSizes.className = "sizes";
        sSizes.setAttribute("role", "group"); sSizes.setAttribute("aria-label", SIZE_LABEL[p.cat]);
        p.sizes.forEach((s) => {
          const b = el("button", "size", s);
          b.type = "button"; b.setAttribute("aria-pressed", "false");
          b.addEventListener("click", () => {
            $$(".size", sSizes).forEach((x) => x.setAttribute("aria-pressed", x === b));
            st.size = s; refreshOrder();
          });
          sSizes.appendChild(b);
        });
      }
    } else {
      sSizeBox.hidden = false;
      sSizeLabel.textContent = p.askSize ? "Talla: pregúntanos por Instagram y te decimos cuáles hay." : p.note || "";
      sSizes.className = "";
    }

    sImg.src = "p/" + st.color.f + ".webp";
    sImg.alt = p.name + " " + st.color.n.toLowerCase();
    stage.classList.toggle("multi", p.colors.length > 1);
    pickColor(ci);
    const wasOpen = sheet.open;
    if (!wasOpen) sheet.showModal();
    sheet.scrollTop = 0;
    syncLenis();
    if (!wasOpen) { stopFly(); trip = null; sImg.classList.remove("hold"); if (flyFrom) flyIn(flyFrom); }
    setHash("#" + p.id);
  }
  // Arrastrar la foto a un lado (dedo o ratón) pasa al otro color; en vertical la ficha se desplaza como siempre
  const stage = $(".sheet__stage");
  let sw = null;
  stage.addEventListener("dragstart", (e) => e.preventDefault());
  stage.addEventListener("pointerdown", (e) => {
    if (!st || st.p.colors.length < 2 || e.button) return;
    sw = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), on: false };
  });
  stage.addEventListener("pointermove", (e) => {
    if (!sw || e.pointerId !== sw.id) return;
    const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
    if (!sw.on) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { sw = null; return; }
      if (Math.abs(dx) < 10) return;
      sw.on = true;
      stage.setPointerCapture(sw.id);
      stage.classList.add("grabbing");
    }
    sImg.style.transform = "translateX(" + dx + "px)";
  });
  const endSwipe = (e) => {
    if (!sw) return;
    const s = sw;
    sw = null;
    if (!s.on) return;
    stage.classList.remove("grabbing");
    sImg.style.transform = "";
    const dx = e.clientX - s.x, v = Math.abs(dx) / Math.max(1, performance.now() - s.t);
    if (e.type === "pointerup" && (Math.abs(dx) > 60 || (Math.abs(dx) > 20 && v > 0.4))) {
      const n = st.p.colors.length, i = st.p.colors.indexOf(st.color);
      pickColor((i + (dx < 0 ? 1 : -1) + n) % n);
    }
  };
  stage.addEventListener("pointerup", endSwipe);
  stage.addEventListener("pointercancel", endSwipe);

  $(".sheet__close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => {
    if (e.target !== sheet) return;
    const r = sheet.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sheet.close();
  });
  sheet.addEventListener("close", () => {
    if (st && location.hash.slice(1).startsWith(st.p.id)) setHash("#catalogo");
    flyBack();
    syncLenis();
  });

  // ---------- La foto viaja ----------
  // Al tocar un producto, su mosaico gris con la foto se convierte en el escenario de la ficha mientras
  // la ficha entra; al cerrar (si no cambiaste de color) vuelve a su sitio en el catálogo.
  // Se dibuja en una capa «popover» para quedar por encima de la ficha. Sin soporte o con «reducir movimiento», no hay viaje.
  const canFly = "showPopover" in HTMLElement.prototype && "animate" in HTMLElement.prototype && typeof DOMMatrix === "function";
  const fly = el("div", "fly"), flyImg = el("img"), flyTag = el("span", "tile__tag");
  fly.setAttribute("aria-hidden", "true");
  if (canFly) { fly.setAttribute("popover", "manual"); flyImg.alt = ""; fly.append(flyImg, flyTag); }
  // la etiqueta («2 colores») viaja con la foto: se apaga al salir y se enciende al llegar, para que el relevo no se note
  const tagFor = (tile) => { const t = $(".tile__tag", tile); flyTag.textContent = t ? t.textContent : ""; flyTag.hidden = !t; };
  // la capa entra en la página en el primer vuelo, ya con su foto
  const launch = () => { if (!fly.isConnected) document.body.appendChild(fly); fly.showPopover(); };
  const DRAWER = "cubic-bezier(.32, .72, 0, 1)";
  let flyFrom = null, trip = null, flyAnims = [], flyId = 0, flyUndo = null;
  const box = (r) => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
  const onScreen = (r) => r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  const padPct = (im, w) => (parseFloat(getComputedStyle(im).paddingLeft) / w) * 100;
  // corta el vuelo en curso; si era una vuelta, el mosaico reaparece ya (antes de que otro vuelo lo vacíe)
  function stopFly() {
    flyId++;
    const undo = flyUndo;
    flyUndo = null;
    flyAnims.forEach((a) => a.cancel());
    flyAnims = [];
    if (canFly && fly.isConnected && fly.matches(":popover-open")) fly.hidePopover();
    stage.classList.remove("flying");
    if (undo) undo();
  }
  // cómo se ve ahora la foto en su mosaico: escala y desplazamiento del efecto de scroll, opacidad y margen
  function tileLook(tile) {
    const media = $(".media", tile), w = tile.getBoundingClientRect().width;
    const cs = getComputedStyle(media);
    return { transform: cs.transform, opacity: cs.opacity, padding: padPct($("img", media), w) + "%" };
  }
  function flyIn(tile) {
    if (!canFly || reduce.matches) return;
    const r0 = tile.getBoundingClientRect();
    if (!onScreen(r0)) return;
    stopFly();
    const id = flyId, look = tileLook(tile);
    // dónde quedará el escenario cuando la ficha termine de entrar: se descuenta su desplazamiento actual
    const m = new DOMMatrix(getComputedStyle(sheet).transform), sr = stage.getBoundingClientRect();
    const r1 = new DOMRect(sr.left - m.m41, sr.top - m.m42, sr.width, sr.height);
    flyImg.src = sImg.src;
    tagFor(tile);
    launch();
    tile.classList.add("away");
    sImg.classList.add("hold");
    stage.classList.add("flying");
    trip = { tile, color: st.color };
    const opt = { duration: 560, easing: DRAWER, fill: "both" };
    flyAnims = [
      fly.animate([box(r0), box(r1)], opt),
      flyImg.animate([look, { transform: "none", opacity: 1, padding: padPct(sImg, r1.width) + "%" }], opt),
      flyTag.animate([{ opacity: 1 }, { opacity: 0, offset: 0.3 }, { opacity: 0 }], opt)
    ];
    flyAnims[0].finished.then(() => { if (id === flyId) { sImg.classList.remove("hold"); stopFly(); } }, () => {});
  }
  function flyBack() {
    const t = trip;
    trip = null;
    stopFly();
    if (!t) { sImg.classList.remove("hold"); return; }
    const restore = () => t.tile.classList.remove("away");
    const r1 = t.tile.getBoundingClientRect();
    if (reduce.matches || !t.tile.isConnected || !onScreen(r1) || !st || st.color !== t.color) { restore(); sImg.classList.remove("hold"); return; }
    const id = flyId, look = tileLook(t.tile), r0 = stage.getBoundingClientRect();
    // si el navegador ya quitó la ficha (sin transición de salida), no hay desde dónde volar
    if (!r0.width || !r0.height) { restore(); sImg.classList.remove("hold"); return; }
    flyImg.src = sImg.src;
    tagFor(t.tile);
    launch();
    sImg.classList.add("hold");
    const opt = { duration: 420, easing: DRAWER, fill: "both" };
    flyAnims = [
      fly.animate([box(r0), box(r1)], opt),
      flyImg.animate([{ transform: "none", opacity: 1, padding: padPct(sImg, r0.width) + "%" }, look], opt),
      flyTag.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], opt)
    ];
    flyUndo = restore;
    flyAnims[0].finished.then(() => { if (id === flyId) { sImg.classList.remove("hold"); stopFly(); } }, () => {});
  }

  // ---------- Rutas por #nombre ----------
  function route(hash, fromLoad) {
    const h = (hash || "").replace(/^#/, "");
    if (CATS.some((c) => c.id === h && h !== "todo")) { setFilter(h, { scroll: true, instant: fromLoad }); return true; }
    const [id, color] = h.split("-");
    const p = byId(id);
    if (p) { if (fromLoad) setFilter("todo"); openSheet(p, color); return true; }
    return false;
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || a.classList.contains("skip")) return;
    let h = a.getAttribute("href");
    // con ratón, si la tarjeta está enseñando su otro color, la ficha abre en ese color
    if (a.dataset.alt && fine.matches && a.matches(":hover")) h += "-" + a.dataset.alt;
    flyFrom = a.querySelector(".tile");
    const routed = route(h);
    flyFrom = null;
    if (routed) { e.preventDefault(); setHash(h); return; }
    const id = h.slice(1), t = id === "top" ? 0 : id && document.getElementById(id);
    if (t === 0 || t) {
      e.preventDefault();
      setHash(h);
      goTo(t);
      // con teclado, el foco pasa a la sección a la que se ha ido
      if (t && !e.detail) { if (!t.hasAttribute("tabindex")) t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    }
  });
  addEventListener("hashchange", () => route(location.hash));

  // ---------- Blanco o negro ----------
  const bw = $("#blanco-negro"), bwRow = $("#bw-row");
  P.filter((p) => p.cat === "zapatillas" && p.colors.length === 2).forEach((p, i) => {
    const a = el("a", "bw__item");
    a.href = "#" + p.id + "-blanco";
    a.dataset.id = p.id;
    const tile = el("div", "tile"), media = el("div", "media");
    [img(p.colors[0].f, p.name + " blanca"), img(p.colors[1].f, p.name + " negra")].forEach((im) => {
      im.dataset.alt = im.alt;
      im.style.setProperty("--d", i * 0.07 + "s");
      media.appendChild(im);
    });
    tile.appendChild(media);
    a.append(tile, el("h3", "", p.name));
    bwRow.appendChild(a);
  });
  function setTone(tone, focus) {
    bw.dataset.tone = tone;
    $$(".switch button", bw).forEach((b) => {
      const on = b.dataset.tone === tone;
      b.setAttribute("aria-checked", on);
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    // el enlace y el texto alternativo siguen al color que se ve
    $$(".bw__item", bw).forEach((a) => {
      a.setAttribute("href", "#" + a.dataset.id + "-" + tone);
      const [w, k] = a.querySelectorAll("img");
      w.alt = tone === "blanco" ? w.dataset.alt : "";
      k.alt = tone === "negro" ? k.dataset.alt : "";
    });
  }
  $$(".switch button", bw).forEach((b) => b.addEventListener("click", () => setTone(b.dataset.tone)));
  $(".switch", bw).addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    setTone(bw.dataset.tone === "blanco" ? "negro" : "blanco", true);
  });
  setTone("blanco");

  // En pantallas estrechas la fila se desliza a los lados. Con el dedo ya funciona;
  // con ratón o en el panel lateral hacen falta las flechas, la barra y el arrastre.
  const rail = $("#bw-rail"), railThumb = $(".rail__thumb", rail), railBtns = $$(".rail__btn", rail);
  function railUpdate() {
    const max = bwRow.scrollWidth - bwRow.clientWidth;
    rail.hidden = max < 4;
    if (rail.hidden) return;
    const x = Math.min(Math.max(bwRow.scrollLeft, 0), max), k = bwRow.clientWidth / bwRow.scrollWidth;
    railThumb.style.width = k * 100 + "%";
    railThumb.style.transform = "translateX(" + (x / max) * (1 / k - 1) * 100 + "%)";
    railBtns[0].setAttribute("aria-disabled", String(x < 4));
    railBtns[1].setAttribute("aria-disabled", String(x > max - 4));
  }
  function railStep() {
    const it = $(".bw__item", bwRow), cs = getComputedStyle(bwRow);
    const w = it.offsetWidth + (parseFloat(cs.columnGap) || 0);
    return Math.max(1, Math.floor((bwRow.clientWidth - parseFloat(cs.paddingLeft)) / w)) * w;
  }
  railBtns.forEach((b) => b.addEventListener("click", () => {
    if (b.getAttribute("aria-disabled") === "true") return;
    bwRow.scrollBy({ left: +b.dataset.dir * railStep(), behavior: reduce.matches ? "auto" : "smooth" });
  }));
  bwRow.addEventListener("scroll", railUpdate, { passive: true });
  addEventListener("resize", railUpdate);
  railUpdate();

  let drag = null, dragged = false;
  bwRow.addEventListener("dragstart", (e) => e.preventDefault());
  bwRow.addEventListener("pointerdown", (e) => {
    dragged = false;
    if (e.pointerType !== "mouse" || e.button !== 0 || bwRow.scrollWidth - bwRow.clientWidth < 4) return;
    drag = { id: e.pointerId, x: e.clientX, left: bwRow.scrollLeft, on: false };
  });
  bwRow.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.on) {
      if (Math.abs(dx) < 6) return;
      drag.on = dragged = true;
      bwRow.setPointerCapture(drag.id);
      bwRow.classList.add("dragging");
    }
    bwRow.scrollLeft = drag.left - dx;
  });
  const endDrag = () => {
    if (!drag) return;
    const on = drag.on;
    drag = null;
    if (!on) return;
    setTimeout(() => { dragged = false; }, 0);
    // al soltar, se coloca en el modelo más cercano
    const pad = parseFloat(getComputedStyle(bwRow).scrollPaddingLeft) || 0, rowL = bwRow.getBoundingClientRect().left;
    let best = bwRow.scrollLeft, bestD = Infinity;
    $$(".bw__item", bwRow).forEach((it) => {
      const t = bwRow.scrollLeft + it.getBoundingClientRect().left - rowL - pad, d = Math.abs(t - bwRow.scrollLeft);
      if (d < bestD) { bestD = d; best = t; }
    });
    bwRow.classList.remove("dragging");
    bwRow.scrollTo({ left: best, behavior: reduce.matches ? "auto" : "smooth" });
  };
  bwRow.addEventListener("pointerup", endDrag);
  bwRow.addEventListener("pointercancel", endDrag);
  // tras arrastrar no se abre la ficha del modelo que estaba debajo del ratón
  bwRow.addEventListener("click", (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);

  // ---------- Chat de ejemplo: aparece al llegar ----------
  const phone = $(".phone");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { phone.classList.add("in"); io.disconnect(); } }), { threshold: 0.3 });
    io.observe(phone);
  } else phone.classList.add("in");

  // ---------- Movimiento con GSAP + ScrollTrigger ----------
  // Cada foto de producto: escala 0.7 → 1.2 y opacidad 0 → 1 en 600px de scroll (power2.out),
  // y se mueve un 20 % más lenta que el scroll dentro de su marco.
  const G = window.gsap && window.ScrollTrigger;
  if (G) gsap.registerPlugin(ScrollTrigger);
  // Scroll suave: con rueda o trackpad la página se desliza con inercia y las fotos y la portada la siguen
  // sin saltos; con el dedo y el teclado sigue el scroll nativo. Las filas laterales se mueven por su cuenta.
  if (window.Lenis && !reduce.matches) {
    lenis = new Lenis({ lerp: 0.1, allowNestedScroll: true, autoRaf: !G });
    if (G) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }
  let cardFx = [];

  function photoFx(media) {
    const frame = media.parentElement;
    const a = gsap.fromTo(media, { scale: 0.7, opacity: 0 }, {
      scale: 1.2, opacity: 1, ease: "power2.out",
      scrollTrigger: { trigger: frame, start: "top bottom", end: "+=600", scrub: true }
    });
    // la página avanza D px y la foto baja 0.2·D dentro del marco: en pantalla recorre 0.8·D
    const dist = () => innerHeight + frame.offsetHeight;
    const b = gsap.fromTo(media, { y: () => -0.1 * dist() }, {
      y: () => 0.1 * dist(), ease: "none",
      scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true }
    });
    return [a, b];
  }
  function fxCards() {
    if (!G) return;
    cardFx.forEach((t) => { if (t.scrollTrigger) t.scrollTrigger.kill(); t.kill(); });
    cardFx = [];
    if (reduce.matches) return;
    $$(".media", grid).forEach((m) => cardFx.push(...photoFx(m)));
    ScrollTrigger.refresh();
  }

  if (G) {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      $$(".bw__item .media").forEach((m) => photoFx(m));
      // Portada en capas: la palabra RVSP (fondo) va más lenta que el scroll,
      // las zapatillas (delante) algo más rápidas y el texto a la velocidad normal.
      const stage = $(".hero__stage");
      const top0 = () => stage.getBoundingClientRect().top + scrollY;
      const range = () => stage.offsetHeight + top0();
      const trig = () => ({ trigger: stage, start: () => "top " + top0(), end: "bottom top", scrub: true, invalidateOnRefresh: true });
      gsap.to(".hero__word", { y: () => 0.35 * range(), ease: "none", scrollTrigger: trig() });
      gsap.to(".hero__shoes", { y: () => -0.1 * range(), ease: "none", scrollTrigger: trig() });
    });
    reduce.addEventListener("change", fxCards);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { moveBar(); ScrollTrigger.refresh(); });
  } else if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveBar);

  // ---------- Arranque ----------
  setFilter("todo");
  if (location.hash) route(location.hash, true);
  booted = true;
}
