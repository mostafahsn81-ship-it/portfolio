/* Reel links for the portfolio.
   Reads assets/portfolio/reels/links.txt and shows those reels in the Reels section
   next to the uploaded video files, with the same cards and lightbox. */
(function () {
  var SRC = "assets/portfolio/reels/links.txt";
  var links = [];

  /* Which hosts can play inside the page, and how. */
  function embedFor(url) {
    var m;
    if ((m = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/i))) {
      return {host: "youtube", src: "https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0&playsinline=1", poster: "//i.ytimg.com/vi/" + m[1] + "/hqdefault.jpg"};
    }
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i))) {
      return {host: "vimeo", src: "https://player.vimeo.com/video/" + m[1] + "?dnt=1", poster: null};
    }
    if ((m = url.match(/instagram\.com\/(reels?|p|tv)\/([A-Za-z0-9_-]+)/i))) {
      var kind = m[1].toLowerCase() === "reels" ? "reel" : m[1].toLowerCase();
      return {host: "instagram", src: "https://www.instagram.com/" + kind + "/" + m[2] + "/embed/", poster: null};
    }
    if (/facebook\.com|fb\.watch/i.test(url)) return {host: "facebook", src: null, poster: null};
    return {host: "link", src: null, poster: null};
  }

  /* One line: [>]URL [| Arabic title] [| English title] */
  function itemFrom(line) {
    var raw = String(line || "").trim();
    if (!raw || raw.charAt(0) === "#") return null;
    var external = false;
    if (raw.charAt(0) === ">") { external = true; raw = raw.slice(1).trim(); }
    var parts = raw.split("|");
    var url = (parts.shift() || "").trim();
    if (!/^https?:\/\//i.test(url)) return null;
    var ar = (parts.shift() || "").trim(), en = (parts.shift() || "").trim();
    if (!ar) ar = en;
    if (!en) en = ar;
    var e = embedFor(url);
    var it = {
      kind: "vid", link: true, sec: "reels", full: url, url: url, ar: ar, en: en,
      poster: e.poster || null, grid: e.poster || null,
      embedSrc: external ? null : (e.src || null),
      external: external || !e.src,
      host: e.host
    };
    try {
      Object.defineProperty(it, "title", {
        get: function () { return (typeof lang !== "undefined" && lang === "ar" ? (it.ar || it.en) : (it.en || it.ar)) || ""; },
        configurable: true
      });
    } catch (err) {}
    return it;
  }

  function parse(text) {
    var out = [];
    String(text || "").split(/\r?\n/).forEach(function (line) {
      var it = itemFrom(line);
      if (it) out.push(it);
    });
    return out;
  }

  /* Keep the links attached to the reels gallery, whatever rebuilt it. */
  function addTo(obj) {
    if (!obj || !links.length) return;
    var list = obj.reels || (obj.reels = []);
    for (var i = 0; i < links.length; i++) list.push(links[i]);
  }
  function inject() {
    try {
      if (typeof WORKS === "undefined" || !WORKS) return false;
      var list = WORKS.reels || (WORKS.reels = []);
      for (var i = list.length - 1; i >= 0; i--) if (list[i] && list[i].link) list.splice(i, 1);
      for (var j = 0; j < links.length; j++) list.push(links[j]);
      return true;
    } catch (e) { return false; }
  }

  /* --- lightbox: an embedded player for links that play in the page --- */
  function frame() {
    var f = document.getElementById("lbembed");
    if (f) return f;
    var lbx = document.getElementById("lbx");
    if (!lbx) return null;
    f = document.createElement("iframe");
    f.id = "lbembed";
    f.hidden = true;
    f.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
    f.setAttribute("allowfullscreen", "");
    f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    f.setAttribute("title", "Reel");
    var vd = document.getElementById("lbvid");
    if (vd && vd.parentNode === lbx) lbx.insertBefore(f, vd.nextSibling); else lbx.appendChild(f);
    var req = document.getElementById("lbreq");
    if (req && req.parentNode) {
      var op = document.createElement("a");
      op.id = "lbopen";
      op.className = "btn sm";
      op.target = "_blank";
      op.rel = "noopener";
      op.hidden = true;
      req.parentNode.insertBefore(op, req);
    }
    var st = document.createElement("style");
    st.textContent = "#lbembed{height:70vh;width:calc(70vh * 9 / 16);max-width:92vw;aspect-ratio:9/16;border:0;border-radius:12px;display:block;background:#000;animation:lbin .26s cubic-bezier(.2,.7,.3,1) both}" +
      "#lbembed[hidden],#lbopen[hidden]{display:none}";
    document.head.appendChild(st);
    return f;
  }
  function clearFrame() {
    var f = document.getElementById("lbembed");
    if (f) { f.hidden = true; f.removeAttribute("src"); }
    var op = document.getElementById("lbopen");
    if (op) op.hidden = true;
  }

  function patch() {
    try {
      var build = buildWorks;
      buildWorks = function (paths) {
        var out = build(paths);
        addTo(out);
        return out;
      };
    } catch (e) {}
    try {
      var open = openLb;
      openLb = function (items, i, opener) {
        var it = items && items[i];
        if (it && it.link && it.external) {
          try { window.open(it.full, "_blank", "noopener"); } catch (e) {}
          return;
        }
        return open(items, i, opener);
      };
    } catch (e) {}
    try {
      var paint = paintLb;
      paintLb = function () {
        var it = (typeof lbItems !== "undefined" && lbItems) ? lbItems[lbI] : null;
        if (!it || !it.link) { clearFrame(); return paint(); }
        var fr = frame();
        var im = document.querySelector("#lb img"), vd = document.getElementById("lbvid");
        if (vd) { vd.pause(); vd.hidden = true; vd.removeAttribute("src"); }
        if (im) {
          if (it.poster && !it.embedSrc) { im.hidden = false; im.src = it.poster; im.alt = it.title || ""; }
          else { im.hidden = true; im.removeAttribute("src"); }
        }
        if (fr) {
          if (it.embedSrc) { fr.hidden = false; fr.src = it.embedSrc; fr.title = it.title || "Reel"; }
          else { fr.hidden = true; fr.removeAttribute("src"); }
        }
        var op = document.getElementById("lbopen");
        if (op) {
          op.hidden = !it.full;
          op.href = it.full;
          op.textContent = (typeof lang !== "undefined" && lang === "ar") ? "افتح الفيديو" : "Open video";
        }
        var sec = secById(it.sec), c = sec ? nmSec(sec) : "";
        document.getElementById("lbcat").textContent = c;
        document.getElementById("lbreq").href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
          encodeURIComponent(T[lang].reqMsg.replace("{cat}", c || T[lang].selKick));
        var multi = lbItems.length > 1;
        document.getElementById("lbprev").hidden = !multi;
        document.getElementById("lbnext").hidden = !multi;
      };
    } catch (e) {}
    try {
      var close = closeLb;
      closeLb = function () { clearFrame(); return close(); };
    } catch (e) {}
    try {
      var draw = renderWorld;
      renderWorld = function (path, keepScroll) {
        var out = draw(path, keepScroll);
        try { captions(path); } catch (e) {}
        return out;
      };
    } catch (e) {}
  }

  /* The name written after a link shows under its card in the Reels section. */
  function captions(path) {
    if (!path || path.length !== 1 || path[0] !== "reels") return;
    var list = (typeof WORKS !== "undefined" && WORKS && WORKS.reels) || [];
    var figs = document.querySelectorAll("#wgrid figure");
    for (var i = 0; i < figs.length && i < list.length; i++) {
      var it = list[i];
      if (!it || !it.link || !it.title) continue;
      var c = figs[i].querySelector("figcaption");
      if (!c) { c = document.createElement("figcaption"); figs[i].append(c); }
      c.textContent = it.title;
    }
  }

  patch();

  fetch(SRC + "?t=" + Date.now(), {cache: "no-store"})
    .then(function (r) { return r.ok ? r.text() : Promise.reject(0); })
    .then(function (text) {
      links = parse(text);
      if (!links.length) return;
      inject();
      try { if (typeof WORKS_READY !== "undefined" && WORKS_READY) render(); } catch (e) {}
    })
    .catch(function () {});
})();
