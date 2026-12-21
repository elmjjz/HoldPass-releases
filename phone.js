// App screens shown in the phone. The accounts are samples; nothing typed here is stored or sent.

const TEXT = {
  ar: {
    welcome: "أهلًا بعودتك", enter: "أدخل رمزك", wrong: "الرمز غير صحيح", wait: (t) => `محاولات كثيرة. حاول مجددًا بعد ${t}`,
    erase: "حذف رقم", finger: "استخدام البصمة",
    vault: "الخزنة", hi: "مرحبًا، سارة", search: "ابحث في الخزنة", all: "الكل", fav: "المفضلة", email: "البريد", money: "المالية", work: "العمل", shop: "التسوق",
    items: (n) => ["", "عنصر واحد", "عنصران"][n] || (n <= 10 ? `${n} عناصر` : `${n} عنصرًا`),
    copied: "تم نسخ كلمة المرور · تُمسح بعد 30 ث", copiedGen: "تم النسخ", copyOf: (n) => `نسخ كلمة مرور ${n}`, lock: "قفل الآن", generator: "المولّد", settings: "الإعدادات",
    names: { mail: "البريد الشخصي", bank: "حساب البنك", office: "بوابة العمل", books: "متجر الكتب", home: "شبكة المنزل", photos: "ألبوم الصور", travel: "حجز الرحلات" },
    signin: "تسجيل الدخول", user: "اسم المستخدم", pass: "كلمة المرور", go: "دخول",
    genTitle: "مولّد كلمات المرور", password: "كلمة مرور", phrase: "عبارة مرور", length: "الطول", words: "عدد الكلمات", again: "توليد غيرها", copy: "نسخ",
    upper: "أحرف كبيرة A–Z", lower: "أحرف صغيرة a–z", digits: "أرقام 0–9", symbols: "رموز !@#",
    crack: ["يمكن كسرها في أقل من يوم", "يمكن كسرها خلال سنوات", "يستغرق كسرها قرونًا", "يستحيل كسرها عمليًا"],
    health: "فحص كلمات المرور", local: "يجري الفحص على هذا الهاتف فقط.", weak: "ضعيفة", reused: "مستخدمة في أكثر من حساب", old: "لم تُحدَّث منذ أكثر من سنة",
    security: "الأمان", backup: "النسخ الاحتياطي والاستعادة", autolock: "القفل التلقائي", autolockV: "فور الخروج", bio: "الفتح بالبصمة", bioS: "بالبصمة أو الوجه",
    shots: "منع لقطات الشاشة", shotsS: "إخفاء المحتوى من اللقطات والتطبيقات الأخيرة", clip: "مسح الحافظة", clipV: "بعد 30 ثانية", trash: "سلة المهملات", trashS: "تبقى العناصر المحذوفة 7 أيام",
    exp: "تصدير نسخة", expS: "إنشاء ملف احتياطي محلي ومشفّر", imp: "استيراد نسخة", impS: "تحميل نسخة سابقة مشفّرة",
  },
  en: {
    welcome: "Welcome back", enter: "Enter your PIN", wrong: "Incorrect PIN", wait: (t) => `Too many attempts. Try again in ${t}`,
    erase: "Delete digit", finger: "Use fingerprint",
    vault: "Vault", hi: "Hi, Sara", search: "Search vault", all: "All", fav: "Favorites", email: "Email", money: "Finance", work: "Work", shop: "Shopping",
    items: (n) => (n === 1 ? "1 item" : `${n} items`),
    copied: "Password copied · cleared in 30 s", copiedGen: "Copied", copyOf: (n) => `Copy password for ${n}`, lock: "Lock now", generator: "Generator", settings: "Settings",
    names: { mail: "Personal mail", bank: "Bank login", office: "Work portal", books: "Bookshop", home: "Home network", photos: "Photo album", travel: "Trip booking" },
    signin: "Sign in", user: "Username", pass: "Password", go: "Sign in",
    genTitle: "Password generator", password: "Password", phrase: "Passphrase", length: "Length", words: "Words", again: "Generate another", copy: "Copy",
    upper: "Uppercase A–Z", lower: "Lowercase a–z", digits: "Digits 0–9", symbols: "Symbols !@#",
    crack: ["could be broken in less than a day", "could be broken within years", "would take centuries to break", "practically impossible to break"],
    health: "Password check", local: "The check runs on this phone only.", weak: "Weak", reused: "Used in more than one account", old: "Not updated for over a year",
    security: "Security", backup: "Backup and restore", autolock: "Auto-lock", autolockV: "Immediately on leaving", bio: "Fingerprint unlock", bioS: "Fingerprint or face",
    shots: "Screenshot protection", shotsS: "Hide content in screenshots and recent apps", clip: "Clear clipboard", clipV: "After 30 seconds", trash: "Trash", trashS: "Deleted items are kept for 7 days",
    exp: "Export a copy", expS: "Create a local, encrypted backup file", imp: "Import a copy", impS: "Load an earlier encrypted copy",
  },
};

const ACCOUNTS = [
  { id: "mail", user: "sara@example.com", cat: "email", fav: true, color: 0 },
  { id: "bank", user: "sara.k", cat: "money", fav: true, color: 1 },
  { id: "office", user: "s.khalid", cat: "work", color: 2 },
  { id: "books", user: "sara@example.com", cat: "shop", color: 3 },
  { id: "home", user: "admin", cat: "", color: 6 },
  { id: "photos", user: "sara@example.com", cat: "", color: 4 },
  { id: "travel", user: "sara@example.com", cat: "shop", color: 5 },
];

// Same character sets as the app, without look-alikes. The word list is a short sample.
const SETS = { upper: "ABCDEFGHJKLMNPQRSTUVWXYZ", lower: "abcdefghijkmnpqrstuvwxyz", digits: "23456789", symbols: "!@#$%^&*()-_=+[]{};:,.?/~" };
const WORDS = "able acid army away bake barn bead bell bike bird blue boat bold book bowl brave bread brick brush bulb cabin cable calm camel candy cargo cedar chair chalk charm chess cliff clock cloud clove coast comet coral craft crane crisp crown curve dance dawn delta denim desk dome dove dream drift drum dune".split(" ");

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const icon = (name) => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rand = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;

const pinPad = (t, live) => `
  <div class="pin">
    <span class="logo">${icon("logo")}</span>
    <p class="p-head">${t.welcome}</p>
    <p class="p-sub">${t.enter}</p>
    <div class="dots" aria-hidden="true">${"<i></i>".repeat(6)}</div>
    <p class="pin-msg"></p>
    <div class="keys" dir="ltr">
      ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => key(n, live)).join("")}
      ${live ? `<button type="button" class="key bare" data-key="finger" aria-label="${t.finger}">${icon("finger")}</button>` : `<span class="key bare">${icon("finger")}</span>`}
      ${key(0, live)}
      ${live ? `<button type="button" class="key bare" data-key="erase" aria-label="${t.erase}">${icon("erase")}</button>` : `<span class="key bare">${icon("erase")}</span>`}
    </div>
  </div>`;
const key = (n, live) => (live ? `<button type="button" class="key" data-key="${n}">${n}</button>` : `<span class="key" data-key="${n}">${n}</span>`);
const avatar = (name, color) => `<span class="avatar a${color}" aria-hidden="true">${name[0]}</span>`;
const row = (t, a, action = "") => `<li class="row" data-cat="${a.cat}" data-fav="${a.fav || ""}">${avatar(t.names[a.id], a.color)}<span class="who"><b>${t.names[a.id]}${a.fav ? icon("star") : ""}</b><small><bdi>${a.user}</bdi></small></span>${action}</li>`;
const account = (id) => ACCOUNTS.find((a) => a.id === id);
const toggle = (name, label, on) => `<button type="button" class="line" role="switch" aria-checked="${on}" data-toggle="${name}"><span>${label}</span><span class="switch"></span></button>`;
const setting = (ic, color, title, sub, end = "") => `<div class="line set"><span class="tile a${color}">${icon(ic)}</span><span class="grow">${title}${sub ? `<small>${sub}</small>` : ""}</span>${end}</div>`;

const HTML = {
  vault: (t) => `${pinPad(t, true)}
    <div class="list" inert>
      <div class="top"><span class="logo sm">${icon("logo")}</span><span class="grow"><small>${t.hi}</small><b class="p-head">${t.vault}</b></span>
        <a class="round" href="#generator" aria-label="${t.generator}">${icon("key")}</a>
        <button type="button" class="round" data-lock aria-label="${t.lock}">${icon("lock")}</button>
        <a class="round" href="#settings" aria-label="${t.settings}">${icon("gear")}</a></div>
      <div class="search" aria-hidden="true">${icon("search")}<span>${t.search}</span>${icon("sort")}</div>
      <div class="pills">${["all", "fav", "email", "money", "work", "shop"].map((c, i) => `<button type="button" class="pill" data-filter="${c}" aria-pressed="${!i}">${c === "fav" ? icon("star") : ""}${t[c]}</button>`).join("")}</div>
      <p class="count"></p>
      <ul>${ACCOUNTS.map((a) => row(t, a, `<button type="button" class="copy" data-copy aria-label="${t.copyOf(t.names[a.id])}">${icon("copy")}</button>`)).join("")}</ul>
      <span class="fab" aria-hidden="true">${icon("plus")}</span>
      <p class="toast" role="status"></p>
    </div>`,
  lock: (t) => pinPad(t, false),
  fill: (t) => `<div class="web">
      <div class="url" dir="ltr">${icon("lock")}<span>bank.com<em>.evil.net</em></span></div>
      <p class="p-head">${t.signin}</p>
      <div class="input" data-field="user"><small>${t.user}</small><span dir="ltr"></span></div>
      <div class="offer"><span class="logo xs">${icon("logo")}</span><span class="who"><b>${t.names.bank}</b><small><bdi>sara.k</bdi></small></span></div>
      <div class="input" data-field="pass"><small>${t.pass}</small><span dir="ltr"></span></div>
      <div class="submit">${t.go}</div>
    </div>`,
  gen: (t) => `<div class="app">
      <p class="bar-title">${t.genTitle}</p>
      <div class="result"><output dir="ltr"></output><small class="crack"></small>
        <span class="acts"><button type="button" class="round act" data-again aria-label="${t.again}">${icon("refresh")}</button><button type="button" class="round act" data-copygen aria-label="${t.copy}">${icon("copy")}</button></span></div>
      <div class="pills"><button type="button" class="pill" data-mode="password" aria-pressed="true">${t.password}</button><button type="button" class="pill" data-mode="phrase" aria-pressed="false">${t.phrase}</button></div>
      <div class="group"><label class="range"><span><span data-range-name>${t.length}</span><b data-range-value>20</b></span><input type="range" min="8" max="64" value="20"></label></div>
      <div class="group sets">${toggle("upper", t.upper, true)}${toggle("lower", t.lower, true)}${toggle("digits", t.digits, true)}${toggle("symbols", t.symbols, true)}</div>
      <p class="toast" role="status"></p>
    </div>`,
  health: (t) => `<div class="app">
      <p class="bar-title">${t.health}</p><p class="note">${t.local}</p>
      <p class="label">${t.weak} · 1</p><ul>${row(t, account("home"))}</ul>
      <p class="label">${t.reused} · 2</p><ul>${row(t, account("books"))}${row(t, account("travel"))}</ul>
      <p class="label">${t.old} · 1</p><ul>${row(t, account("photos"))}</ul>
      <span class="scan" aria-hidden="true"></span>
    </div>`,
  set: (t) => `<div class="app">
      <p class="bar-title">${t.settings}</p>
      <p class="label">${t.security}</p>
      <div class="group">
        ${setting("timer", 0, t.autolock, "", `<span class="value">${t.autolockV}</span>`)}
        ${setting("finger", 2, t.bio, t.bioS, `<span class="switch"></span>`)}
        ${setting("eye", 4, t.shots, t.shotsS, `<span class="switch"></span>`)}
      </div>
      <p class="label">${t.vault}</p>
      <div class="group">
        ${setting("clip", 6, t.clip, "", `<span class="value">${t.clipV}</span>`)}
        ${setting("trash", 3, t.trash, t.trashS)}
      </div>
      <p class="label">${t.backup}</p>
      <div class="group">${setting("up", 1, t.exp, t.expS)}${setting("down", 5, t.imp, t.impS)}</div>
    </div>`,
};

const el = {}; // screen name -> element
let t = TEXT.ar;
let run = 0; // raised whenever the active screen changes, which stops the sequence in progress
let opened = false; // the opening sequence plays once
const q = (s, sel) => el[s].querySelector(sel);
const qa = (s, sel) => [...el[s].querySelectorAll(sel)];

function dots(s, n, bad = false) {
  qa(s, ".dots i").forEach((d, i) => d.classList.toggle("on", i < n));
  q(s, ".dots").classList.toggle("bad", bad);
}
function press(s, k) {
  const b = q(s, `[data-key="${k}"]`);
  b.classList.add("hit");
  setTimeout(() => b.classList.remove("hit"), 140);
}
function toast(s, text) {
  const n = q(s, ".toast");
  n.textContent = text;
  n.classList.add("on");
  clearTimeout(n.timer);
  n.timer = setTimeout(() => n.classList.remove("on"), 2600);
}

// Vault
let typed = 0;
function setOpen(open) {
  typed = 0;
  el.vault.classList.toggle("open", open);
  q("vault", ".pin").inert = open;
  q("vault", ".list").inert = !open;
  setTimeout(dots, open ? 500 : 0, "vault", 0);
}
function digit(k) {
  if (typed >= 6) return;
  press("vault", k);
  dots("vault", ++typed);
  if (typed === 6) setTimeout(setOpen, 320, true);
}
function filter(c) {
  qa("vault", ".pill").forEach((p) => p.setAttribute("aria-pressed", p.dataset.filter === c));
  const rows = qa("vault", ".row");
  rows.forEach((r) => { r.hidden = !(c === "all" || (c === "fav" ? r.dataset.fav : r.dataset.cat === c)); });
  q("vault", ".count").textContent = t.items(rows.filter((r) => !r.hidden).length);
}

// Autofill
let site = "real";
async function fill() {
  const me = ++run;
  const live = () => me === run;
  const user = q("fill", '[data-field="user"]');
  const pass = q("fill", '[data-field="pass"]');
  const offer = q("fill", ".offer");
  const real = site === "real";
  q("fill", ".web").classList.toggle("fake", !real);
  offer.classList.remove("on", "hit");
  for (const f of [user, pass]) { f.classList.remove("focus", "full"); f.lastElementChild.textContent = ""; }
  await sleep(500); if (!live()) return;
  user.classList.add("focus");
  await sleep(450); if (!live() || !real) return;
  offer.classList.add("on");
  await sleep(1300); if (!live()) return;
  offer.classList.add("hit");
  await sleep(220); if (!live()) return;
  offer.classList.remove("on", "hit");
  user.classList.remove("focus");
  user.classList.add("full"); pass.classList.add("full");
  user.lastElementChild.textContent = "sara.k";
  for (let i = 1; i <= 12; i++) { pass.lastElementChild.textContent = "•".repeat(i); await sleep(35); if (!live()) return; }
}

// Wrong PINs
async function guess() {
  const me = ++run;
  const live = () => me === run;
  const msg = q("lock", ".pin-msg");
  el.lock.classList.remove("locked");
  msg.textContent = "";
  dots("lock", 0);
  await sleep(500);
  for (let n = 0; n < 5; n++) {
    for (let i = 1; i <= 6; i++) { if (!live()) return; press("lock", rand(10)); dots("lock", i); await sleep(n ? 45 : 110); }
    if (!live()) return;
    dots("lock", 6, true);
    msg.textContent = t.wrong;
    await sleep(n ? 420 : 750);
    if (!live()) return;
    dots("lock", 0, n === 4);
  }
  el.lock.classList.add("locked");
  for (let s = 30; s > 0; s--) { msg.textContent = t.wait(`0:${String(s).padStart(2, "0")}`); await sleep(1000); if (!live()) return; }
  el.lock.classList.remove("locked");
  msg.textContent = "";
  dots("lock", 0);
}

// Generator
const gen = { phrase: false, length: 20, words: 7, upper: true, lower: true, digits: true, symbols: true };
const APP_WORD_BITS = Math.log2(514); // the app picks from 514 words
let genTimer;
function generate() {
  const sets = ["upper", "lower", "digits", "symbols"].filter((k) => gen[k]).map((k) => SETS[k]);
  const pool = sets.join("");
  let value, bits;
  if (gen.phrase) {
    const list = Array.from({ length: gen.words }, () => WORDS[rand(WORDS.length)]);
    const i = rand(list.length);
    list[i] = list[i][0].toUpperCase() + list[i].slice(1);
    value = list.join("-") + rand(10);
    bits = gen.words * APP_WORD_BITS + Math.log2(10);
  } else {
    const chars = sets.map((s) => s[rand(s.length)]);
    while (chars.length < gen.length) chars.push(pool[rand(pool.length)]);
    for (let i = chars.length - 1; i > 0; i--) { const j = rand(i + 1); [chars[i], chars[j]] = [chars[j], chars[i]]; }
    value = chars.join("");
    bits = gen.length * Math.log2(pool.length);
  }
  const years = (bits - 1) * Math.log10(2) - 10 - Math.log10(3.15e7);
  q("gen", ".crack").textContent = t.crack[years < Math.log10(1 / 365) ? 0 : years < 2 ? 1 : years < 6 ? 2 : 3];
  gen.value = value;
  const out = q("gen", "output");
  clearInterval(genTimer);
  if (REDUCED) { out.textContent = value; return; }
  let shown = 0;
  const step = Math.max(1, Math.round(value.length / 20));
  out.textContent = "•".repeat(value.length);
  genTimer = setInterval(() => {
    shown += step;
    out.textContent = value.slice(0, shown) + "•".repeat(Math.max(0, value.length - shown));
    if (shown >= value.length) clearInterval(genTimer);
  }, 28);
}
function syncRange() {
  const r = q("gen", "input");
  [r.min, r.max] = gen.phrase ? [4, 8] : [8, 64];
  r.value = gen.phrase ? gen.words : gen.length;
  q("gen", "[data-range-name]").textContent = gen.phrase ? t.words : t.length;
  q("gen", "[data-range-value]").textContent = r.value;
  r.style.setProperty("--p", `${((r.value - r.min) / (r.max - r.min)) * 100}%`);
  q("gen", ".sets").hidden = gen.phrase;
  qa("gen", "[data-mode]").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.mode === "phrase") === gen.phrase));
}

export function build(lang, screens) {
  t = TEXT[lang];
  run++;
  for (const node of screens) {
    const name = node.dataset.name;
    el[name] = node;
    node.innerHTML = HTML[name](t);
  }
  filter("all");
  if (opened || REDUCED) setOpen(true); else setOpen(false);
  syncRange();
  qa("gen", "[data-toggle]").forEach((b) => b.setAttribute("aria-checked", gen[b.dataset.toggle]));
  generate();
}

export async function play(name) {
  if (name === "fill") {
    if (!REDUCED) return fill();
    q("fill", ".web").classList.toggle("fake", site !== "real");
    q("fill", ".offer").classList.toggle("on", site === "real");
    return;
  }
  if (name === "lock" && !REDUCED) return guess();
  const me = ++run;
  if (name === "gen") generate();
  if (name === "vault" && !opened && !REDUCED) {
    await sleep(1500);
    if (me !== run) return;
    typed = 0;
    dots("vault", 0);
    for (const k of [4, 0, 7, 2, 9, 5]) {
      if (me !== run) return;
      digit(k);
      await sleep(170);
    }
    opened = true;
  }
}

export function setSite(s) { site = s; play("fill"); }

export function listen(root) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || !b.closest(".screen")) return;
    const d = b.dataset;
    if (d.key) {
      run++; opened = true; // the visitor took over
      if (d.key === "finger") setOpen(true);
      else if (d.key === "erase") { typed = Math.max(0, typed - 1); dots("vault", typed); }
      else digit(d.key);
    } else if ("lock" in d) { setOpen(false); q("vault", "[data-key='5']").focus({ preventScroll: true }); }
    else if (d.filter) filter(d.filter);
    else if ("copy" in d) toast("vault", t.copied);
    else if ("again" in d) generate();
    else if ("copygen" in d) navigator.clipboard?.writeText(gen.value).then(() => toast("gen", t.copiedGen), () => {});
    else if (d.mode) { gen.phrase = d.mode === "phrase"; syncRange(); generate(); }
    else if (d.toggle) {
      gen[d.toggle] = !gen[d.toggle];
      // At least one set stays on.
      if (!gen.upper && !gen.lower && !gen.digits && !gen.symbols) gen.lower = true;
      qa("gen", "[data-toggle]").forEach((x) => x.setAttribute("aria-checked", gen[x.dataset.toggle]));
      generate();
    }
  });
  root.addEventListener("input", (e) => {
    if (e.target.type !== "range") return;
    gen[gen.phrase ? "words" : "length"] = +e.target.value;
    syncRange();
    generate();
  });
}
