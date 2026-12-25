/* Home page behaviour: builds the app icons and windows from apps-data.js,
   and opens a window when the address ends in #services, #app-saver and so on. */
(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const PLAY = "https://play.google.com/store/apps/developer?id=Android+Trail";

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
    "mala-pro": ["#fff6ec", "#c4501f", petals]
  };
  const spare = (a) => {
    const d = drawn[a.demo];
    return d ? `<svg viewBox="0 0 48 48" style="background:${d[0]}"><path d="${d[2]}" fill="${d[3] || "none"}" stroke="${d[1]}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : esc(a.name[0]);
  };
  const icon = (a) => `<span class="icon" aria-hidden="true">${spare(a)}<img src="${esc(a.icon)}" alt="" width="76" height="76"></span>`;

  // ---------- phone screens ----------
  const mala = (title, colour, bg) => `<div class="phone" style="--a:${colour};background:${bg}"><h3>${title}</h3><div class="mala"><div><b data-count>0</b>of 108</div><div class="meter"><i data-meter></i></div><button class="tap" data-tap>Tap</button></div></div>`;
  const rows = [["Maps", 4, "#3f9e4d"], ["Notes", 1, "#f4c731"], ["Music", 5, "#dc3f38"], ["Weather", 3, "#3b7fe0"], ["Camera", 4, "#8a6fd1"], ["Recipes", 2, "#e58a3a"]];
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
    saver: () => `<div class="phone dark-ui"><h3>Installed apps</h3>${rows.map(([n, p, c]) => `<div class="item"><i style="background:${c}"></i><span>${n}<small>${p} part${p > 1 ? "s" : ""}</small></span></div>`).join("")}</div>`,
    aab: () => `<div class="phone green-ui"><h3>Ready to install</h3>${parts.map(([n, s]) => `<div class="part">${n}<small>${s}</small></div>`).join("")}<div class="fake">Install</div></div>`,
    ludo: () => `<div class="phone ludo-ui"><h3>Your turn</h3>${board()}<button class="roll" data-roll><svg aria-hidden="true" viewBox="0 0 60 60" width="74" height="74"><rect x="2" y="2" width="56" height="56" rx="14" fill="#fff"/><path data-pips stroke="#15181f" stroke-width="10" stroke-linecap="round"/></svg><span data-said aria-live="polite">Tap to roll</span></button></div>`,
    mala: () => mala("Radha", "#3157e8", "#fbf7ff"),
    "mala-pro": () => mala("Gayatri Mantra", "#c4501f", "#fff8f1")
  };
  const screen = (a) => screens[a.demo] ? screens[a.demo]()
    : a.screenshots && a.screenshots.length ? `<div class="phone"><img src="${esc(a.screenshots[0])}" alt="${esc(a.name)} screenshot" loading="lazy"></div>` : icon(a);

  // ---------- build the page ----------
  $("#apps").innerHTML = APPS.map((a) => `<a href="#${esc(a.id)}">${icon(a)}${esc(a.shortName || a.name)}</a>`).join("") +
    `<a href="${PLAY}"><span class="icon" style="background:#0d6468" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M17 12l20 12-20 12z" fill="#ffc145" stroke="#ffc145" stroke-width="3" stroke-linejoin="round"/></svg></span>Google Play</a>`;
  $("#app-windows").innerHTML = APPS.map((a) => `<section class="win" id="${esc(a.id)}" aria-labelledby="t-${esc(a.id)}"><div class="bar"><span>${esc(a.name)}</span></div><div class="body"><div class="app"><div class="pad">
    <div class="head">${icon(a)}<div><h2 id="t-${esc(a.id)}" tabindex="-1">${esc(a.name)}</h2><p class="stat">${esc(a.stat)}</p></div></div>
    <p class="tag">${esc(a.tagline)}</p><ul class="facts">${(a.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    <div class="row"><a class="btn dark" href="${esc(a.playStoreUrl)}">Get it on Google Play</a>${a.privacyPolicyUrl ? `<a class="btn line" href="${esc(a.privacyPolicyUrl)}">Privacy policy</a>` : ""}</div>
    </div><div class="stage" style="background:${esc(a.field || "#cfe9e6")}">${screen(a)}</div></div></div></section>`).join("");
  $$(".icon img").forEach((i) => i.addEventListener("error", () => i.remove()));
  $$(".bar").forEach((b) => b.insertAdjacentHTML("beforeend", `<a class="close" href="#home" aria-label="Close window"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></a>`));

  // ---------- windows ----------
  const wins = $$(".win"), desk = $("#desk"), baseTitle = document.title;
  let last = null, started = false;
  function show() {
    const id = decodeURIComponent(location.hash.slice(1));
    const win = wins.find((w) => w.id === id);
    wins.forEach((w) => w.classList.toggle("open", w === win));
    desk.style.visibility = win ? "hidden" : "";
    document.body.classList.toggle("busy", !!win);
    $$(".dock a").forEach((a) => {
      const to = a.hash.slice(1), on = to === id || (to === "home" && (!win || APPS.some((x) => x.id === id)));
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    document.title = win ? `${$(".bar span", win).textContent} | Deepak Rathi` : baseTitle;
    if (win) { $(".body", win).scrollTop = 0; $("h2", win).focus({ preventScroll: true }); }
    else if (started) { const back = last && $(`#desk a[href="#${CSS.escape(last)}"]`); if (back) back.focus({ preventScroll: true }); }
    last = win ? id : null; started = true;
  }
  addEventListener("hashchange", show);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && last) location.hash = "home"; });
  show();

  // ---------- mala counter ----------
  let count = 27;
  function draw() {
    $$("[data-count]").forEach((e) => (e.textContent = count));
    $$("[data-meter]").forEach((e) => (e.style.width = (count / 108) * 100 + "%"));
    const lit = Math.round((count / 108) * 27);
    $("#beads").innerHTML = Array.from({ length: 27 }, (_, i) => {
      const t = (i / 27) * 2 * Math.PI - Math.PI / 2;
      return `<circle cx="${(50 + 42 * Math.cos(t)).toFixed(1)}" cy="${(50 + 42 * Math.sin(t)).toFixed(1)}" r="4.2" fill="${i < lit ? "#c4501f" : "#e9c9a9"}"/>`;
    }).join("");
  }
  $$("[data-tap]").forEach((b) => b.addEventListener("click", () => { count = count >= 108 ? 1 : count + 1; draw(); }));
  draw();

  // ---------- dice ----------
  const PIPS = ["M30 30h.01", "M18 18h.01M42 42h.01", "M18 18h.01M30 30h.01M42 42h.01", "M18 18h.01M42 18h.01M18 42h.01M42 42h.01", "M18 18h.01M42 18h.01M30 30h.01M18 42h.01M42 42h.01", "M18 17h.01M42 17h.01M18 30h.01M42 30h.01M18 43h.01M42 43h.01"];
  $$("[data-pips]").forEach((p) => p.setAttribute("d", PIPS[4]));
  $$("[data-roll]").forEach((b) => b.addEventListener("click", () => {
    const n = Math.floor(Math.random() * 6);
    $("[data-pips]", b).setAttribute("d", PIPS[n]);
    $("[data-said]", b).textContent = `You rolled ${n + 1}`;
  }));

  // ---------- clock ----------
  const tick = () => ($("#clock").textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
  tick(); setInterval(tick, 10000);
})();
