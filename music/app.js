/* Builds the whole site from config.js. You normally don't need to edit this file. */
(function () {
  "use strict";

  const S = window.SITE || {};
  const seen = {};
  const songs = (S.songs || []).map((s, i) => {
    let id = slug(s.title) || "song-" + (i + 1);
    if (seen[id]) id += "-" + ++seen[id]; else seen[id] = 1;
    return { ...s, id };
  });
  const PAGE = 1000; // show every song at once; lower this (e.g. 12) to add a "Show more" button
  let shown = PAGE;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function slug(str) {
    return String(str || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  function safeUrl(url) {
    return /^(https?:|mailto:)/i.test(url || "") ? url : "";
  }
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Platform links ---------- */
  const PLATFORMS = {
    youtube:    { label: "YouTube",     color: "#ff0033" },
    youtubeMusic: { label: "YouTube Music", color: "#ff4e45" },
    spotify:    { label: "Spotify",     color: "#1ed760" },
    appleMusic: { label: "Apple Music", color: "#fa2d48" },
    soundcloud: { label: "SoundCloud",  color: "#ff5500" },
    audiomack:  { label: "Audiomack",   color: "#ffa200" },
    tiktok:     { label: "TikTok",      color: "#25f4ee" },
    instagram:  { label: "Instagram",   color: "#e1306c" },
    facebook:   { label: "Facebook",    color: "#1877f2" },
    x:          { label: "X",           color: "#ffffff" }
  };
  function dot(color) {
    return `<svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4" fill="${color}"/></svg>`;
  }
  function platformLinks() {
    const links = S.links || {};
    return Object.keys(PLATFORMS)
      .filter((k) => safeUrl(links[k]))
      .map((k) => {
        const p = PLATFORMS[k];
        return `<li><a href="${esc(links[k])}" target="_blank" rel="noopener" aria-label="${p.label}" title="${p.label}">${dot(p.color)}<span>${p.label}</span></a></li>`;
      })
      .join("");
  }

  /* ---------- Cover art ---------- */
  function hue(str) {
    let h = 0;
    for (const c of str) h = (h * 31 + c.charCodeAt(0)) % 360;
    return h;
  }
  function coverHTML(song) {
    if (song.youtubeId) {
      return `<img class="cover" loading="lazy" alt="" src="https://i.ytimg.com/vi/${encodeURIComponent(song.youtubeId)}/hqdefault.jpg" />`;
    }
    const h = hue(song.title || "");
    return `<div class="art" style="background:linear-gradient(135deg,hsl(${h} 80% 55%),hsl(${(h + 60) % 360} 70% 35%))">${esc(song.title)}</div>`;
  }
  function iframe(id, autoplay) {
    return `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&playsinline=1${autoplay ? "&autoplay=1" : ""}"
      title="YouTube video player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  }

  /* ---------- Fill in text ---------- */
  function fillText() {
    const name = S.artistName || "Artist";
    $$("[data-artist]").forEach((el) => (el.textContent = name));
    $$("[data-tagline]").forEach((el) => (el.textContent = S.tagline || ""));
    $$("[data-bio]").forEach((el) => (el.textContent = S.bio || ""));
    $$("[data-genre]").forEach((el) => { el.textContent = S.genre || ""; el.hidden = !S.genre; });
    $$("[data-location]").forEach((el) => { el.textContent = S.location || ""; el.hidden = !S.location; });
    $("#year").textContent = new Date().getFullYear();

    // Search engine + share-preview info
    document.title = `${name} | Official Music`;
    const desc = `Listen to ${name}${S.genre ? " (" + S.genre + ")" : ""}. ${S.tagline || ""}`.trim();
    setMeta("name", "description", desc);
    setMeta("property", "og:title", `${name} | Official Music`);
    setMeta("property", "og:description", desc);
    const feat = songs.find((s) => s.featured && s.youtubeId) || songs.find((s) => s.youtubeId);
    if (feat) setMeta("property", "og:image", `https://i.ytimg.com/vi/${feat.youtubeId}/maxresdefault.jpg`);
    if (S.siteUrl) setMeta("property", "og:url", S.siteUrl);

    // Structured data so Google understands this is a musician
    const ld = {
      "@context": "https://schema.org",
      "@type": "MusicGroup",
      name,
      genre: S.genre || undefined,
      description: S.bio || undefined,
      url: S.siteUrl || undefined,
      sameAs: Object.values(S.links || {}).filter(safeUrl),
      track: songs.map((s) => ({
        "@type": "MusicRecording",
        name: s.title,
        url: s.youtubeId ? `https://www.youtube.com/watch?v=${s.youtubeId}` : undefined
      }))
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);

    if (safeUrl(S.photo) || (S.photo && !/^[a-z]+:/i.test(S.photo))) {
      $("#about-photo").style.backgroundImage = `url("${S.photo.replace(/"/g, "")}")`;
    }
  }
  function setMeta(attr, key, value) {
    let m = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!m) {
      m = document.createElement("meta");
      m.setAttribute(attr, key);
      document.head.appendChild(m);
    }
    m.setAttribute("content", value);
  }

  /* ---------- Hero ---------- */
  function buildHero() {
    $("#platforms").innerHTML = platformLinks();
    $("#footer-platforms").innerHTML = platformLinks();
    const yt = safeUrl(S.links && S.links.youtube);
    if (yt) {
      const btn = $("#subscribe-btn");
      // ?sub_confirmation=1 opens YouTube's "Subscribe" pop-up directly
      btn.href = yt.includes("?") ? yt : yt.replace(/\/$/, "") + "?sub_confirmation=1";
      btn.hidden = false;
    }
    if (S.bookingEmail) {
      const b = $("#book-btn");
      b.href = `mailto:${S.bookingEmail}?subject=${encodeURIComponent("Booking / feature request")}`;
      b.hidden = false;
    }
  }

  /* ---------- Featured release ---------- */
  function buildFeatured() {
    const f = songs.find((s) => s.featured) || songs[0];
    if (!f) return;
    $("#featured").hidden = false;
    $("#featured-title").textContent = f.title;
    $("#featured-desc").textContent = f.description || `${f.type || "Single"} · ${f.year || ""}`;
    const box = $("#featured-video");
    box.innerHTML = coverHTML(f) + (f.youtubeId ? `<button class="play-btn" aria-label="Play ${esc(f.title)}">▶</button>` : "");
    const btn = box.querySelector(".play-btn");
    if (btn) btn.addEventListener("click", () => (box.innerHTML = iframe(f.youtubeId, true)));

    const links = [];
    if (f.youtubeId) links.push(`<a class="btn btn-yt" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${esc(f.youtubeId)}">Watch on YouTube</a>`);
    if (safeUrl(f.spotify)) links.push(`<a class="btn btn-ghost" target="_blank" rel="noopener" href="${esc(f.spotify)}">Spotify</a>`);
    if (safeUrl(f.appleMusic)) links.push(`<a class="btn btn-ghost" target="_blank" rel="noopener" href="${esc(f.appleMusic)}">Apple Music</a>`);
    links.push(`<button class="btn btn-ghost" data-share="${esc(f.id)}">Share ↗</button>`);
    $("#featured-links").innerHTML = links.join("");
  }

  /* ---------- Song library ---------- */
  let activeType = "All";
  function buildFilters() {
    const types = ["All", ...new Set(songs.map((s) => s.type).filter(Boolean))];
    if (types.length < 3) return; // no point filtering with one type
    $("#filters").innerHTML = types
      .map((t) => `<button type="button" aria-pressed="${t === activeType}" data-type="${esc(t)}">${esc(t)}</button>`)
      .join("");
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      activeType = b.dataset.type;
      $$("#filters button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      renderGrid();
    });
  }
  function renderGrid() {
    const q = $("#search").value.trim().toLowerCase();
    const list = songs.filter(
      (s) => (activeType === "All" || s.type === activeType) && (!q || (s.title || "").toLowerCase().includes(q))
    );
    const filtering = q || activeType !== "All";
    const visible = filtering ? list : list.slice(0, shown);
    $("#more").hidden = filtering || visible.length >= list.length;
    $("#more").textContent = `Show more songs (${list.length - visible.length} more)`;
    $("#count").textContent = `${songs.length} songs`;
    $("#grid").innerHTML = visible
      .map(
        (s) => `
      <li class="song${current && current.id === s.id ? " playing" : ""}" id="${esc(s.id)}">
        <button class="thumb" data-play="${esc(s.id)}" aria-label="Play ${esc(s.title)}">
          ${coverHTML(s)}<span class="play-btn" aria-hidden="true">▶</span>
        </button>
        <div class="song-body">
          <div>
            <h3>${esc(s.title)}</h3>
            <small>${esc([s.type, s.year].filter(Boolean).join(" · "))}</small>
          </div>
          <button class="icon-btn" data-share="${esc(s.id)}" aria-label="Share ${esc(s.title)}" title="Share">↗</button>
        </div>
      </li>`
      )
      .join("");
    $("#empty").hidden = list.length > 0;
  }

  /* ---------- Player ---------- */
  let current = null;
  function play(id) {
    const s = songs.find((x) => x.id === id);
    if (!s) return;
    if (!s.youtubeId) {
      toast("This song has no YouTube ID yet. Add one in config.js");
      return;
    }
    current = s;
    $("#player").hidden = false;
    $("#player-video").innerHTML = iframe(s.youtubeId, true);
    $("#player-title").textContent = s.title;
    $$(".song").forEach((el) => el.classList.toggle("playing", el.id === s.id));
    history.replaceState(null, "", "#" + s.id);
  }
  function step(dir) {
    const playable = songs.filter((s) => s.youtubeId);
    if (!playable.length) return;
    const i = current ? playable.findIndex((s) => s.id === current.id) : -1;
    play(playable[(i + dir + playable.length) % playable.length].id);
  }

  /* ---------- Sharing (helps fans spread your music) ---------- */
  async function share(id) {
    const s = songs.find((x) => x.id === id);
    const base = location.href.split("#")[0];
    const url = s ? `${base}#${s.id}` : base;
    const text = s ? `Listen to "${s.title}" by ${S.artistName}` : `Check out ${S.artistName}`;
    if (navigator.share) {
      try { await navigator.share({ title: text, text, url }); } catch (_) { /* cancelled */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      toast("Link copied! Paste it anywhere to share 🎶");
    } catch (_) {
      prompt("Copy this link to share:", url);
    }
  }

  /* ---------- Support / earn ---------- */
  function buildSupport() {
    const sup = S.support || {};
    const yt = safeUrl(S.links && S.links.youtube);
    const cards = [];
    if (yt) cards.push(card("🔔", "Subscribe", "Free and the #1 way to help. Turn on notifications for new drops.", $("#subscribe-btn").href, "Subscribe"));
    if (safeUrl(sup.tipLink)) cards.push(card("💸", "Send a tip", "Love a song? A small tip goes straight to making the next one.", sup.tipLink, "Tip"));
    if (safeUrl(sup.bandcamp)) cards.push(card("💿", "Buy the music", "Own the songs. Downloads pay artists far more than streams.", sup.bandcamp, "Buy"));
    if (safeUrl(sup.merchLink)) cards.push(card("👕", "Get merch", "Wear it and rep the music everywhere you go.", sup.merchLink, "Shop"));
    if (safeUrl(sup.patreon)) cards.push(card("⭐", "Become a member", "Exclusive songs, early access and behind-the-scenes.", sup.patreon, "Join"));
    if (safeUrl(S.links && S.links.spotify)) cards.push(card("🎧", "Follow on Spotify", "Follows and saves push songs into more playlists.", S.links.spotify, "Follow"));
    cards.push(`<button class="card" type="button" data-share=""><span class="emoji">📣</span><h3>Share with a friend</h3><p>Send this site to one person who would love it.</p><span class="go">Share →</span></button>`);
    $("#support-cards").innerHTML = cards.join("");
  }
  function card(emoji, title, text, href, cta) {
    return `<a class="card" href="${esc(href)}" target="_blank" rel="noopener"><span class="emoji">${emoji}</span><h3>${title}</h3><p>${text}</p><span class="go">${cta} →</span></a>`;
  }

  /* ---------- Mailing list ---------- */
  function buildJoin() {
    const form = $("#join-form");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = $("#email").value.trim();
      const msg = $("#form-msg");
      if (safeUrl(S.newsletterFormUrl)) {
        try {
          const res = await fetch(S.newsletterFormUrl, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: new FormData(form)
          });
          msg.textContent = res.ok ? "You're in! 🎉 Watch your inbox for new music." : "Something went wrong. Please try again.";
          if (res.ok) form.reset();
        } catch (_) {
          msg.textContent = "Couldn't connect. Please try again.";
        }
      } else if (S.bookingEmail) {
        location.href = `mailto:${S.bookingEmail}?subject=${encodeURIComponent("Add me to the mailing list")}&body=${encodeURIComponent("Please add " + email + " to your mailing list.")}`;
      } else {
        msg.textContent = "Mailing list coming soon!";
      }
    });
  }

  /* ---------- Wire up ---------- */
  /* ---------- Party confetti ---------- */
  function confetti() {
    const box = $("#confetti");
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#ff3d7f", "#2ee6d6", "#ffd23d", "#8b5cff", "#ffffff", "#ff8a3d"];
    const count = innerWidth < 640 ? 22 : 45;
    let html = "";
    for (let i = 0; i < count; i++) {
      const r = Math.random;
      html += `<i class="${r() < 0.3 ? "round" : ""}" style="left:${(r() * 100).toFixed(1)}%;` +
        `background:${colors[i % colors.length]};animation-duration:${(7 + r() * 9).toFixed(1)}s;` +
        `animation-delay:-${(r() * 16).toFixed(1)}s;--drift:${(r() * 160 - 80).toFixed(0)}px;` +
        `--spin:${(r() * 1080 - 540).toFixed(0)}deg"></i>`;
    }
    box.innerHTML = html;
  }

  function init() {
    confetti();
    fillText();
    buildHero();
    buildFeatured();
    buildFilters();
    renderGrid();
    buildSupport();
    buildJoin();

    $("#search").addEventListener("input", renderGrid);
    $("#more").addEventListener("click", () => { shown += PAGE; renderGrid(); });
    if (safeUrl(S.playAllUrl)) {
      $$(".play-all").forEach((a) => { a.href = S.playAllUrl; a.hidden = false; });
    }
    document.addEventListener("click", (e) => {
      const p = e.target.closest("[data-play]");
      if (p) return play(p.dataset.play);
      const sh = e.target.closest("[data-share]");
      if (sh) return share(sh.dataset.share);
    });
    $("#prev").addEventListener("click", () => step(-1));
    $("#next").addEventListener("click", () => step(1));
    $("#share-now").addEventListener("click", () => share(current && current.id));
    $("#close").addEventListener("click", () => {
      $("#player").hidden = true;
      $("#player-video").innerHTML = "";
      current = null;
      $$(".song").forEach((el) => el.classList.remove("playing"));
    });

    // Shared link like ...#song-title scrolls to that song
    const hash = decodeURIComponent(location.hash.slice(1));
    const target = hash && songs.find((s) => s.id === hash);
    if (target) {
      shown = Math.max(shown, songs.indexOf(target) + 1);
      renderGrid();
    }
    if (target) setTimeout(() => document.getElementById(target.id)?.scrollIntoView({ block: "center" }), 100);
  }

  init();
})();
