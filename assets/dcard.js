/* ENTORYX designed title-card layer v1 (2026-12-16).
   Honest CSS title card (title + category, 8 owner-approved designs,
   DIAGONAL-weighted) injected ONLY on detail pages with no artwork
   <img> and no existing designed card. No image files, no schema
   image, footer states it is a designed card. Neighbour rule n/a:
   one card per detail page. Loaded via assets/ads-config.js. */
(function () {
  "use strict";
  if (window.__entoryxDcard) return;
  window.__entoryxDcard = 1;
  var CSS = [
    ".dcard{container-type:inline-size;position:relative;aspect-ratio:2/3;width:100%;overflow:hidden;border-radius:5%/3.4%;isolation:isolate;color:var(--ink);font-family:'Noto Sans','Noto Sans Devanagari','Noto Sans Tamil','Noto Sans Telugu','Noto Sans Kannada','Noto Sans Malayalam','Noto Sans Bengali','Noto Sans Arabic','Noto Sans CJK SC','Noto Sans CJK JP','Noto Sans CJK KR',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;box-shadow:0 2cqw 6cqw rgba(0,0,0,.35),inset 0 0 0 1px rgba(255,255,255,.08);background:radial-gradient(115% 62% at 88% -8%,color-mix(in srgb,var(--acc) 34%,transparent),transparent 62%),radial-gradient(130% 78% at -18% 108%,color-mix(in srgb,var(--bg2) 88%,transparent),transparent 66%),radial-gradient(150% 110% at 50% 42%,transparent 58%,rgba(0,0,0,.34) 100%),linear-gradient(172deg,var(--bg) 0%,var(--bg2) 118%)}",
    ".dcard *{box-sizing:border-box;margin:0;padding:0}",
    ".dc-meta{position:absolute;top:5.5cqw;left:8.5cqw;right:8.5cqw;z-index:3;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:4cqw;font-weight:700;letter-spacing:.32em;text-transform:uppercase;color:var(--acc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".dc-title{position:absolute;z-index:3;left:8.5cqw;right:8.5cqw;bottom:13cqw;font-weight:800;line-height:1.04;letter-spacing:-.01em;overflow-wrap:anywhere;text-wrap:balance}",
    ".dc-foot{position:absolute;z-index:3;left:8.5cqw;right:8.5cqw;bottom:5cqw;font-size:3cqw;font-weight:700;letter-spacing:.17em;text-transform:uppercase;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".dcard.len-1 .dc-title{font-size:15.5cqw}.dcard.len-2 .dc-title{font-size:12.5cqw}.dcard.len-3 .dc-title{font-size:10cqw}.dcard.len-4 .dc-title{font-size:8cqw;line-height:1.12}.dcard.len-5 .dc-title{font-size:6.4cqw;line-height:1.18}.dcard.len-6 .dc-title{font-size:5.2cqw;line-height:1.22}.dcard.len-7 .dc-title{font-size:4.4cqw;line-height:1.26}",
    ".pal-0{--bg:#101226;--bg2:#261448;--ink:#f5f3ff;--acc:#ffb042}.pal-1{--bg:#082022;--bg2:#0a4642;--ink:#f0fffa;--acc:#ffd166}.pal-2{--bg:#2a0812;--bg2:#601226;--ink:#fff0ee;--acc:#ff8a65}.pal-3{--bg:#121212;--bg2:#343434;--ink:#fafaf8;--acc:#ff606e}.pal-4{--bg:#182410;--bg2:#3e5420;--ink:#f8fcee;--acc:#ffd65a}.pal-5{--bg:#221608;--bg2:#5c3a14;--ink:#fff8e6;--acc:#ffb747}.pal-6{--bg:#0a1836;--bg2:#164878;--ink:#eef6ff;--acc:#5eead4}.pal-7{--bg:#301040;--bg2:#6e246e;--ink:#fff0ff;--acc:#ffd1dc}.pal-8{--bg:#3a1808;--bg2:#8c4212;--ink:#fff6eb;--acc:#ffe08a}.pal-9{--bg:#0c2818;--bg2:#146040;--ink:#f0fff6;--acc:#a7f3d0}.pal-10{--bg:#282848;--bg2:#54548c;--ink:#f6f6ff;--acc:#ff9f43}.pal-11{--bg:#1a0a2c;--bg2:#461860;--ink:#faf0ff;--acc:#7dd3fc}",
    /* 1 STACK */
    ".tpl-stack .dc-meta:after{content:'';display:block;width:16cqw;height:1.1cqw;background:var(--acc);margin-top:3cqw}",
    ".tpl-stack .dc-title{text-transform:uppercase;color:var(--acc);font-family:'Arial Narrow','Liberation Sans Narrow','Noto Sans Condensed','Noto Sans Devanagari','Noto Sans Arabic','Noto Sans CJK SC',sans-serif}",
    ".tpl-stack.len-1 .dc-title{font-size:19cqw}.tpl-stack.len-2 .dc-title{font-size:15.5cqw}.tpl-stack.len-3 .dc-title{font-size:12cqw}.tpl-stack.len-4 .dc-title{font-size:9.5cqw}.tpl-stack.len-5 .dc-title{font-size:7.6cqw}.tpl-stack.len-6 .dc-title{font-size:6.2cqw}.tpl-stack.len-7 .dc-title{font-size:5.2cqw}",
    /* 2 DIAGONAL (primary) */
    ".tpl-diagonal:before{content:'';position:absolute;inset:0;z-index:1;clip-path:polygon(0 42%,100% 16%,100% 100%,0 100%);background:radial-gradient(120% 70% at 85% 30%,color-mix(in srgb,var(--acc) 26%,transparent),transparent 60%),linear-gradient(196deg,var(--bg2),var(--bg) 135%)}",
    ".tpl-diagonal:after{content:'';position:absolute;z-index:2;left:-14%;right:-14%;top:28.6%;height:1.15cqw;background:linear-gradient(90deg,var(--acc),color-mix(in srgb,var(--acc) 72%,#fff));transform:rotate(-21.3deg)}",
    ".dc-ticks{position:absolute;z-index:3;top:5cqw;right:8.5cqw;width:17cqw;height:7cqw;background:repeating-linear-gradient(90deg,var(--acc) 0 1.6cqw,transparent 1.6cqw 4.2cqw);clip-path:polygon(0 55%,18% 55%,18% 0,38% 0,38% 35%,58% 35%,58% 12%,78% 12%,78% 45%,100% 45%,100% 100%,0 100%)}",
    /* 3 FILMSTRIP */
    ".tpl-filmstrip:before,.tpl-filmstrip:after{content:'';position:absolute;top:0;bottom:0;width:5.2cqw;z-index:2;background:repeating-linear-gradient(180deg,#f5f2ea 0 6.5cqw,transparent 6.5cqw 10.5cqw);background-size:3.4cqw 10.5cqw;background-repeat:repeat-y;opacity:.92}",
    ".tpl-filmstrip:before{left:1.6cqw;background-position:center 2cqw}.tpl-filmstrip:after{right:1.6cqw;background-position:center 2cqw}",
    ".tpl-filmstrip .dc-meta{left:12cqw;right:12cqw;text-align:center}",
    ".dc-mono{position:absolute;z-index:3;top:15cqw;left:0;right:0;text-align:center;font-family:Georgia,'Noto Serif',serif;font-size:34cqw;font-weight:700;line-height:1;color:var(--acc)}",
    ".tpl-filmstrip .dc-title{left:12cqw;right:12cqw;bottom:16cqw;text-align:center;font-family:Georgia,'Noto Serif',serif}",
    ".tpl-filmstrip .dc-title:after{content:'';display:block;width:14cqw;height:.9cqw;background:var(--acc);margin:3.5cqw auto 0}",
    ".tpl-filmstrip .dc-foot{left:12cqw;right:12cqw;text-align:center}",
    /* 4 RINGS */
    ".tpl-rings:before{content:'';position:absolute;inset:0;z-index:1;background:radial-gradient(circle at 50% 36%,color-mix(in srgb,var(--acc) 46%,transparent) 0 11cqw,transparent 17cqw),radial-gradient(circle at 50% 36%,var(--acc) 0 5.5cqw,transparent 5.8cqw),repeating-radial-gradient(circle at 50% 36%,transparent 0 7.5cqw,color-mix(in srgb,var(--ink) 55%,transparent) 7.5cqw 9cqw,transparent 9cqw 12.5cqw,color-mix(in srgb,var(--acc) 70%,transparent) 12.5cqw 14cqw);-webkit-mask-image:linear-gradient(180deg,#000 50%,rgba(0,0,0,.4) 100%);mask-image:linear-gradient(180deg,#000 50%,rgba(0,0,0,.4) 100%)}",
    ".tpl-rings .dc-meta{text-align:center}.tpl-rings .dc-title{text-align:center;text-transform:uppercase;bottom:11.5cqw;left:6cqw;right:6cqw;padding:3.2cqw 4cqw;border-radius:4.5cqw;background:radial-gradient(ellipse 98% 105% at 50% 50%,rgba(5,5,12,.62) 0%,rgba(5,5,12,.4) 52%,rgba(5,5,12,0) 80%);text-shadow:0 .4cqw 1.6cqw rgba(0,0,0,.88)}",
    ".tpl-rings .dc-foot{text-align:center}",
    /* 5 SWISS */
    ".tpl-swiss{background:#f4f1ea;color:#17171c}.tpl-swiss:before{content:'';position:absolute;top:0;left:0;right:0;height:2.2cqw;background:var(--acc)}",
    ".tpl-swiss .dc-meta{color:#17171c;top:8cqw;padding-bottom:3.5cqw;border-bottom:.45cqw solid #17171c}",
    ".tpl-swiss .dc-title{top:20cqw;bottom:auto}.tpl-swiss .dc-title:after{content:'';display:block;width:16cqw;height:1.4cqw;background:var(--acc);margin-top:4cqw}",
    ".dc-year{position:absolute;z-index:3;left:8.5cqw;bottom:12cqw;font-size:14cqw;font-weight:800;color:var(--acc);line-height:1}",
    ".tpl-swiss .dc-foot{color:#17171c}",
    /* 6 VINTAGE */
    ".tpl-vintage{background:linear-gradient(170deg,#f8eed6,#f1dfba);color:#4a2f16}",
    ".tpl-vintage:before{content:'';position:absolute;inset:3.2cqw;z-index:1;border:.55cqw solid #6b4423;border-radius:1.6cqw;box-shadow:inset 0 0 0 1.1cqw #f6ead2,inset 0 0 0 1.45cqw rgba(107,68,35,.55)}",
    ".tpl-vintage .dc-meta{top:9cqw;left:10cqw;right:10cqw;text-align:center;color:#6b4423}",
    ".dc-diamonds{position:absolute;z-index:3;top:16.5cqw;left:0;right:0;text-align:center;color:var(--acc);font-size:4.2cqw;letter-spacing:2.2cqw}",
    ".tpl-vintage .dc-title{left:13cqw;right:13cqw;top:34cqw;bottom:auto;text-align:center;font-family:Georgia,'Noto Serif',serif}",
    ".tpl-vintage .dc-year{left:0;right:0;bottom:24cqw;text-align:center;font-size:7.5cqw;font-weight:400;color:#6b4423;font-family:Georgia,serif}",
    ".tpl-vintage .dc-foot{left:10cqw;right:10cqw;text-align:center;color:#4a2f16;bottom:7cqw}",
    /* 7 YEARNUM */
    ".dc-bignum{position:absolute;z-index:2;top:9cqw;left:6cqw;right:4cqw;line-height:.92;font-weight:800;letter-spacing:-.03em}",
    ".dc-bignum .a{display:block;font-size:37cqw;color:var(--acc)}.dc-bignum .b{display:block;font-size:37cqw;color:var(--ink);text-align:right}",
    ".tpl-yearnum:after{content:'';position:absolute;z-index:1;left:0;right:0;bottom:0;height:34cqw;background:#0a0a0e;border-top:.8cqw solid var(--acc)}",
    ".tpl-yearnum .dc-title{bottom:13.5cqw;color:#fff}.tpl-yearnum .dc-foot{color:#fff}",
    /* 8 PATTERN */
    ".tpl-pattern:before{content:'';position:absolute;inset:0;z-index:1;background:radial-gradient(circle,color-mix(in srgb,var(--acc) 58%,transparent) 2.05cqw,transparent 2.3cqw);background-size:9.2cqw 9.2cqw;background-position:1.5cqw 2.5cqw;-webkit-mask-image:linear-gradient(128deg,#000 8%,rgba(0,0,0,.14) 88%);mask-image:linear-gradient(128deg,#000 8%,rgba(0,0,0,.14) 88%)}",
    ".tpl-pattern:after{content:'';position:absolute;inset:0;z-index:1;background:radial-gradient(circle,color-mix(in srgb,var(--acc) 50%,transparent) .72cqw,transparent .95cqw);background-size:9.2cqw 9.2cqw;background-position:6.1cqw 7.1cqw;-webkit-mask-image:linear-gradient(128deg,rgba(0,0,0,.1) 6%,#000 92%);mask-image:linear-gradient(128deg,rgba(0,0,0,.1) 6%,#000 92%)}",
    ".tpl-pattern .dc-meta{display:none}",
    ".dc-box{position:absolute;z-index:3;left:7cqw;right:7cqw;bottom:11cqw;background:rgba(5,5,10,.94);border:1px solid rgba(255,255,255,.12);border-top:1cqw solid var(--acc);padding:5cqw 5.5cqw 6cqw}",
    ".dc-boxmeta{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:3.8cqw;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--acc);margin-bottom:2.5cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".dc-boxtitle{display:block;font-weight:800;text-transform:uppercase;line-height:1.1;color:#fff;overflow-wrap:anywhere}",
    ".dcard.len-1 .dc-boxtitle{font-size:11cqw}.dcard.len-2 .dc-boxtitle{font-size:8.8cqw}.dcard.len-3 .dc-boxtitle{font-size:7.4cqw}.dcard.len-4 .dc-boxtitle{font-size:6.2cqw}.dcard.len-5 .dc-boxtitle{font-size:5.8cqw}.dcard.len-6 .dc-boxtitle{font-size:5cqw}.dcard.len-7 .dc-boxtitle{font-size:4.4cqw}",
    ".tpl-pattern .dc-foot{left:7cqw;bottom:4.5cqw}"
  ].join("");
  var CATS = {
    "game": "Video Game", "anime": "Anime", "manga": "Manga", "comic": "Comic",
    "comics": "Comic", "franchise": "Franchise", "characters": "Character",
    "character": "Character", "esports": "Esports", "book": "Book",
    "books": "Book", "author": "Author", "podcast": "Podcast",
    "podcasts": "Podcast", "music-artist": "Music Artist", "song": "Song",
    "album": "Album", "label": "Record Label", "company": "Company",
    "event": "Award Event", "festival": "Festival", "concert": "Concert",
    "ceremony": "Award Ceremony", "category": "Award Category",
    "venue": "Venue", "person": "Profile", "series": "Series",
    "movie": "Film", "filmography": "Filmography"
  };
  var HUBS = { "search": 1, "saved": 1, "about": 1, "privacy": 1, "discover": 1,
    "charts": 1, "collections": 1, "compare": 1, "rankings": 1, "guides": 1,
    "news": 1, "ott": 1, "calendar": 1, "decade": 1, "decades": 1, "admin": 1,
    "connect": 1, "contact": 1, "upcoming": 1, "watch-order": 1, "records": 1,
    "discography": 1, "page": 1, "artists": 1, "songs": 1, "albums": 1,
    "events": 1, "festivals": 1, "concerts": 1, "creators": 1, "profiles": 1,
    "country": 1, "industry": 1, "catalogue": 1 };
  function run() {
    try {
      var seg = location.pathname.split("/").filter(Boolean);
      if (seg.length < 2 || HUBS[seg[0]] || seg[1] === "page") return;
      var cat = CATS[seg[0]];
      if (!cat) return;
      var main = document.querySelector("main") || document.body;
      if (!main) return;
      if (main.querySelector(".ecard,.dcard")) return;
      var imgs = main.querySelectorAll("img");
      for (var i = 0; i < imgs.length; i++) {
        var src = imgs[i].getAttribute("src") || "";
        if (src && !/icon|logo|favicon/i.test(src)) return; /* artwork held */
      }
      var h1 = main.querySelector("h1") || document.querySelector("h1");
      if (!h1) return;
      var title = (h1.textContent || "").replace(/\s+/g, " ").trim();
      if (!title) return;
      var ym = title.match(/\((\d{4})\)\s*$/) ||
        (document.title || "").match(/\((\d{4})\)/);
      var year = ym ? ym[1] : "";
      if (ym && title.slice(-6) === "(" + year + ")")
        title = title.slice(0, -6).trim();
      var meta = cat + (year ? " \u00b7 " + year : "");
      var h = 2166136261, s = seg[0] + ":" + seg.slice(1).join("/");
      for (var j = 0; j < s.length; j++) { h ^= s.charCodeAt(j); h = (h * 16777619) >>> 0; }
      var designs = ["diagonal", "diagonal", "diagonal", "vintage", "vintage",
        "filmstrip", "filmstrip", "stack", "rings", "swiss", "yearnum", "pattern"];
      var tpl = designs[h % 12], pal = (h >>> 4) % 12;
      var n = title.length;
      var len = n <= 10 ? 1 : n <= 18 ? 2 : n <= 28 ? 3 : n <= 42 ? 4 :
        n <= 60 ? 5 : n <= 85 ? 6 : 7;
      var initials = title.split(/\s+/).slice(0, 2)
        .map(function (w) { return (w[0] || "").toUpperCase(); }).join("");
      var big = year ? [year.slice(0, 2), year.slice(2)] : [initials, ""];
      function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
      }
      var card = el("div", "dcard tpl-" + tpl + " pal-" + pal + " len-" + len);
      card.setAttribute("role", "img");
      card.setAttribute("aria-label",
        title + " \u2014 designed title card (no licensed artwork held)");
      card.appendChild(el("span", "dc-meta", meta));
      if (tpl === "diagonal") card.appendChild(el("span", "dc-ticks"));
      if (tpl === "filmstrip") card.appendChild(el("span", "dc-mono", initials[0] || "E"));
      if (tpl === "vintage") card.appendChild(el("span", "dc-diamonds", "\u25c6\u25c6\u25c6"));
      if (tpl === "yearnum") {
        var bn = el("span", "dc-bignum");
        bn.appendChild(el("span", "a", big[0]));
        if (big[1]) bn.appendChild(el("span", "b", big[1]));
        card.appendChild(bn);
      }
      if (tpl === "pattern") {
        var box = el("span", "dc-box");
        box.appendChild(el("span", "dc-boxmeta", meta));
        box.appendChild(el("span", "dc-boxtitle", title));
        card.appendChild(box);
      } else {
        card.appendChild(el("span", "dc-title", title));
      }
      if ((tpl === "swiss" || tpl === "vintage") && year)
        card.appendChild(el("span", "dc-year", year));
      card.appendChild(el("span", "dc-foot", "ENTORYX \u00b7 DESIGNED TITLE CARD"));
      var style = document.createElement("style");
      style.textContent = CSS;
      document.head.appendChild(style);
      var wrap = el("div");
      wrap.setAttribute("style", "max-width:320px;margin:18px 0");
      wrap.appendChild(card);
      h1.parentNode.insertBefore(wrap, h1);
    } catch (e) { /* progressive enhancement: never break the page */ }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", run);
  else run();
})();
