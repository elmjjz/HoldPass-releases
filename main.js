import { build, listen, play, setSite } from "./phone.js";

const REPO = "elmjjz/HoldPass-releases";
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// English text. The Arabic is in index.html.
const EN = {
  skip: "Skip to content",
  title: "Your passwords, on your phone and nowhere\u00a0else.",
  lead: "A password vault for Android, with no account to create and no cloud to upload to.",
  requires: "For Android 8 or newer.",
  try: "The phone works. Lock its vault, then open it with any six digits.",
  lockTitle: "Guessing won't open it",
  lockBody: "After five wrong tries, entry stops for half a minute. The wait then grows with every mistake, up to an hour.",
  lockBody2: "Copying the vault files to another device doesn't help either: the key is tied to your phone's security chip.",
  fillTitle: "It knows a site by its address",
  fillBody: "On the real site it suggests your login and fills it with a tap. A look-alike page gets nothing, however good the copy.",
  siteReal: "The real site", siteFake: "The look-alike",
  genTitle: "A new password for every account",
  genBody: "Set the length and symbols, or pick a phrase made of words that are easy to remember. The app tells you how long each would take to crack.",
  genTry: "The generator on the phone runs by the app's own rules. Try it.",
  healthTitle: "It shows you what to change",
  healthBody: "A weak password, one used in two accounts, or one unchanged for over a year. The check finds them on your phone, and nothing in the vault is sent anywhere.",
  setTitle: "It locks when you leave",
  setBody: "You decide when the vault locks and when a copied password is cleared. Your backup is a file locked with a password you choose, kept wherever you like.",
  doorTitle: "The vault is yours alone",
  insTitle: "Installing",
  ins1: "Download the file on your phone:",
  ins2: "Open it. If the phone asks to allow installs from your browser, allow it.",
  ins3: "If Google Play Protect shows a warning, tap \"More details\", then \"Install anyway\".",
  ins4: "Choose your 6-digit PIN, then turn on autofill when the app offers it.",
  ptsTitle: "And three dots are up to you", ptsTry: "Touch the dots of the mark to complete it.",
  allReleases: "All versions", repo: "Repository on GitHub",
  motto: "Your secret stays in your pocket.", by: "Developed by",
};
const AR = {};
$$("[data-i18n]").forEach((el) => { AR[el.dataset.i18n] = el.textContent; });

// Text that changes with the release or the page state.
const UI = {
  ar: {
    page: document.title, other: "English", otherLang: "en", nav: "أقسام الصفحة", site: "نوع الصفحة",
    latest: "تحميل أحدث إصدار", version: (v) => `تحميل الإصدار ${v}`,
    meta: (size, date) => `${size} ميغابايت، صدر في ${date}.`,
    failed: "تعذّر جلب رقم الإصدار، فالزر يفتح صفحة أحدث إصدار.",
    locale: "ar-u-nu-latn-ca-gregory",
    toNight: "وضع الليل", toDay: "وضع النهار",
    points: [
      ["رمز لا يعرفه غيرك", "لا يُحفظ رمزك في أي مكان، ولا خادم يستعيده لك. اختر ستة أرقام تثبت في ذهنك ولا يتوقعها من يعرفك."],
      ["نسخة خارج الهاتف", "إن ضاع هاتفك أعادت إليك النسخة الاحتياطية حساباتك. صدّرها من الإعدادات، واقفلها بكلمة مرور قوية تتذكّرها."],
      ["هاتف تثق به", "حدّث نظامه ولا تكسر حمايته، وأبعد الشاشة عن العيون حين تكتب رمزك."],
    ],
  },
  en: {
    page: "HoldPass: a password manager for Android with no account and no cloud", other: "العربية", otherLang: "ar", nav: "Page sections", site: "Kind of page",
    latest: "Download the latest version", version: (v) => `Download version ${v}`,
    meta: (size, date) => `${size} MB, released ${date}.`,
    failed: "The version number could not be loaded, so the button opens the latest release page.",
    locale: "en-GB",
    toNight: "Night mode", toDay: "Day mode",
    points: [
      ["A PIN only you know", "Your PIN is never stored, and no server can bring it back. Pick six digits that stay in your mind and that people who know you wouldn't expect."],
      ["A copy off the phone", "If you lose the phone, a backup brings your logins back. Export it from Settings and lock it with a strong password you'll remember."],
      ["A phone you trust", "Keep its system up to date, don't root it, and turn the screen away from other eyes when you type your PIN."],
    ],
  },
};

// Language and night mode are remembered between visits.
const remember = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage is off */ } };
const recall = (key) => { try { return localStorage.getItem(key); } catch { return null; } };

let lang = "ar";
let release = null; // null while loading, false if it failed
const screens = $$(".screen");
const chapters = $$(".chapter");
const wide = matchMedia("(min-width: 900px)");

// Splits text into words, each with a row of dots over it.
function veilWords(el, text) {
  el.replaceChildren(...text.split(" ").flatMap((word, i) => {
    const w = document.createElement("span");
    const inner = document.createElement("span");
    w.className = "w";
    w.style.setProperty("--i", i);
    inner.textContent = word;
    w.append(inner);
    return i ? [" ", w] : [w];
  }));
}

function render() {
  const t = UI[lang];
  const words = lang === "ar" ? AR : EN;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t.page;
  $$("[data-i18n]").forEach((el) => {
    const text = words[el.dataset.i18n];
    if ("veil" in el.dataset) veilWords(el, text); else el.textContent = text;
  });
  $("#lang").textContent = t.other;
  $("#lang").lang = t.otherLang;
  $("#code").setAttribute("aria-label", t.nav);
  $("#site").setAttribute("aria-label", t.site);
  chapters.forEach((c, i) => $("#code").children[i].setAttribute("aria-label", words[c.querySelector("h1, h2").dataset.i18n]));
  build(lang, screens);
  renderRelease();
  renderTouch();
  renderPoint();
}

function renderRelease() {
  const t = UI[lang];
  $$("[data-download-label]").forEach((el) => { el.textContent = release ? t.version(release.version) : t.latest; });
  if (release) {
    const date = new Intl.DateTimeFormat(t.locale, { dateStyle: "long" }).format(new Date(release.date));
    $$("[data-meta]").forEach((el) => { el.textContent = t.meta((release.size / 1e6).toFixed(1), date); });
    $$("[data-download]").forEach((el) => { el.href = release.url; });
    $("[data-file]").textContent = release.file;
  } else if (release === false) {
    $("[data-meta]").textContent = t.failed;
  }
}

// Reads the latest release. If this fails, the buttons keep their link to the release page.
async function loadRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    // Accept download links from this repository only.
    const apk = data.assets.find((a) => a.name.endsWith(".apk") && a.browser_download_url.startsWith(`https://github.com/${REPO}/releases/download/`));
    release = {
      version: data.tag_name.replace(/^v/, ""), date: data.published_at, url: apk.browser_download_url,
      file: apk.name, size: apk.size,
    };
  } catch {
    release = false;
  }
  renderRelease();
}

// Wide windows share one phone; on narrow ones each chapter has its own.
function place() {
  screens.forEach((s, i) => (wide.matches ? $("#phone .glass") : chapters[i].querySelector(".glass")).append(s));
  show(active);
}

let active = 0;
function show(i) {
  active = i;
  screens.forEach((s, n) => {
    s.classList.toggle("on", n === i);
    s.classList.toggle("past", n < i);
    s.inert = wide.matches && n !== i;
  });
}

const code = $("#code");
chapters.forEach((c) => {
  const a = document.createElement("a");
  a.href = `#${c.id || "top"}`;
  code.append(a);
});

// The section in the middle of the window sets the colors, the phone screen and the progress dots.
const middle = new IntersectionObserver((list) => {
  for (const e of list) {
    if (!e.isIntersecting) continue;
    document.body.dataset.tone = e.target.dataset.tone;
    const i = chapters.indexOf(e.target);
    const reached = i < 0 ? chapters.length : i + 1;
    [...code.children].forEach((a, n) => {
      a.classList.toggle("on", n < reached);
      if (n === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    code.classList.toggle("done", i < 0);
    if (i >= 0) { show(i); play(e.target.dataset.screen); }
  }
}, { rootMargin: "-50% 0px -50% 0px" });
$$("main [data-tone]").forEach((s) => middle.observe(s));

const reader = new IntersectionObserver((list) => {
  for (const e of list) if (e.isIntersecting) { e.target.classList.add("read"); reader.unobserve(e.target); }
}, { threshold: 0.35 });

// Phone tilt and vault doors follow the scroll.
const door = $(".door");
let queued = false;
function onScroll() {
  queued = false;
  const h = innerHeight;
  const clamp = (n) => Math.min(1, Math.max(0, n));
  $("#phone").style.setProperty("--turn", 1 - clamp(scrollY / (h * 0.8)));
  const box = door.getBoundingClientRect();
  const open = clamp(-box.top / (door.offsetHeight - h) * 1.35);
  door.style.setProperty("--open", open);
  // Dark header text once the doors are out of its way.
  door.dataset.tone = open > 0.8 ? "open" : "ink";
  if (box.top < h / 2 && box.bottom > h / 2) document.body.dataset.tone = door.dataset.tone;
  document.body.classList.toggle("at-door", box.top <= 0 && box.bottom > 60);
}
if (!REDUCED) {
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
}

// Night mode, spreading out from the fingerprint button.
const root = document.documentElement;
const touch = $("#touch");
let night = false;
function renderTouch() {
  $("#touchLabel").textContent = night ? UI[lang].toDay : UI[lang].toNight;
}
function setNight(on) {
  night = on;
  root.classList.toggle("night", on);
  $("meta[name=theme-color]").content = on ? "#17122B" : "#E6DDFF";
  renderTouch();
}
async function turn() {
  if (touch.classList.contains("reading")) return;
  const next = !night;
  remember("night", next ? "1" : "");
  if (REDUCED || !document.startViewTransition) { setNight(next); return; }
  touch.classList.add("reading");
  await new Promise((r) => setTimeout(r, 650));
  const b = touch.querySelector("svg").getBoundingClientRect();
  const x = b.left + b.width / 2;
  const y = b.top + b.height / 2;
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add("turning");
  const change = document.startViewTransition(() => setNight(next));
  change.ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
    { duration: 1100, easing: "cubic-bezier(.6, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" },
  ), () => { /* effect skipped */ });
  await change.finished.catch(() => {});
  root.classList.remove("turning");
  touch.classList.remove("reading");
}
touch.addEventListener("click", turn);

const emblem = $("#emblem");
const dots = [...emblem.querySelectorAll("button")];
const seen = new Set([0]);
let point = 0;
function renderPoint() {
  const [title, body] = UI[lang].points[point];
  $("#ptTitle").textContent = title;
  $("#ptBody").textContent = body;
  dots.forEach((d, i) => {
    d.setAttribute("aria-label", UI[lang].points[i][0]);
    d.setAttribute("aria-pressed", i === point);
    d.classList.toggle("seen", seen.has(i));
  });
  emblem.dataset.lit = seen.size;
}
dots.forEach((d, i) => d.addEventListener("click", () => {
  point = i;
  seen.add(i);
  renderPoint();
  if (!REDUCED) $(".point").animate({ opacity: [0, 1], translate: ["0 14px", "0 0"], filter: ["blur(8px)", "none"] }, { duration: 500, easing: "cubic-bezier(.16, 1, .3, 1)" });
}));

$("#site").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  $$("#site button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  setSite(b.dataset.site);
});
$("#lang").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  remember("lang", lang);
  render();
  play(chapters[active].dataset.screen);
});
listen(document);

// The visitor's own choice comes first, then the browser's languages.
const readsArabic = navigator.languages.some((l) => /^ar(-|$)/i.test(l));
lang = ["ar", "en"].includes(recall("lang")) ? recall("lang") : readsArabic ? "ar" : "en";
render();
setNight(root.classList.contains("night"));
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (recall("night") === null) setNight(e.matches);
});
place();
wide.addEventListener("change", place);
if (!REDUCED) {
  document.body.classList.add("moving");
  onScroll();
  $$("[data-veil]").forEach((el) => reader.observe(el));
}
loadRelease();
