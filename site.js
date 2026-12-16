// RVSP · v4. Fotos p/, fotogramas 360 en spin/<foto>/01.webp … 24.webp (opcionales).
(function () {
  var IG = "rvsp_____", DM = "https://ig.me/m/" + IG, FR = 24;
  var SHOES = ["37","38","39","40","41","42","43","44","45"], ROPA = ["S","M","L","XL"], PHONES = [];
  [15,16,17,18].forEach(function (n) { ["", " Pro", " Pro Max"].forEach(function (t) { PHONES.push("iPhone " + n + t); }); });
  var P = [
    { id:"af1", cat:"zapatillas", name:"Air Force 1", sizes:SHOES, colors:[{n:"Blanco",hex:"#fff",f:"af1-blanco"},{n:"Negro",hex:"#111",f:"af1-negro"}] },
    { id:"am95", cat:"zapatillas", name:"Air Max 95", sizes:SHOES, colors:[{n:"Blanco",hex:"#fff",f:"am95-blanco"},{n:"Negro",hex:"#111",f:"am95-negro"}] },
    { id:"dunk", cat:"zapatillas", name:"Dunk", sizes:SHOES, colors:[{n:"Blanco",hex:"#fff",f:"dunk-blanco"},{n:"Negro",hex:"#111",f:"dunk-negro"}] },
    { id:"shox", cat:"zapatillas", name:"Shox", sizes:SHOES, colors:[{n:"Blanco",hex:"#fff",f:"shox-blanco"},{n:"Negro",hex:"#111",f:"shox-negro"}] },
    { id:"tn", cat:"zapatillas", name:"TN", sizes:SHOES, colors:[{n:"Blanco",hex:"#fff",f:"tn-blanco"},{n:"Negro",hex:"#111",f:"tn-negro"}] },
    { id:"aj1", cat:"zapatillas", name:"Air Jordan 1 Low Travis Scott", sizes:SHOES, colors:[{n:"Único",hex:"#8a6a3a",f:"aj1-travis"}] },
    { id:"pantalon", cat:"pantalones", name:"Pantalón vaquero ancho", sizes:ROPA, colors:[{n:"Negro",hex:"#111",f:"pantalon-negro"},{n:"Gris",hex:"#9a9a9a",f:"pantalon-gris"},{n:"Azul",hex:"#4f7fb8",f:"pantalon-azul"}] },
    { id:"cartera", cat:"carteras", name:"Cartera", colors:[{n:"Amarilla",hex:"#e3b21c",f:"cartera-amarilla"},{n:"Negra",hex:"#1c1c1c",f:"cartera-negra"},{n:"Roja",hex:"#b8262a",f:"cartera-roja"},{n:"Verde",hex:"#2f6b5e",f:"cartera-verde"},{n:"Blanca",hex:"#f2f2f2",f:"cartera-blanca"},{n:"Marrón",hex:"#5a3a2a",f:"cartera-marron"}] },
    { id:"funda", cat:"fundas", name:"Funda de iPhone", sizes:PHONES, select:true, colors:[{n:"Negra",hex:"#1c1c1c",f:"funda-negra"},{n:"Blanca",hex:"#f2f2f2",f:"funda-blanca"},{n:"Roja",hex:"#c0123c",f:"funda-roja"},{n:"Verde",hex:"#5c6b3c",f:"funda-verde"},{n:"Azul",hex:"#8fa3c8",f:"funda-azul"},{n:"Rosa",hex:"#f0c8d4",f:"funda-rosa"}] }
  ];
  var LABEL = { zapatillas:"Talla", pantalones:"Talla", fundas:"Modelo" };

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function toast(msg) {
    var t = document.querySelector(".toast");
    if (!t) { t = el("div", "toast"); t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; requestAnimationFrame(function () { t.classList.add("show"); });
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 3600);
  }
  function probe(file, cb) { var im = new Image(); im.onload = function () { cb(true); }; im.onerror = function () { cb(false); }; im.src = "spin/" + file + "/01.webp"; }

  // Visor 360: arrastrar o flechas; solo si hay fotogramas.
  function viewer(stage, file, alt) {
    var still = new Image(); still.alt = alt; still.decoding = "async"; still.src = "p/" + file + ".webp";
    var frames = [], idx = 0, bar = el("div", "sheet__bar"), fill = el("i"), hint = el("span", "sheet__hint", "Arrastra para girar · 360°");
    bar.appendChild(fill); stage.innerHTML = ""; stage.append(still, bar, hint);
    function show(i) { if (!frames.length) return; idx = (i % FR + FR) % FR; still.src = frames[idx].src; fill.style.width = ((idx + 1) / FR * 100) + "%"; }
    var sx = null, si = 0;
    stage.onpointerdown = function (e) { if (!frames.length) return; sx = e.clientX; si = idx; stage.setPointerCapture(e.pointerId); };
    stage.onpointermove = function (e) { if (sx === null) return; show(si + Math.round((e.clientX - sx) / 12)); };
    stage.onpointerup = stage.onpointercancel = function () { sx = null; };
    stage.onkeydown = function (e) { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); };
    probe(file, function (ok) {
      if (!ok) return;
      for (var k = 1; k <= FR; k++) { var f = new Image(); f.src = "spin/" + file + "/" + String(k).padStart(2, "0") + ".webp"; frames.push(f); }
      bar.classList.add("on"); hint.classList.add("on"); show(0);
    });
    return { setFile: function (f, a) { file = f; still.alt = a; still.src = "p/" + f + ".webp"; } };
  }

  // Abre el producto en la hoja: color, talla y pedido.
  var sheet = null;
  function open(p) {
    if (!sheet) { sheet = el("dialog", "sheet"); sheet.setAttribute("aria-label", "Producto"); document.body.appendChild(sheet);
      sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); }); }
    sheet.innerHTML = "";
    var close = el("button", "sheet__close", "×"); close.type = "button"; close.setAttribute("aria-label", "Cerrar");
    close.onclick = function () { sheet.close(); };
    var grid = el("div", "sheet__grid"), stage = el("div", "sheet__media");
    stage.tabIndex = 0; stage.setAttribute("role", "img"); stage.setAttribute("aria-label", "Imagen de " + p.name + ". Usa las flechas del teclado para girarla.");
    var info = el("div", "sheet__info"), h = el("h2", "", p.name), price = el("p", "price", "Consultar precio");
    var color = p.colors[0].n, size = "";
    var cl = el("p", "lbl", "Color: "), cb = el("b", "", color); cl.appendChild(cb);
    var sw = el("div", "row"); sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Color");
    var v = viewer(stage, p.colors[0].f, p.name);
    var swBtns = p.colors.map(function (c, k) {
      var b = el("button", "sw"); b.type = "button"; b.setAttribute("aria-label", c.n); b.setAttribute("aria-pressed", k === 0);
      var d = el("i"); d.style.setProperty("--c", c.hex); b.appendChild(d);
      b.onclick = function () { swBtns.forEach(function (x, j) { x.setAttribute("aria-pressed", j === k); }); color = c.n; cb.textContent = c.n; v.setFile(c.f, p.name + " " + c.n); refresh(); };
      sw.appendChild(b); return b;
    });
    info.append(h, price, cl, sw);
    if (p.sizes) {
      var sl = el("p", "lbl", (LABEL[p.cat] || "Talla") + ": ");
      info.appendChild(sl);
      if (p.select) {
        var sel = el("select", "select"); sel.setAttribute("aria-label", "Modelo de iPhone");
        var first = el("option", "", "Elige tu modelo"); first.value = ""; sel.appendChild(first);
        p.sizes.forEach(function (s) { var o = el("option", "", s); o.value = s; sel.appendChild(o); });
        sel.onchange = function () { size = sel.value; refresh(); };
        info.appendChild(sel);
      } else {
        var row = el("div", "row"); row.setAttribute("role", "group"); row.setAttribute("aria-label", "Talla");
        p.sizes.forEach(function (s) {
          var b = el("button", "sz", s); b.type = "button"; b.setAttribute("aria-pressed", "false");
          b.onclick = function () { size = s; [].forEach.call(row.children, function (x) { x.setAttribute("aria-pressed", x === b); }); refresh(); };
          row.appendChild(b);
        });
        info.appendChild(row);
      }
    }
    var order = el("a", "btn sheet__order"); order.target = "_blank"; order.rel = "noopener";
    var t = el("span", "", ""), arr = el("span", "arr", "→"); order.append(t, arr);
    info.appendChild(order);
    info.appendChild(el("p", "sheet__note", "El precio y el envío se confirman en el chat de Instagram. Tu pedido queda escrito en el mensaje."));
    function refresh() {
      var need = !!p.sizes;
      if (need && !size) {
        order.setAttribute("aria-disabled", "true"); order.removeAttribute("target"); order.href = "#";
        t.textContent = p.select ? "Elige tu modelo" : "Elige una talla";
        order.onclick = function (e) { e.preventDefault(); toast(p.select ? "Elige el modelo de iPhone" : "Elige una talla primero"); };
      } else {
        var msg = "Hola, quiero pedir: " + p.name + " · Color " + color + (need ? " · " + (p.select ? "Modelo " : "Talla ") + size : "");
        order.removeAttribute("aria-disabled"); order.href = DM + "?text=" + encodeURIComponent(msg); order.target = "_blank";
        t.textContent = "Pedir por Instagram ";
        order.onclick = function () { try { navigator.clipboard && navigator.clipboard.writeText(msg).catch(function () {}); } catch (e) {} toast("Pedido copiado, pégalo en Instagram si no se rellena"); };
      }
    }
    refresh();
    grid.append(stage, info); sheet.append(close, grid); sheet.showModal();
  }

  function article(p, i) {
    var a = el("article", "art rv"); a.tabIndex = 0; a.setAttribute("role", "button"); a.setAttribute("aria-label", "Ver " + p.name);
    a.style.setProperty("--dl", (i % 3) * 110 + "ms");
    var frame = el("div", "art__frame"), img = new Image(); img.alt = p.name; img.decoding = "async"; img.loading = "lazy"; img.src = "p/" + p.colors[0].f + ".webp";
    frame.append(img, el("span", "art__num", String(i + 1).padStart(2, "0")));
    var cta = el("div", "art__cta"); cta.append(el("span", "", p.sizes ? "Elige color y talla" : "Elige color"), el("span", "", "→"));
    frame.appendChild(cta);
    var meta = el("div", "art__meta"), h = el("h3", "", p.name), c = el("span", "", p.colors.length + (p.colors.length === 1 ? " color" : " colores"));
    meta.append(h, c);
    var dots = el("div", "art__dots");
    p.colors.slice(0, 6).forEach(function (col) { var d = el("i"); d.style.setProperty("--c", col.hex); dots.appendChild(d); });
    a.append(frame, meta, dots);
    a.onclick = function () { open(p); };
    a.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(p); } };
    return a;
  }

  function render(target, list) { target.innerHTML = ""; list.forEach(function (p, i) { target.appendChild(article(p, i)); }); observe(); }
  var io = null;
  function observe() {
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.15 });
    document.querySelectorAll(".rv:not(.in)").forEach(function (n) { io.observe(n); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("js");
    var top = document.querySelector(".top");
    function onScroll() { if (!top || top.dataset.hero !== "1") return; var past = scrollY > window.innerHeight * 0.6; top.classList.toggle("solid", past); top.classList.toggle("light", !past); }
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    var home = document.getElementById("home-grid");
    if (home) render(home, P.filter(function (p) { return ["af1","am95","cartera","funda","pantalon","dunk"].indexOf(p.id) > -1; }));
    var grid = document.getElementById("grid");
    if (grid) {
      var c = document.body.dataset.cat || new URLSearchParams(location.search).get("c");
      var list = c ? P.filter(function (p) { return p.cat === c; }) : P;
      var names = { zapatillas:"Zapatillas", pantalones:"Pantalones", carteras:"Carteras", fundas:"Fundas" };
      if (c && names[c]) document.getElementById("shop-title").textContent = names[c]; document.title = (c && names[c] ? names[c] : "Tienda") + " · RVSP";
      var n = list.length;
      document.getElementById("shop-count").textContent = n + (n === 1 ? " producto" : " productos") + " · pide por Instagram";
      document.getElementById("empty").hidden = n > 0;
      render(grid, list);
    }
    observe();
  });
})();
