/* Recomendación II · motor de la página (sin dependencias salvo pdfmake).
   Diseño: lienzo gris claro, riel lateral con los pasos, paneles blancos, un solo acento amarillo.
   Registro de lectura: segundos activos por lectura (visible en pantalla + pestaña activa + actividad reciente). */
(function () {
  const C = window.REC_CONTENT, UI = C.UI, CFG = window.REC_CONFIG || {};
  const KEY = "rec2_" + UI.track + "_v1", AKEY = "rec2_auth_" + UI.track;
  const DEADLINE = new Date(2027, 0, 20);
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const strip = (h) => String(h || "").replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ");
  const words = (s) => { s = (s || "").trim(); return s ? s.split(/\s+/).length : 0; };
  const clip = (s, n) => { const w = (s || "").split(/(\s+)/); let c = 0, out = ""; for (const p of w) { if (/\S/.test(p)) { if (++c > n) break; } out += p; } return out; };
  const pad = (n) => String(n).padStart(2, "0");
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const ES = UI.lang === "es";

  let entered = false, S = blank(), AUTH = null, specs = {}, saveTimer = null, lastInput = 0, lastAct = Date.now(), statusMsg = "", pdfDone = false;
  function blank() { return { v: 1, track: UI.track, who: null, a: {}, locked: {}, ord: {}, secs: 0, wsecs: 0, read: {}, rw: {}, t0: null, step: 0, region: null, crit: null, period: null }; }
  function load() { try { const r = JSON.parse(ls.get(KEY) || "null"); if (r && r.v === 1) S = Object.assign(blank(), r); const a = JSON.parse(ls.get(AKEY) || "null"); if (a) AUTH = a; } catch (e) {} }
  function mirror() { S.region = S.a.region || null; S.crit = S.a.crit || null; S.period = S.a.period || null; }

  /* ---------------------------------------------------------------- persistence */
  function persist(now) {
    mirror(); ls.set(KEY, JSON.stringify(S));
    if (!AUTH || !CFG.api) { setStatus(UI.offlineBadge); return; }
    clearTimeout(saveTimer); setStatus(UI.saving);
    saveTimer = setTimeout(send, now ? 0 : 900);
  }
  async function send() {
    try {
      const r = await fetch(CFG.api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ a: "save", doc: AUTH.doc, token: AUTH.token, state: S }) });
      const j = await r.json(); setStatus(j.ok ? UI.saved : UI.offlineBadge);
    } catch (e) { setStatus(UI.offlineBadge); }
  }
  function setStatus(t) { statusMsg = t; const el = $("#status"); if (el) el.textContent = t; }

  /* ------------------------------------------------------------------- helpers */
  function flat(blocks, out) {
    out = out || [];
    for (const b of blocks) { if (b.t === "after") { if (S.locked[b.lock]) flat(b.blocks, out); } else out.push(b); }
    return out;
  }
  function visibleSteps() {
    const all = C.steps(S).filter((s) => s.blocks && s.blocks.length); const vis = [];
    for (let i = 0; i < all.length; i++) { if (i === 0 || S.locked[all[i - 1].final]) vis.push(all[i]); else break; }
    return { all, vis };
  }
  function seededOrder(id, items) {
    if (S.ord[id]) return S.ord[id];
    let h = 0; const seed = ((S.who && (S.who.doc || S.who.name)) || "x") + id; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) | 0;
    const ks = items.map((i) => i.k); const o = ks.slice();
    for (let i = o.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) & 0x7fffffff; const j = h % (i + 1); [o[i], o[j]] = [o[j], o[i]]; }
    if (o.join() === ks.join()) o.push(o.shift());
    S.ord[id] = o; S.ord[id + ".labels"] = Object.fromEntries(o.map((k, i) => [k, i + 1])); return o;
  }
  const lockedNeeds = () => { const set = new Set(); for (const b of Object.values(specs)) if (b.t === "lock" && S.locked[b.id]) (b.needs || []).forEach((n) => set.add(n)); return set; };
  function ready(id) {
    const b = specs[id]; if (!b) return false;
    if (b.t === "field") return words(S.a[id]) >= (b.min || 5);
    if (b.t === "choice" || b.t === "check") return !!S.a[id];
    if (b.t === "triage") return b.items.every((i) => S.a[id + "." + i.id]);
    if (b.t === "rank") return !!S.a[id + ".ok"];
    return true;
  }
  const lockReady = (b) => (b.needs || []).every(ready);
  const readWords = (b) => words(strip((b.paras || []).join(" ")));
  const hashId = (s) => { let h = 0; for (const ch of String(s)) h = (h * 33 + ch.charCodeAt(0)) | 0; return "s" + (h >>> 0).toString(36); };
  const wordsWritten = () => Object.entries(S.a).reduce((n, [k, v]) => n + (typeof v === "string" && !/^(region|crit|period|pos|scary)$/.test(k) && !k.includes(".") ? words(v) : 0), 0);
  const ICON = {
    lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
    pen: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
    flag: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4h11l-1.5 4L16 12H5"/></svg>',
  };

  /* -------------------------------------------------------------------- blocks */
  function R(b, ro) {
    switch (b.t) {
      case "h": return `<h3 class="bh">${b.html}</h3>`;
      case "p": return `<p class="lead">${b.html}</p>`;
      case "html": return b.html;
      case "note": return b.tone === "rule" ? `<div class="rulecard"><span>${ES ? "La regla" : "The rule"}</span><p>${b.html}</p></div>` : `<div class="note ${b.tone || "info"}">${b.html}</div>`;
      case "reading": {
        const w = readWords(b), min = Math.max(1, Math.round(w / (ES ? 190 : 170)));
        return `<article class="reading" data-read="${b.id}" data-w="${w}"><div class="rmeta"><span class="rkk">${ICON.book}${esc(b.kicker)}</span><span class="rt">${esc(UI.readMin(min))}</span></div><h3>${b.title}</h3><div class="rbody">${b.paras.map((p) => p.startsWith("## ") ? `<h4>${p.slice(3)}</h4>` : `<p>${p}</p>`).join("")}</div>${b.cite ? `<p class="cite">${esc(b.cite)}</p>` : ""}</article>`; }
      case "source": {
        const rid = b.html ? hashId(b.html.slice(0, 80)) : "";
        return `<figure class="src"${rid ? ` data-read="${rid}" data-w="${words(strip(b.html))}"` : ""}>${b.img ? `<div class="ph"><img src="${b.img}" alt="${esc(b.cap || "")}" loading="lazy"></div>` : ""}<div class="srcbody">${b.label ? `<span class="tag">${esc(b.label)}</span>` : ""}${b.cap && b.img ? `<p class="capn">${esc(b.cap)}</p>` : ""}${b.html ? `<blockquote>${b.html}</blockquote>` : ""}${b.cite ? `<small class="cite">${esc(b.cite)}</small>` : ""}</div></figure>`; }
      case "field": { const v = S.a[b.id] || "", n = words(v);
        return `<div class="fld" data-need="${b.id}"><label for="f-${b.id}">${b.label}</label><textarea id="f-${b.id}" data-f="${b.id}" rows="${b.rows || (b.max > 60 ? 4 : 3)}" ${ro ? "readonly" : ""}>${esc(v)}</textarea><div class="cnt" data-cnt="${b.id}">${UI.words(n, b.max)}${n < (b.min || 5) && !ro ? " · " + UI.minWords(b.min || 5) : ""}</div></div>`; }
      case "choice": {
        const opts = b.opts, cur = S.a[b.id];
        const radio = (o) => `<label class="opt${cur === o.v ? " on" : ""}"><input type="radio" name="c-${b.id}" data-c="${b.id}" value="${esc(o.v)}" ${cur === o.v ? "checked" : ""} ${ro ? "disabled" : ""}><i></i><span>${esc(o.l)}</span></label>`;
        if (b.group) { const gs = []; opts.forEach((o) => { let g = gs.find((x) => x.n === o.g); if (!g) gs.push(g = { n: o.g, o: [] }); g.o.push(o); });
          return `<fieldset class="ch" data-need="${b.id}"><legend>${b.label}</legend>${gs.map((g) => `<div class="grp"><b>${esc(g.n)}</b><div class="opts">${g.o.map(radio).join("")}</div></div>`).join("")}</fieldset>`; }
        return `<fieldset class="ch" data-need="${b.id}"><legend>${b.label}</legend><div class="opts">${opts.map(radio).join("")}</div></fieldset>`; }
      case "check": return `<label class="opt chk${S.a[b.id] ? " on" : ""}" data-need="${b.id}"><input type="checkbox" data-k="${b.id}" ${S.a[b.id] ? "checked" : ""} ${ro ? "disabled" : ""}><i>${ICON.check}</i><span>${b.label}</span></label>`;
      case "triage": {
        const fb = b.fb && S.locked[b.fb];
        return `<fieldset class="tri" data-need="${b.id}"><legend>${b.label}</legend>${b.items.map((it, n) => { const k = b.id + "." + it.id, cur = S.a[k];
          const ok = fb && cur && (cur === it.key || cur === it.alt);
          return `<div class="row${fb ? (ok ? " good" : " bad") : ""}${cur ? " set" : ""}"><span class="ix">${String.fromCharCode(97 + n)}</span><div class="stmt">${it.html}</div><div class="seg">${b.opts.map((o) => `<label class="pill${cur === o.v ? " on" : ""}"><input type="radio" name="t-${k}" data-t="${k}" value="${o.v}" ${cur === o.v ? "checked" : ""} ${ro ? "disabled" : ""}><span>${esc(o.l)}</span></label>`).join("")}</div>
          ${fb ? `<div class="fb"><b>${ok ? ICON.check : "✗"} ${esc(b.labels[it.key])}${it.alt ? " / " + esc(b.labels[it.alt]) : ""}.</b> ${it.why}</div>` : ""}</div>`; }).join("")}</fieldset>`; }
      case "rank": {
        const ord = seededOrder(b.id, b.items), lab = S.ord[b.id + ".labels"], cur = S.a[b.id] || ord, fb = b.fb && S.locked[b.fb];
        const by = Object.fromEntries(b.items.map((i) => [i.k, i])), A = ES ? "Respuesta" : "Answer";
        let h = `<div class="rank" data-need="${b.id}"><div class="rk-h">${ES ? "Ordena de <b>mejor</b> (arriba) a <b>más débil</b> (abajo)." : "Order from <b>best</b> (top) to <b>weakest</b> (bottom)."}</div>`;
        h += cur.map((k, i) => `<div class="rk"><span class="n">${i + 1}</span><div class="rkb"><span class="tag">${A} ${lab[k]}</span> ${by[k].html}</div>${ro ? "" : `<div class="mv"><button type="button" data-mv="${b.id}|${i}|-1" ${i === 0 ? "disabled" : ""} aria-label="${UI.moveUp}">↑</button><button type="button" data-mv="${b.id}|${i}|1" ${i === cur.length - 1 ? "disabled" : ""} aria-label="${UI.moveDown}">↓</button></div>`}</div>`).join("");
        if (!ro && !S.a[b.id + ".ok"]) h += `<button type="button" class="ghost" data-rkok="${b.id}">${UI.conf}</button>`;
        if (fb) h += `<div class="fbbox"><b>${ES ? "Orden de referencia" : "Reference order"}</b>` + b.key.map((k, i) => `<div class="fbrow"><span class="n">${i + 1}</span><div><span class="tag">${A} ${lab[k]}</span> ${b.whys[k]} <em class="${cur[i] === k ? "m" : "x"}">${cur[i] === k ? (ES ? "coincide con tu orden" : "matches your order") : (ES ? "tú la pusiste en la posición " + (cur.indexOf(k) + 1) : "you placed it " + (cur.indexOf(k) + 1))}</em></div></div>`).join("") + `</div>`;
        return h + "</div>"; }
      case "ladder": return `<div class="ladder"><b>${b.title}</b>${b.levels.map((l) => `<div class="lv"><i>${l.lv}</i><span>${l.html}</span></div>`).join("")}</div>`;
      case "recap": return `<div class="recap"><small>${ICON.lock} ${b.label || UI.yourFirst}</small>${b.ids.map((id) => `<p>${esc(S.a[id] || "")}</p>`).join("")}</div>`;
      case "lock": {
        if (S.locked[b.id]) return b.plain ? "" : `<div class="lockd">${ICON.check} ${UI.locked}</div>`;
        return `<div class="lockrow"><button type="button" class="btn" data-lock="${b.id}" ${lockReady(b) ? "" : "disabled"}>${b.plain ? "" : ICON.lock}${esc(b.label)}${b.plain ? ICON.arrow : ""}</button><span class="hint" data-lh="${b.id}">${lockReady(b) ? "" : UI.needMore}</span></div>`; }
    }
    return "";
  }

  /* -------------------------------------------------------------- page chrome */
  function navHTML(defs, vis) {
    const firstOpen = defs.findIndex((s) => !S.locked[s.final]);
    return defs.map((s, i) => { const done = !!S.locked[s.final], now = i === firstOpen, shown = vis.some((v) => v.id === s.id);
      return `<li><a class="it${done ? " done" : now ? " now" : ""}${shown ? "" : " off"}" ${shown ? `href="#${s.id}"` : 'aria-disabled="true"'}><i>${done ? ICON.check : i + 1}</i><span>${esc(s.name)}</span></a></li>`; }).join("");
  }
  function dayDiff(a, b) { return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5); }
  function timelineHTML() {
    const today = new Date(), t0 = S.t0 ? new Date(S.t0) : today;
    const start = new Date(Math.min(+today, +t0)); start.setDate(start.getDate() - 1);
    const end = new Date(DEADLINE); end.setDate(end.getDate() + 6);
    const n = dayDiff(start, end) + 1; if (n < 2 || n > 400) return "";
    const wd = ES ? ["D", "L", "M", "M", "J", "V", "S"] : ["S", "M", "T", "W", "T", "F", "S"];
    let cells = "";
    for (let i = 0; i < n; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const dd = dayDiff(today, d), isDue = dayDiff(DEADLINE, d) === 0, after = dayDiff(DEADLINE, d) > 0, we = d.getDay() === 0 || d.getDay() === 6;
      const mlab = d.getDate() === 1 || i === 0 ? `<em>${UI.tl.months[d.getMonth()]}</em>` : "";
      cells += `<li class="${dd < 0 ? "past" : ""}${dd === 0 ? " today" : ""}${isDue ? " due" : ""}${after ? " after" : ""}${we ? " we" : ""}">${mlab}<b>${d.getDate()}</b><small>${dd === 0 ? UI.tl.today : isDue ? UI.tl.due : wd[d.getDay()]}</small></li>`;
    }
    return `<div class="tl" aria-hidden="true"><ol style="--n:${n}">${cells}</ol></div>`;
  }
  function statsHTML(defs) {
    const done = defs.filter((s) => S.locked[s.final]).length;
    const locks = Object.keys(S.locked).filter((k) => /^L[1-9R]$/.test(k)).length;
    const nLocks = defs.reduce((n, s) => n + flatAll(s.blocks).filter((b) => b.t === "lock" && !b.plain).length, 0);
    return `<div class="stats"><div class="stat"><i>${ICON.flag}</i><small>${UI.stats.steps}</small><b>${done}<span>/${defs.length}</span></b></div><div class="stat"><i>${ICON.pen}</i><small>${UI.stats.words}</small><b>${wordsWritten()}</b></div><div class="stat"><i>${ICON.lock}</i><small>${UI.stats.locks}</small><b>${locks}<span>/${Math.max(nLocks, locks)}</span></b></div></div>`;
  }
  function flatAll(blocks, out) { out = out || []; for (const b of blocks) { if (b.t === "after") flatAll(b.blocks, out); else out.push(b); } return out; }
  function initials(n) { return String(n || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join(""); }

  function render() {
    const root = $("#app"); if (!root) return;
    const y = window.scrollY;
    if (!S.who) { root.innerHTML = signinHTML(); bindSignin(); intro(root); return; }
    const { vis } = visibleSteps(); S.step = vis.length;
    const defs = C.steps(S);
    specs = {}; vis.forEach((s) => flat(s.blocks).forEach((b) => { if (b.id) specs[b.id] = b; }));
    const ro = lockedNeeds(), done = !!S.locked.L6;
    const left = dayDiff(new Date(), DEADLINE);
    const credits = [...new Set(vis.flatMap((s) => flat(s.blocks)).filter((b) => b.source !== false && b.credit).map((b) => b.credit))];
    let h = `<div class="shell"><aside class="side"><a class="logo" href="#top">${ES ? "Rec" : "Rec"}<span>.</span></a><p class="logo-sub">${esc(UI.kicker)}</p><nav><ol class="nav">${navHTML(defs, vis)}</ol></nav>
      <div class="me"><b class="av">${esc(initials(S.who.name))}</b><div><strong>${esc(S.who.name)}</strong><small>${esc(S.who.section)} · <span id="status">${esc(statusMsg)}</span></small></div></div></aside>
      <main class="main" id="top"><header class="top"><div class="hd"><p class="eyebrow">${esc(UI.brand)}</p><h1>${esc(UI.title)}</h1><p class="sub">${esc(UI.subtitle)}</p><p class="hello">${esc(UI.hello(S.who.name))}${S.who.cap ? " " + esc(UI.capLine(S.who.cap)) : ""}</p></div>
        <aside class="due"><small>${esc(UI.due.label)}</small><b>${esc(UI.due.day)}</b><span class="left">${esc(UI.due.left(left))}</span><em>${esc(UI.due.after)}</em></aside></header>
        ${timelineHTML()}${statsHTML(defs)}`;
    vis.forEach((s) => { const i = defs.findIndex((d) => d.id === s.id); const body = flat(s.blocks).map((b) => R(b, b.id && ro.has(b.id))).join("");
      if (body) h += `<section class="step${S.locked[s.final] ? " closed" : ""}" id="${s.id}"><header class="sh"><span class="num">${pad(i + 1)}</span><div><p class="sk">${esc(s.name)}</p><h2>${esc(s.title || s.name)}</h2></div></header>${body}</section>`; });
    if (done) h += `<section class="step fin" id="fin"><header class="sh"><span class="num">${ICON.check}</span><div><h2>${esc(UI.finish.h)}</h2></div></header><p class="lead">${esc(UI.finish.p)}</p><div class="rulecard"><span>${ES ? "La regla" : "The rule"}</span><p>${esc(UI.rule)}</p></div><button type="button" class="btn big" id="pdfbtn">${esc(UI.pdf.btn)}${ICON.arrow}</button><p class="hint" id="pdfmsg"></p></section>`;
    h += `<footer class="foot"><p>${esc(UI.trackNote)}</p>${credits.length ? `<p class="cred">${esc(credits.join("  ·  "))}</p>` : ""}</footer></main></div>
      <div class="dock" id="dock"><span class="dtxt" id="dtxt"></span><button type="button" class="dgo" id="dgo">${esc(UI.next.go)}${ICON.arrow}</button></div>`;
    root.innerHTML = h; bind(root); window.scrollTo(0, y); updateDock(); intro(root);
  }
  function intro(root) { if (!entered) { entered = true; root.classList.add("enter"); setTimeout(() => root.classList.remove("enter"), 1400); } }

  function nextAction() {
    if (S.locked.L6) return { txt: pdfDone ? UI.next.done : UI.next.pdf, el: $("#pdfbtn") };
    const btn = $("[data-lock]"); if (!btn) return null;
    const b = specs[btn.dataset.lock]; if (!b) return null;
    if (lockReady(b)) return { txt: b.plain ? UI.next.pre + " " + b.label : UI.next.lock, el: btn };
    const miss = (b.needs || []).find((n) => !ready(n));
    return { txt: UI.next.fill, el: (miss && $(`[data-need="${miss}"]`)) || btn };
  }
  function updateDock() {
    const d = $("#dock"); if (!d) return; const a = nextAction();
    if (!a) { d.hidden = true; return; } d.hidden = false; $("#dtxt").textContent = a.txt;
    $("#dgo").onclick = () => { if (!a.el) return; a.el.scrollIntoView({ behavior: "smooth", block: "center" }); const f = a.el.querySelector && a.el.querySelector("textarea:not([readonly]), input:not([disabled])"); if (f && a.el.tagName !== "BUTTON") setTimeout(() => f.focus({ preventScroll: true }), 450); };
  }

  function bind(root) {
    root.querySelectorAll("textarea[data-f], input#nm").forEach((t) => {
      const block = (e) => { e.preventDefault(); S.pasteTries = (S.pasteTries || 0) + 1; toast(UI.noPaste); persist(); };
      ["paste", "drop"].forEach((ev) => t.addEventListener(ev, block));
      t.addEventListener("beforeinput", (e) => { if (e.inputType === "insertFromPaste" || e.inputType === "insertFromDrop" || e.inputType === "insertFromYank") block(e); });
      t.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "v") block(e); if (e.shiftKey && e.key === "Insert") block(e); });
      t.setAttribute("autocomplete", "off"); t.setAttribute("spellcheck", "false");
    });
    root.querySelectorAll("textarea[data-f]").forEach((t) => t.addEventListener("input", () => {
      const id = t.dataset.f, b = specs[id]; let v = t.value; const m = b.max; if (words(v) > m) { v = clip(v, m); t.value = v; }
      S.a[id] = v; lastInput = Date.now();
      const n = words(v), c = root.querySelector(`[data-cnt="${id}"]`); if (c) c.textContent = UI.words(n, m) + (n < (b.min || 5) ? " · " + UI.minWords(b.min || 5) : "");
      refreshLocks(root); persist();
    }));
    const rr = () => { lastInput = Date.now(); persist(); render(); };
    root.querySelectorAll("[data-c]").forEach((i) => i.addEventListener("change", () => { S.a[i.dataset.c] = i.value; rr(); }));
    root.querySelectorAll("[data-k]").forEach((i) => i.addEventListener("change", () => { S.a[i.dataset.k] = i.checked; rr(); }));
    root.querySelectorAll("[data-t]").forEach((i) => i.addEventListener("change", () => { S.a[i.dataset.t] = i.value; rr(); }));
    root.querySelectorAll("[data-mv]").forEach((b) => b.addEventListener("click", () => { const [id, i, d] = b.dataset.mv.split("|"); const o = (S.a[id] || S.ord[id]).slice(); const x = +i, y = x + +d; [o[x], o[y]] = [o[y], o[x]]; S.a[id] = o; S.a[id + ".ok"] = true; rr(); }));
    root.querySelectorAll("[data-rkok]").forEach((b) => b.addEventListener("click", () => { const id = b.dataset.rkok; S.a[id] = (S.a[id] || S.ord[id]).slice(); S.a[id + ".ok"] = true; rr(); }));
    root.querySelectorAll("[data-lock]").forEach((b) => b.addEventListener("click", () => { const id = b.dataset.lock; if (!lockReady(specs[id])) return; S.locked[id] = new Date().toISOString(); if (id === "L6") S.locked.FINAL = S.locked[id]; persist(true); render(); }));
    const pb = $("#pdfbtn"); if (pb) pb.addEventListener("click", makePDF);
  }
  function refreshLocks(root) { root.querySelectorAll("[data-lock]").forEach((b) => { const ok = lockReady(specs[b.dataset.lock]); b.disabled = !ok; const h = root.querySelector(`[data-lh="${b.dataset.lock}"]`); if (h) h.textContent = ok ? "" : UI.needMore; }); updateDock(); }

  /* -------------------------------------------------------------------- sign-in */
  function signinHTML() {
    const secs = UI.track === "10" ? ["10A", "10B", "10C"] : ["11A", "11B", "11C"], s = UI.signin;
    return `<div class="gate"><div class="gate-l"><a class="logo">Rec<span>.</span></a><p class="eyebrow">${esc(UI.brand)}</p><h1>${esc(UI.title)}</h1><p class="sub">${esc(UI.subtitle)}</p><div class="rulecard"><span>${ES ? "La regla" : "The rule"}</span><p>${esc(UI.rule)}</p></div></div>
    ${!CFG.api ? `<form id="sf" class="card"><h2>${esc(s.hOff || s.h)}</h2>
      <label>${esc(s.name)}<input id="nm" autocomplete="name"></label>
      <label>${esc(s.sec)}<select id="sec">${secs.map((x) => `<option>${x}</option>`).join("")}</select></label>
      <button class="btn" type="button" id="offgo">${esc(s.start || s.offline)}${ICON.arrow}</button><p class="hint err" id="err"></p>
      <p class="fine">${esc(s.local || "")}</p><p class="fine">${esc(UI.deadline)}</p>
    </form></div>` : `<form id="sf" class="card"><h2>${esc(s.h)}</h2>
      <label>${esc(s.sec)}<select id="sec">${secs.map((x) => `<option>${x}</option>`).join("")}</select></label>
      <label>${esc(s.doc)}<input id="doc" inputmode="numeric" autocomplete="off" placeholder="10XXXXXXXX"></label>
      <button class="btn" type="submit">${esc(s.go)}${ICON.arrow}</button><p class="hint err" id="err"></p>
      <div id="off" hidden><label>${esc(s.name)}<input id="nm" autocomplete="name"></label><button class="ghost" type="button" id="offgo">${esc(s.offline)}</button></div>
      <p class="fine">${esc(UI.deadline)}</p>
    </form></div>`}`;
  }
  function bindSignin() {
    const f = $("#sf"), err = $("#err"), s = UI.signin;
    const off = () => { const o = $("#off"); if (o) o.hidden = false; };
    const nm = $("#nm"); ["paste", "drop"].forEach((ev) => nm.addEventListener(ev, (e) => e.preventDefault()));
    $("#offgo").addEventListener("click", () => { const v = nm.value.trim(); if (words(v) < 2) { err.textContent = s.name; return; } S.who = { name: v, section: $("#sec").value, doc: null, cap: null }; S.t0 = S.t0 || new Date().toISOString(); AUTH = null; persist(); render(); });
    f.addEventListener("submit", async (e) => {
      e.preventDefault(); if (!CFG.api) { $("#offgo").click(); return; } err.textContent = "…";
      try {
        const r = await fetch(CFG.api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ a: "login", doc: $("#doc").value, section: $("#sec").value }) });
        const j = await r.json();
        if (!j.ok) { err.textContent = j.error === "not_ready" ? s.notready : s.bad; return; }
        AUTH = { doc: $("#doc").value.replace(/\D/g, ""), token: j.token }; ls.set(AKEY, JSON.stringify(AUTH));
        if (j.state && j.state.v === 1) S = Object.assign(blank(), j.state);
        S.who = { name: j.name, section: $("#sec").value, doc: AUTH.doc, cap: j.cap }; S.t0 = S.t0 || new Date().toISOString(); persist(true); render();
      } catch (x) { err.textContent = s.net; off(); }
    });
  }

  /* ------------------------------------------------------- active reading time */
  // Counts a second only when: the tab is visible and focused, the student did something in the last 45 s,
  // and a reading or source fills a good part of the screen. Typing time is counted apart (wsecs).
  ["scroll", "wheel", "pointermove", "pointerdown", "keydown", "touchstart"].forEach((ev) => window.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));
  function tick() {
    if (!S.who || document.visibilityState !== "visible" || !document.hasFocus() || Date.now() - lastAct > 45000) return;
    S.secs = (S.secs || 0) + 1;
    if (Date.now() - lastInput < 6000) { S.wsecs = (S.wsecs || 0) + 1; }
    else {
      const vh = window.innerHeight; let best = null, bestV = 0;
      document.querySelectorAll("[data-read]").forEach((el) => { const r = el.getBoundingClientRect(); const v = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)); if (v > bestV && (v >= Math.min(r.height, vh) * 0.6 || v > vh * 0.45)) { best = el; bestV = v; } });
      if (best) { const id = best.dataset.read; S.read[id] = (S.read[id] || 0) + 1; S.rw[id] = +best.dataset.w || 0; }
    }
    if (S.secs % 30 === 0) persist();
  }

  /* ------------------------------------------------------------------------ PDF */
  function makePDF() {
    const msg = $("#pdfmsg"), btn = $("#pdfbtn"); btn.disabled = true; btn.textContent = UI.pdf.busy;
    try {
      const P = UI.pdf, ACC = "#F2C230", DK = "#111110", SOFT = "#F3F2EE", GR = "#6B6B66", LN = "#E2E1DB";
      const date = new Date().toLocaleDateString(ES ? "es-CO" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
      const qa = (label, text) => ({ margin: [0, 0, 0, 8], stack: [{ text: strip(label), fontSize: 8.5, color: GR, margin: [0, 0, 0, 2] }, { table: { widths: [3, "*"], body: [[{ text: "", fillColor: ACC, border: [false, false, false, false] }, { text: text || "—", fontSize: 10.5, margin: [6, 2, 4, 2], border: [false, false, false, false] }]] }, layout: "noBorders" }] });
      const out = [];
      out.push({ text: UI.brand.toUpperCase(), fontSize: 8, color: GR, bold: true, characterSpacing: 1 });
      out.push({ text: UI.title, font: "Bricolage", fontSize: 26, color: DK, margin: [0, 2, 0, 8] });
      out.push({ table: { widths: ["*", 70, 140], body: [[{ text: [{ text: P.name + "\n", fontSize: 8, color: GR }, { text: S.who.name, bold: true }] }, { text: [{ text: P.section + "\n", fontSize: 8, color: GR }, { text: S.who.section, bold: true }] }, { text: [{ text: P.date + "\n", fontSize: 8, color: GR }, { text: date, bold: true }] }]] }, layout: { hLineColor: () => LN, hLineWidth: () => 0.6, vLineWidth: () => 0 }, margin: [0, 0, 0, 4] });
      const rs = Object.values(S.read || {}).reduce((a, b) => a + b, 0);
      out.push({ text: P.time(Math.round((S.secs || 0) / 60), Math.round(rs / 60)), fontSize: 8, color: GR, margin: [0, 0, 0, 8] });
      out.push({ table: { widths: ["*"], body: [[{ text: UI.rule, bold: true, fontSize: 10, color: "#FFFFFF", fillColor: DK, margin: [8, 6, 8, 6], border: [false, false, false, false] }]] }, layout: "noBorders", margin: [0, 0, 0, 10] });
      const { vis } = visibleSteps(), defs = C.steps(S);
      for (const s of vis) {
        const i = defs.findIndex((d) => d.id === s.id);
        out.push({ text: pad(i + 1) + "  " + s.name + (s.title ? " · " + s.title : ""), font: "Bricolage", fontSize: 14, color: DK, margin: [0, 12, 0, 6] });
        for (const b of flat(s.blocks)) {
          if (b.t === "h") out.push({ text: strip(b.html), bold: true, fontSize: 11, margin: [0, 4, 0, 4] });
          else if (b.t === "source") { if (b.html || b.cap) out.push({ margin: [0, 0, 0, 8], table: { widths: ["*"], body: [[{ stack: [{ text: (b.label ? b.label + ": " : "") + strip(b.cap || ""), fontSize: 8, color: GR }, { text: strip(b.html), font: "Newsreader", fontSize: 10, color: "#333", italics: true }, { text: strip(b.cite), fontSize: 7.5, color: GR }].filter((x) => x.text && x.text.trim() !== ": "), fillColor: SOFT, margin: [6, 4, 6, 4], border: [false, false, false, false] }]] }, layout: "noBorders" }); }
          else if (b.t === "reading") out.push({ text: [{ text: b.kicker + ": ", bold: true }, { text: strip(b.title) }, { text: S.read[b.id] ? "  (" + Math.round(S.read[b.id] / 60) + " min)" : "", color: GR }], fontSize: 8.5, color: DK, margin: [0, 0, 0, 6] });
          else if (b.t === "note" && b.tone === "info" && !/Compare your marks|Todavía/.test(b.html)) out.push({ text: strip(b.html), fontSize: 9, color: "#444", margin: [0, 0, 0, 6] });
          else if (b.t === "field") out.push(qa(b.label, S.a[b.id]));
          else if (b.t === "choice") { const o = b.opts.find((x) => x.v === S.a[b.id]); out.push(qa(b.label, o ? o.l : "—")); }
          else if (b.t === "triage") { out.push({ text: strip(b.label), fontSize: 8.5, color: GR, margin: [0, 0, 0, 2] }); out.push({ table: { widths: ["*", 92], body: b.items.map((it) => { const v = b.opts.find((o) => o.v === S.a[b.id + "." + it.id]); return [{ text: strip(it.html), fontSize: 9.5 }, { text: v ? v.l : "—", bold: true, fontSize: 9.5 }]; }) }, layout: { hLineColor: () => LN, vLineWidth: () => 0, hLineWidth: () => 0.5 }, margin: [0, 0, 0, 8] }); }
          else if (b.t === "rank") { const ord = S.a[b.id] || [], lab = S.ord[b.id + ".labels"] || {}, by = Object.fromEntries(b.items.map((i) => [i.k, i])); out.push({ text: ES ? "Mi orden (mejor a más débil)" : "My order (best to weakest)", fontSize: 8.5, color: GR, margin: [0, 0, 0, 2] }); out.push({ ol: ord.map((k) => ({ text: (ES ? "Respuesta " : "Answer ") + lab[k] + ": " + strip(by[k].html), fontSize: 9 })), margin: [0, 0, 0, 8] }); }
          else if (b.t === "ladder") out.push({ text: strip(b.title) + ": " + b.levels.map((l) => l.lv + " — " + strip(l.html)).join("  ·  "), fontSize: 8, color: GR, margin: [0, 0, 0, 6] });
          else if (b.t === "check" && S.a[b.id]) out.push({ text: "[x] " + strip(b.label), fontSize: 9, margin: [0, 4, 0, 0] });
        }
      }
      const safe = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "");
      const dd = { pageSize: "LETTER", pageMargins: [46, 42, 46, 52], content: out, defaultStyle: { font: "Figtree", fontSize: 10.5, color: DK, lineHeight: 1.2 },
        footer: (cur, total) => ({ margin: [46, 0, 46, 0], columns: [{ text: P.footer, fontSize: 7.5, color: GR, width: "*" }, { text: cur + " / " + total, fontSize: 8, alignment: "right", width: 40 }] }) };
      pdfMake.createPdf(dd).download(`${P.file}_${safe(S.who.section)}_${safe(S.who.name)}.pdf`, () => { btn.disabled = false; btn.innerHTML = esc(P.btn) + ICON.arrow; msg.textContent = P.done; pdfDone = true; updateDock(); });
    } catch (e) { console.error(e); btn.disabled = false; btn.textContent = UI.pdf.btn; msg.textContent = "Error: " + e.message; }
  }

  /* ------------------------------------------------------------- no copy / paste */
  let toastT = null;
  function toast(msg) { let el = $("#toast"); if (!el) { el = document.createElement("div"); el.id = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); } el.textContent = msg; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 2600); }
  ["copy", "cut"].forEach((ev) => document.addEventListener(ev, (e) => { const t = e.target; if (t && t.matches && t.matches("textarea, input")) return; e.preventDefault(); toast(UI.noPaste); }));
  document.addEventListener("dragstart", (e) => e.preventDefault());
  document.addEventListener("contextmenu", (e) => { if (e.target.closest && e.target.closest(".reading, .src, .recap, .stmt, .rkb, .ladder")) e.preventDefault(); });

  /* ----------------------------------------------------------------------- boot */
  load();
  setInterval(tick, 1000);
  window.addEventListener("beforeunload", () => { ls.set(KEY, JSON.stringify(S)); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && S.who) persist(true); });
  window.REC_DEBUG = { get S() { return S; }, render, tick };
  document.addEventListener("DOMContentLoaded", () => { document.title = UI.pageTitle; render(); });
})();
