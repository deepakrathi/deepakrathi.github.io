/* Home page behaviour: builds the app icons and windows from apps-data.js,
   and opens a window when the address ends in #services, #app-saver and so on. */
(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // Runs an animation, unless the visitor asked for reduced motion.
  const move = (el, frames, opts) => (el && el.animate && !calm.matches ? el.animate(frames, opts) : null);
  const buzz = (ms) => { if (!calm.matches && navigator.vibrate) navigator.vibrate(ms); };

  // Simple drawn icons, shown only if the real one from Google Play can't load.
  const petals = Array.from({ length: 8 }, (_, i) => {
    const at = (r, o) => [0, 1].map((k) => (24 + r * (k ? Math.sin : Math.cos)((i * Math.PI) / 4 + o)).toFixed(1)).join(" ");
    return `M${at(5, 0)}Q${at(13, 0.5)} ${at(18, 0)}Q${at(13, -0.5)} ${at(5, 0)}`;
  }).join("");
  const drawn = {
    saver: ["#17140c", "#f0b93a", "M24 8l14 5v11c0 8-6 14-14 17-8-3-14-9-14-17V13zM24 17v13M18.5 25l5.500 5.500 5.500-5.500"],
    aab: ["#14232c", "#8fe3ae", "M12 23a12 12 0 0 1 24 0v15H12zM16 8l3 5M32 8l-3 5M24 20v12M19 27.500l5 5 5-5"],
    ludo: ["#dc3f38", "#fff", "M24 9a7 7 0 1 1-.1 0zM19 23h10l5 15H14z", "#fff"],
    mala: ["#fff", "#3157e8", petals],
    "mala-pro": ["#fff6ec", "#c4501f", petals],
    whisper: ["#3350e8", "#fff", "M8 22v4M14 18v12M20 12v24M26 17v14M32 12v24M38 19v10"]
  };
  const spare = (a) => {
    const d = drawn[a.demo];
    return d ? `<svg viewBox="0 0 48 48" style="background:${d[0]}"><path d="${d[2]}" fill="${d[3] || "none"}" stroke="${d[1]}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : esc(a.name[0]);
  };
  const icon = (a) => `<span class="icon" aria-hidden="true">${spare(a)}<img src="${esc(a.icon)}" alt="" width="76" height="76"></span>`;

  // ---------- phone screens ----------
  const mala = (title, colour, bg) => `<div class="phone" style="--a:${colour};background:${bg}"><h3>${title}</h3><div class="mala"><div><b data-count>0</b>of 108</div><div class="meter"><i data-meter></i></div><button class="tap" data-tap>Tap</button></div></div>`;
  const rows = [["Maps", "#3f9e4d"], ["Notes", "#f4c731"], ["Music", "#dc3f38"], ["Weather", "#3b7fe0"], ["Camera", "#8a6fd1"], ["Recipes", "#e58a3a"]];
  const parts = [["Base app", "base-master.apk"], ["Processor", "arm64-v8a"], ["Screen", "xxhdpi"], ["Language", "English"]];
  const board = () => {
    let grid = "";
    for (let i = 6; i <= 9; i++) grid += `M${i * 10} 0V60M${i * 10} 90V150M0 ${i * 10}H60M90 ${i * 10}H150`;
    for (let i = 1; i <= 14; i++) if (i <= 6 || i >= 9) grid += `M60 ${i * 10}H90M${i * 10} 60V90`;
    const dots = (x, y, c, n = 4) => [[0, 0], [16, 0], [0, 16], [16, 16]].slice(0, n).map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="6" fill="${c}"/>`).join("");
    const [r, g, b, y] = ["#dc3f38", "#3f9e4d", "#3b7fe0", "#f4c731"];
    return `<svg class="board" role="img" aria-label="Ludo board" viewBox="0 0 150 150"><path d="M0 0h60v60H0z" fill="${r}"/><path d="M90 0h60v60H90z" fill="${g}"/><path d="M0 90h60v60H0z" fill="${b}"/><path d="M90 90h60v60H90z" fill="${y}"/><path d="M12 12h36v36H12zM102 12h36v36h-36zM12 102h36v36H12zM102 102h36v36h-36z" fill="#fff"/><path d="M10 70h50v10H10zM10 60h10v10H10z" fill="${r}"/><path d="M70 10h10v50H70zM80 10h10v10H80z" fill="${g}"/><path d="M70 90h10v50H70zM60 130h10v10H60z" fill="${b}"/><path d="M90 70h50v10H90zM130 80h10v10h-10z" fill="${y}"/><path d="${grid}" stroke="#aeb9ba" stroke-width=".7"/><path d="M60 60l15 15-15 15z" fill="${r}"/><path d="M60 60l15 15 15-15z" fill="${g}"/><path d="M60 90l15-15 15 15z" fill="${b}"/><path d="M90 60L75 75l15 15z" fill="${y}"/>${dots(22, 22, r, 3)}<circle cx="45" cy="65" r="4.3" fill="${r}" stroke="#fff" stroke-width="1.2"/>${dots(112, 22, g)}${dots(22, 112, b)}${dots(112, 112, y)}</svg>`;
  };
  const screens = {
    saver: () => `<div class="phone dark-ui"><h3>Installed apps</h3>${rows.map(([n, c]) => `<div class="item"><i style="background:${c}"></i><span>${n}<small>Ready to back up</small></span></div>`).join("")}</div>`,
    aab: () => `<div class="phone green-ui"><h3>Ready to install</h3>${parts.map(([n, s]) => `<div class="part">${n}<small>${s}</small></div>`).join("")}<div class="fake">Install</div></div>`,
    ludo: () => `<div class="phone ludo-ui"><h3>Your turn</h3>${board()}<button class="roll" data-roll><svg aria-hidden="true" viewBox="0 0 60 60" width="74" height="74"><rect x="2" y="2" width="56" height="56" rx="14" fill="#fff"/><path data-pips stroke="#15181f" stroke-width="10" stroke-linecap="round"/></svg><span data-said aria-live="polite">Tap to roll</span></button></div>`,
    mala: () => mala("Radha", "#3157e8", "#fbf7ff"),
    whisper: () => `<div class="mac"><div class="lights"><i></i><i></i><i></i><span>Notes</span></div><div class="note"><span data-typed></span><i class="caret"></i></div><div class="talk"><button class="fn" data-fn aria-label="Hold the fn key to try the dictation demo"><b>fn</b><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c6 5 6 13 0 18M12 3c-6 5-6 13 0 18"/></svg></button><div class="wave" aria-hidden="true">${"<i></i>".repeat(11)}</div></div><p data-hint>Hold the fn key to see a demo</p></div>`,
    "mala-pro": () => mala("Gayatri Mantra", "#c4501f", "#fff8f1")
  };
  const screen = (a) => screens[a.demo] ? screens[a.demo]()
    : a.screenshots && a.screenshots.length ? `<div class="phone"><img src="${esc(a.screenshots[0])}" alt="${esc(a.name)} screenshot" loading="lazy"></div>` : icon(a);

  // ---------- build the page ----------
  $("#apps").innerHTML = APPS.map((a, i) => `<a href="#${esc(a.id)}" style="--i:${i}">${icon(a)}${esc(a.shortName || a.name)}</a>`).join("");
  $("#app-windows").innerHTML = APPS.map((a) => `<section class="win" id="${esc(a.id)}" aria-labelledby="t-${esc(a.id)}"><div class="bar"><span>${esc(a.name)}</span></div><div class="body"><div class="app"><div class="pad">
    <div class="head">${icon(a)}<div><h2 id="t-${esc(a.id)}" tabindex="-1">${esc(a.name)}</h2><p class="stat">${esc(a.stat)}</p></div></div>
    <p class="tag">${esc(a.tagline)}</p><ul class="facts">${(a.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    <div class="row">${a.websiteUrl ? `<a class="btn dark" href="${esc(a.websiteUrl)}">${esc(a.websiteLabel || "Visit the website")}</a>` : ""}${a.playStoreUrl ? `<a class="btn dark" href="${esc(a.playStoreUrl)}">Get it on Google Play</a>` : ""}${a.downloadUrl ? `<a class="btn ${a.websiteUrl ? "line" : "dark"}" href="${esc(a.downloadUrl)}">${esc(a.downloadLabel || "Download")}</a>` : ""}${a.sourceUrl ? `<a class="btn line" href="${esc(a.sourceUrl)}">View the code</a>` : ""}${/^https?:/.test(a.privacyPolicyUrl || "") ? `<a class="btn line" href="${esc(a.privacyPolicyUrl)}">Privacy policy</a>` : ""}</div>${a.note ? `<p class="fine">${esc(a.note)}</p>` : ""}
    </div><div class="stage" style="background:${esc(a.field || "#cfe9e6")}">${screen(a)}</div></div></div></section>`).join("");
  $$(".icon img").forEach((i) => i.addEventListener("error", () => i.remove()));
  $$(".bar").forEach((b) => b.insertAdjacentHTML("beforeend", `<a class="close" href="#home" aria-label="Close window"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></a>`));

  // ---------- windows ----------
  const wins = $$(".win"), desk = $("#desk"), dock = $(".dock"), blob = $(".blob"), baseTitle = document.title;
  let last = null, started = false, tapped = null;

  // Remember what was tapped, so its window can grow out of it.
  addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); tapped = a && !a.closest(".win") ? a : null; }, true);
  const homeOf = (id) => $(`#apps a[href="#${CSS.escape(id)}"] .icon`) || $(`.dock a[href="#${CSS.escape(id)}"]`) || dock;

  // The point on the window that sits over the icon, used as the centre of the zoom.
  function aim(win, el) {
    const w = win.getBoundingClientRect(), r = el.getBoundingClientRect();
    win.style.transformOrigin = `${r.left + r.width / 2 - w.left}px ${r.top + r.height / 2 - w.top}px`;
  }
  function halt(win) {
    if (win.anim) { win.anim.onfinish = null; win.anim.cancel(); win.anim = null; }
    win.classList.remove("shut"); win.inert = false;
  }
  function openWin(win, from) {
    halt(win);
    win.classList.add("open");
    $(".body", win).scrollTop = 0;
    aim(win, from);
    win.anim = move(win, [{ scale: 0.12, opacity: 0, borderRadius: "120px" }, { opacity: 1, offset: 0.35 }, { scale: 1, opacity: 1 }], { duration: 520, easing: "cubic-bezier(.32,.9,.24,1.03)" });
    // The contents follow, one after another.
    $$("h2,.stat,.lead,.tag,.card,.facts li,.post,.body .row,.small,.body>.btn", win).slice(0, 16).forEach((el, i) =>
      move(el, [{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }], { duration: 420, delay: 130 + i * 35, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }));
    move($(".phone,.mac", win), [{ translate: "0 70px", rotate: "4deg", opacity: 0 }, { translate: "0 0", rotate: "0deg", opacity: 1 }], { duration: 650, delay: 160, easing: "cubic-bezier(.34,1.4,.64,1)", fill: "backwards" });
  }
  function closeWin(win) {
    halt(win);
    aim(win, homeOf(win.id));
    const done = () => { win.classList.remove("open"); halt(win); };
    const a = move(win, [{ scale: 1, opacity: 1 }, { opacity: 0.9, offset: 0.6 }, { scale: 0.1, opacity: 0, borderRadius: "120px" }], { duration: 300, easing: "cubic-bezier(.5,0,.75,.5)", fill: "forwards" });
    if (!a) return done();
    win.classList.add("shut"); win.inert = true; win.anim = a; a.onfinish = done;
  }
  function slideBlob() {
    const on = $(".dock a[aria-current]");
    if (!on) return;
    blob.style.width = on.offsetWidth + "px";
    blob.style.translate = on.offsetLeft + "px 0";
  }

  function show() {
    // Uno used to be called whisperFree, so old links still open its window.
    if (location.hash === "#whisperfree") history.replaceState(null, "", "#uno");
    const id = decodeURIComponent(location.hash.slice(1));
    const win = wins.find((w) => w.id === id), old = wins.find((w) => w.id === last);
    $$(".dock a").forEach((a) => {
      const to = a.hash.slice(1), on = to === id || (to === "home" && (!win || APPS.some((x) => x.id === id)));
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    slideBlob();
    document.title = win ? `${$(".bar span", win).textContent} | Deepak Rathi` : baseTitle;
    document.body.classList.toggle("busy", !!win);
    if (old && old !== win) closeWin(old);
    desk.classList.toggle("away", !!win);
    if (win && win !== old) {
      openWin(win, tapped && tapped.hash === "#" + id ? tapped.querySelector(".icon") || tapped : homeOf(id));
      $("h2", win).focus({ preventScroll: true });
    } else if (!win && started) {
      const back = last && $(`#desk a[href="#${CSS.escape(last)}"]`);
      if (back) {
        back.focus({ preventScroll: true });
        move($(".icon", back), [{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 320, delay: 200, easing: "ease-out" });
      }
    }
    tapped = null; last = win ? id : null; started = true;
  }
  addEventListener("hashchange", show);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && last) location.hash = "home"; });
  addEventListener("resize", slideBlob);
  show();
  requestAnimationFrame(() => requestAnimationFrame(() => blob.classList.add("live")));
  if (document.fonts) document.fonts.ready.then(slideBlob);

  // ---------- the hills follow the mouse ----------
  if (matchMedia("(hover:hover) and (min-width:901px)").matches) {
    const scene = $(".scene");
    let queued = false;
    addEventListener("pointermove", (e) => {
      if (queued || last || calm.matches) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scene.style.setProperty("--mx", ((0.5 - e.clientX / innerWidth) * 30).toFixed(1));
        scene.style.setProperty("--my", ((0.5 - e.clientY / innerHeight) * 12 + 6).toFixed(1));
      });
    }, { passive: true });
  }

  // ---------- downloads count up ----------
  $$("[data-up]").forEach((el) => {
    if (calm.matches || last) return;
    const end = +el.dataset.up, tail = el.textContent.replace(/^\d+/, ""), t0 = performance.now() + 700;
    const step = (t) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1100));
      el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + tail;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  // ---------- mala counter ----------
  let count = 27;
  $("#beads").innerHTML = Array.from({ length: 27 }, (_, i) => {
    const t = (i / 27) * 2 * Math.PI - Math.PI / 2;
    return `<circle cx="${(50 + 42 * Math.cos(t)).toFixed(1)}" cy="${(50 + 42 * Math.sin(t)).toFixed(1)}" r="4.2"/>`;
  }).join("");
  const beads = $$("#beads circle");
  function draw() {
    $$("[data-count]").forEach((e) => (e.textContent = count));
    $$("[data-meter]").forEach((e) => (e.style.width = (count / 108) * 100 + "%"));
    const lit = Math.round((count / 108) * 27);
    beads.forEach((b, i) => b.setAttribute("fill", i < lit ? "#c4501f" : "#e9c9a9"));
    return lit;
  }
  const bump = [{ scale: 1 }, { scale: 1.22 }, { scale: 1 }];
  $$("[data-tap]").forEach((b) => b.addEventListener("click", () => {
    count = count >= 108 ? 1 : count + 1;
    const lit = draw(), full = count === 108;
    buzz(full ? [40, 60, 40] : 12);
    $$("[data-count]").forEach((e) => move(e, bump, { duration: 220, easing: "ease-out" }));
    if (full) beads.forEach((c, i) => move(c, [{ scale: 1 }, { scale: 1.8 }, { scale: 1 }], { duration: 500, delay: i * 28, easing: "ease-out" }));
    else move(beads[Math.max(0, lit - 1)], [{ scale: 1 }, { scale: 1.8 }, { scale: 1 }], { duration: 320, easing: "ease-out" });
    if (b.classList.contains("tap") && !calm.matches) {
      const ring = document.createElement("span");
      ring.className = "ring"; b.append(ring);
      move(ring, [{ scale: 1, opacity: 0.7 }, { scale: 1.35, opacity: 0 }], { duration: 550, easing: "ease-out", fill: "forwards" }).onfinish = () => ring.remove();
    }
  }));
  draw();

  // ---------- dice ----------
  const PIPS = ["M30 30h.01", "M18 18h.01M42 42h.01", "M18 18h.01M30 30h.01M42 42h.01", "M18 18h.01M42 18h.01M18 42h.01M42 42h.01", "M18 18h.01M42 18h.01M30 30h.01M18 42h.01M42 42h.01", "M18 17h.01M42 17h.01M18 30h.01M42 30h.01M18 43h.01M42 43h.01"];
  $$("[data-pips]").forEach((p) => p.setAttribute("d", PIPS[4]));
  $$("[data-roll]").forEach((b) => {
    let rolling = false;
    b.addEventListener("click", () => {
      if (rolling) return;
      const n = Math.floor(Math.random() * 6), face = (i) => $("[data-pips]", b).setAttribute("d", PIPS[i]);
      const land = () => { rolling = false; face(n); $("[data-said]", b).textContent = `You rolled ${n + 1}`; };
      if (calm.matches) return land();
      rolling = true; buzz(20);
      move($("svg", b), [{ rotate: "0deg", translate: "0 0", scale: 1 }, { translate: "0 -34px", scale: 1.12, offset: 0.4 }, { translate: "0 0", scale: 1, offset: 0.8 }, { translate: "0 -6px", offset: 0.9 }, { rotate: "720deg", translate: "0 0", scale: 1 }], { duration: 700, easing: "ease-out" });
      let i = 0;
      const spin = setInterval(() => { if (++i > 6) { clearInterval(spin); land(); } else face((n + i) % 6); }, 95);
    });
  });

  // ---------- Uno demo: hold to "speak", let go to see the words typed ----------
  const LINES = ["Moving our call to 4 pm. See you there.", "Remember to water the plants this evening.", "This sentence was spoken, not typed."];
  $$("[data-fn]").forEach((key) => {
    const box = key.closest(".mac"), out = $("[data-typed]", box), hint = $("[data-hint]", box);
    let line = 0, typing = 0, held = false;
    const down = () => {
      if (held) return;
      held = true; clearInterval(typing); out.textContent = "";
      box.classList.add("rec"); hint.textContent = "Listening\u2026 now let go"; buzz(12);
    };
    const up = () => {
      if (!held) return;
      held = false; box.classList.remove("rec");
      const text = LINES[line++ % LINES.length];
      hint.textContent = "Demo with sample text. Hold fn again.";
      if (calm.matches) { out.textContent = text; return; }
      let i = 0;
      typing = setInterval(() => { out.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(typing); }, 22);
    };
    key.addEventListener("pointerdown", (e) => { e.preventDefault(); key.focus(); down(); });
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    key.addEventListener("contextmenu", (e) => e.preventDefault());
    key.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); down(); } });
    key.addEventListener("keyup", up);
    key.addEventListener("blur", up);
  });

  // ---------- clock ----------
  const tick = () => ($("#clock").textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
  tick(); setInterval(tick, 10000);
})();
