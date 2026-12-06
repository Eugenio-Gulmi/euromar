/* Píxel propio de GB (solo el píxel). Generado por ~/dev/tools/medicion/hacer_pixel_solo.py desde medicion.js: no editar a mano. */
(function (w, d) {
  var KEY = "euromar_cookies", host = location.hostname.replace(/^www\./, "");
  (function () {
    if (w.gbPixel || navigator.webdriver || !w.fetch || !w.URLSearchParams) return;
    var API = "https://app.gb-grp.com/pi/", QK = "gb_px_q", cola = [], anon = [], tok = null, tokExp = 0, ocupado = false, fallos = 0, timer = null, vistas = 0;
    function si() { // "si" guardado, o sin elección fuera de Europa
      try {
        var v = localStorage.getItem(KEY); if (v) return v === "si";
        var z = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        return !(/^Europe\//.test(z) || /^Atlantic\/(Canary|Madeira|Azores|Reykjavik)$/.test(z));
      } catch (e) { return false; }
    }
    function rid() { var a = new Uint8Array(16), s = ""; w.crypto.getRandomValues(a); for (var i = 0; i < 16; i++) s += (a[i] + 256).toString(16).slice(1); return s; }
    function atrib() {
      var p = new URLSearchParams(location.search), r = "";
      try { r = d.referrer ? new URL(d.referrer).hostname : ""; } catch (e) {}
      return { us: p.get("utm_source") || "", um: p.get("utm_medium") || "", uc: p.get("utm_campaign") || p.get("gad_campaignid") || "",
        clk: p.get("gclid") || p.get("gbraid") || p.get("wbraid") ? "google" : p.get("fbclid") ? "meta" : p.get("msclkid") ? "bing" : "",
        ref: r, land: location.pathname };
    }
    function sesion() { // solo con consentimiento: visitante (localStorage) y sesión (30 min sin actividad o campaña nueva)
      try {
        var v = localStorage.getItem("gb_vid"), ahora = Date.now(), a = atrib(), o = null;
        if (!v) { v = rid(); localStorage.setItem("gb_vid", v); }
        try { o = JSON.parse(localStorage.getItem("gb_ses")); } catch (e) {}
        if (o && !(o.id && o.a)) o = null;
        var interno = !a.us && !a.clk && a.ref.replace(/^www\./, "") === host;
        var otra = o && (a.us || a.clk) && (a.us !== o.a.us || a.uc !== o.a.uc || a.clk !== o.a.clk);
        if (!o || otra) o = { id: rid(), a: a };
        else if (ahora - o.t > 18e5) o = { id: rid(), a: interno ? { us: o.a.us, um: o.a.um, uc: o.a.uc, clk: o.a.clk, ref: o.a.ref, land: a.land } : a };
        o.t = ahora; localStorage.setItem("gb_ses", JSON.stringify(o));
        return { vid: v, sid: o.id, a: o.a };
      } catch (e) { return null; }
    }
    function guardar() { try { if (si()) localStorage.setItem(QK, JSON.stringify(cola.slice(-50))); else localStorage.removeItem(QK); } catch (e) {} }
    function ev(nombre, x) {
      var a = atrib(), s = si() ? sesion() : null;
      // SPA sin consentimiento: las páginas siguientes a la primera son navegación interna
      if (!s && nombre === "page_view" && vistas > 0) a = { us: "", um: "", uc: "", clk: "", ref: location.hostname, land: location.pathname };
      if (nombre === "page_view") vistas++;
      var e = { id: rid(), e: nombre, t: Date.now(), p: location.pathname, dv: w.innerWidth < 768 ? "movil" : w.innerWidth < 1100 ? "tablet" : "escritorio" };
      if (s) { e.c = 1; e.vid = s.vid; e.sid = s.sid; a = s.a; } else if (anon.length < 10) anon.push(e.id);
      e.us = a.us; e.um = a.um; e.uc = a.uc; e.clk = a.clk; e.ref = a.ref; e.land = a.land;
      if (x) e.x = x;
      cola.push(e); if (cola.length > 50) cola.shift();
      guardar(); enviar();
    }
    function conToken(cb) {
      if (tok && Date.now() < tokExp) return cb(true);
      fetch(API + "token", { credentials: "omit" }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { if (j && j.t) { tok = j.t; tokExp = Date.now() + (j.s - 120) * 1000; } cb(!!(j && j.t)); }, function () { cb(false); });
    }
    function cuerpo(lote) {
      var n = Date.now();
      return JSON.stringify({ t: tok, ev: lote.map(function (e) { var o = {}; for (var k in e) if (k !== "t") o[k] = e[k]; o.h = n - e.t; return o; }) });
    }
    function reintentar() { ocupado = false; if (++fallos > 6) return; if (fallos === 2 && !w.gbPixelOk) { try { w.dispatchEvent(new Event("gb-pixel-ok")); } catch (e) {} } clearTimeout(timer); timer = setTimeout(enviar, Math.min(6e4, 1500 * Math.pow(2, fallos))); }
    function enviar() { // lotes de hasta 20; reintenta con espera creciente (3 s … 60 s) si falla la red, vence el token o hay límite
      if (ocupado || !cola.length) return; ocupado = true;
      conToken(function (ok) {
        if (!ok) return reintentar();
        var lote = cola.slice(0, 20);
        fetch(API + "collect", { method: "POST", body: cuerpo(lote), headers: { "Content-Type": "text/plain" }, keepalive: true, credentials: "omit" })
          .then(function (r) {
            if (r.status === 401) tok = null;
            if (r.status === 401 || r.status === 429 || r.status >= 500) return reintentar();
            cola = cola.filter(function (e) { return lote.indexOf(e) < 0; }); guardar(); fallos = 0; ocupado = false;
            if (!w.gbPixelOk) { w.gbPixelOk = 1; try { w.dispatchEvent(new Event("gb-pixel-ok")); } catch (e2) {} } // la visita ya quedó registrada
            enviar();
          }, reintentar);
      });
    }
    w.gbPixel = ev;
    try { if (si()) cola = (JSON.parse(localStorage.getItem(QK)) || []).filter(function (e) { return e && e.id && Date.now() - e.t < 2592e5; }); } catch (e) { cola = []; }
    w.addEventListener("gb-consent", function (e) {
      var s = e.detail && e.detail.si ? sesion() : null;
      if (s) { // aceptó: lo anónimo de esta página pasa a tener ids (lo ya enviado, con consent_grant)
        cola.forEach(function (q) { if (!q.c && anon.indexOf(q.id) >= 0) { q.c = 1; q.vid = s.vid; q.sid = s.sid; } });
        if (anon.length) cola.push({ id: rid(), e: "consent_grant", t: Date.now(), c: 1, vid: s.vid, sid: s.sid, x: anon.join(",") });
        anon = [];
      } else { // rechazó o retiró: se borran los ids y la cola guardada
        try { localStorage.removeItem("gb_vid"); localStorage.removeItem("gb_ses"); } catch (e2) {}
        cola.forEach(function (q) { delete q.c; delete q.vid; delete q.sid; });
      }
      guardar(); enviar();
    });
    d.addEventListener("click", function (e) {
      var a = e.target && e.target.closest && e.target.closest("a[href]"); if (!a) return;
      if (/wa\.me|api\.whatsapp\.com|^whatsapp:/.test(a.href)) return ev("whatsapp_click");
      if (/^https?:$/.test(a.protocol) && a.hostname.replace(/^www\./, "") !== host) ev("outbound_click", a.hostname);
    }, true);
    w.addEventListener("pagehide", function () { // último intento al salir; el servidor descarta duplicados por id
      if (ocupado || !cola.length || !tok || !navigator.sendBeacon) return;
      try { navigator.sendBeacon(API + "collect", new Blob([cuerpo(cola.slice(0, 20))], { type: "text/plain" })); } catch (e) {}
    });
    var ruta = location.pathname; // SPA: page_view al cambiar de ruta
    function cambio() { setTimeout(function () { if (location.pathname !== ruta) { ruta = location.pathname; ev("page_view"); } }, 0); }
    ["pushState", "replaceState"].forEach(function (m) { var f = history[m]; if (f) history[m] = function () { var r = f.apply(this, arguments); cambio(); return r; }; });
    w.addEventListener("popstate", cambio);
    ev("page_view");
  })();
})(window, document);
