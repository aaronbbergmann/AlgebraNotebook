/* Algebra Notebook: Google sign-in and progress sync.
   - Every page except the Playgrounds (playsolve, playgraph, playdata) needs a sign-in with a school Google account.
   - Progress (the algebraProgress* keys in localStorage) is saved to the teacher's Google Sheet through an Apps Script web app,
     so it follows the student to any device; the teacher page (teacher/) shows everyone's progress.
   - Until CLIENT_ID and API_URL are filled in, this file does nothing and the site works as before. */
(function () {
  "use strict";
  var CONFIG = {
    CLIENT_ID: "160859714217-010cnbk9qdbjo75h6k7uskud60s8cu30.apps.googleusercontent.com",
    API_URL: "https://script.google.com/macros/s/AKfycbzgC-1EJrwb2kkMpFLxtHoa-N20jEqbLlLoFST9k-OpmcUFRbIvteSe6CuEdrLWI1q-tw/exec",
    DOMAIN: "sch.org",        // only accounts from this Google domain can sign in
    PLAYGROUNDS: ["playsolve", "playsolver", "playgraph", "playdata", "1-1play"]
  };
  var PREFIX = "algebraProgress", AUTH = "an:auth", OWNER = "an:owner", PULLED = "an:pulled";
  if (!CONFIG.CLIENT_ID || !CONFIG.API_URL) { window.AN = { enabled: false }; return; }

  // where the site's root is, from this script's own address
  var me = document.currentScript && document.currentScript.src || "";
  var BASE = me ? me.replace(/auth\.js(\?.*)?$/, "") : "./";
  var seg = decodeURIComponent(location.pathname).replace(/\/index\.html$/i, "").replace(/\/+$/, "").split("/").pop().toLowerCase();
  var isPlay = CONFIG.PLAYGROUNDS.indexOf(seg) >= 0;

  var ls = window.localStorage, ss = window.sessionStorage;
  function get(k) { try { return ls.getItem(k); } catch (e) { return null; } }
  function auth() { try { return JSON.parse(get(AUTH) || "null"); } catch (e) { return null; } }
  var rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
  function put(k, v) { try { rawSet.call(ls, k, v); } catch (e) { } }
  function del(k) { try { rawRemove.call(ls, k); } catch (e) { } }
  function progKeys() { var out = []; try { for (var i = 0; i < ls.length; i++) { var k = ls.key(i); if (k && k.indexOf(PREFIX) === 0) out.push(k); } } catch (e) { } return out; }
  function snapshot() { var o = {}; progKeys().forEach(function (k) { o[k] = get(k); }); return o; }
  function clearProgress() { progKeys().forEach(del); }

  // ---- server calls (text/plain keeps them simple cross-origin requests) ----
  function api(action, body, opts) {
    var a = auth(), payload = Object.assign({ action: action, session: a && a.session }, body || {});
    return fetch(CONFIG.API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload), keepalive: !!(opts && opts.keepalive), redirect: "follow" })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.error === "auth") { del(AUTH); if (!isPlay) location.reload(); }
        if (j && j.error) throw new Error(j.message || j.error);
        return j;
      });
  }

  // ---- merging: nothing earned on either side is lost ----
  function deep(a, b) {
    if (a === undefined) return b; if (b === undefined) return a;
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (typeof a === "boolean" || typeof b === "boolean") return !!(a || b);
    if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
      var o = {}; Object.keys(a).concat(Object.keys(b)).forEach(function (k) { o[k] = deep(a[k], b[k]); }); return o;
    }
    return a;
  }
  function merge(server, local) {
    var out = {}; Object.keys(server || {}).concat(Object.keys(local || {})).forEach(function (k) {
      var s = server && server[k], l = local && local[k];
      if (s == null) { out[k] = l; return; } if (l == null) { out[k] = s; return; }
      try { out[k] = JSON.stringify(deep(JSON.parse(s), JSON.parse(l))); } catch (e) { out[k] = s; }
    });
    return out;
  }
  function same(a, b) { var ka = Object.keys(a), kb = Object.keys(b); if (ka.length !== kb.length) return false; return ka.every(function (k) { return a[k] === b[k]; }); }

  // ---- saving: any change to a progress key is sent a moment later ----
  var dirty = false, timer = null, busy = false;
  function summary() { try { return window.AN_summary ? window.AN_summary() : null; } catch (e) { return null; } }
  function push(keepalive) {
    if (!auth() || !dirty) return Promise.resolve();
    if (busy && !keepalive) { clearTimeout(timer); timer = setTimeout(push, 1500); return Promise.resolve(); }
    dirty = false; busy = true;
    return api("save", { data: snapshot(), summary: summary() }, { keepalive: keepalive })
      .catch(function () { dirty = true; clearTimeout(timer); timer = setTimeout(push, 15000); })
      .then(function () { busy = false; });
  }
  Storage.prototype.setItem = function (k, v) {
    var r = rawSet.apply(this, arguments);
    if (this === ls && String(k).indexOf(PREFIX) === 0 && auth()) { dirty = true; clearTimeout(timer); timer = setTimeout(push, 2000); }
    return r;
  };
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") push(true); });
  window.addEventListener("pagehide", function () { push(true); });

  // ---- loading: once per browser session, the account's saved work is merged in ----
  function pull() {
    return api("load").then(function (j) {
      var local = snapshot(), m = merge(j.data || {}, local);
      try { ss.setItem(PULLED, "1"); } catch (e) { }
      if (!same(m, local)) { Object.keys(m).forEach(function (k) { put(k, m[k]); }); }
      if (!same(m, j.data || {})) { dirty = true; return push().then(function () { return !same(m, local); }); }
      return !same(m, local);
    });
  }

  // ---- signing in ----
  function onCredential(resp) {
    setMsg("Signing in…");
    api("signin", { credential: resp.credential }).then(function (j) {
      var owner = get(OWNER);
      if (owner && owner !== j.email) clearProgress();       // a different student used this browser: start from this account's own work
      put(OWNER, j.email);
      put(AUTH, JSON.stringify({ session: j.session, email: j.email, name: j.name, teacher: !!j.teacher }));
      return pull();
    }).then(function () { location.reload(); })
      .catch(function (e) { setMsg(e.message || "Sign-in failed. Try again.", true); });
  }
  function signOut() {
    dirty = true;
    var done = function () { var a = auth(); if (a) api("signout").catch(function () { }); del(AUTH); clearProgress(); put(OWNER, ""); try { ss.removeItem(PULLED); } catch (e) { } try { google.accounts.id.disableAutoSelect(); } catch (e) { } location.reload(); };
    push().then(done, done);
  }

  function loadGis(cb) {
    if (window.google && google.accounts && google.accounts.id) return cb();
    var s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.onload = cb;
    s.onerror = function () { setMsg("Could not reach Google. Check the internet connection and reload.", true); };
    document.head.appendChild(s);
  }

  // ---- the sign-in screen ----
  var css = "html.an-lock body>*:not(#anGate){visibility:hidden!important}" +
    "#anGate{position:fixed;inset:0;z-index:2147483646;background:#fff;display:flex;align-items:center;justify-content:center;padding:16px;font:16px -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#111}" +
    "#anGate .anC{max-width:420px;width:100%;text-align:center}#anGate h1{display:block;font:600 2rem LM,Georgia,serif;margin:0 0 .3em}" +
    "#anGate .anP{margin:.4em 0 1.2em;color:#333;line-height:1.4}#anGate .anB{display:flex;justify-content:center;min-height:44px}" +
    "#anGate .anM{min-height:1.4em;margin-top:.9em;color:#333}#anGate .anM.anE{color:#c0262d}" +
    "#anGate .anPg{display:block!important;margin-top:2.2em;padding-top:1.2em;border-top:1px solid #e3e3ea;font-size:.92em;color:#444}#anGate .anPg a{color:#111;margin:0 .45em;white-space:nowrap}" +
    "#anChip{position:fixed;right:8px;top:6px;z-index:2147483000;font:12px -apple-system,BlinkMacSystemFont,sans-serif;color:#555;background:rgba(255,255,255,.85);border:1px solid #e3e3ea;border-radius:10px;padding:2px 8px}" +
    "#anChip.anIn{position:static;display:block;text-align:right;background:none;border:0;border-radius:0;padding:6px 12px 0}" +
    "#anChip a{color:#111;cursor:pointer;margin-left:.9em;text-decoration:underline}#anChip #anOut,#anChip #anGo,#anChip #anHome{font-weight:600}@media print{#anChip{display:none}}" +
    "#anOutDlg{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:16px;font:15px -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#111}" +
    "#anOutDlg .anD{background:#fff;border-radius:12px;padding:18px 20px;width:min(340px,100%);max-height:90vh;overflow:auto;box-shadow:0 10px 40px rgba(0,0,0,.25)}#anOutDlg .anD.anDW{width:min(720px,100%)}#anOutDlg .anSet{margin-top:12px;padding-top:4px;border-top:1px solid #e3e3ea}#anOutDlg .anSet>a{display:block;padding:8px 0;color:#2d70b3}#anOutDlg .anDT{font-weight:700;font-size:1.05rem}#anOutDlg .anDE{color:#555;font-size:.9em}" +
    "#anOutDlg .anGoL{display:flex;flex-direction:column;margin:10px 0 14px}#anOutDlg .anGoL a{color:#2d70b3;text-decoration:none;padding:7px 4px;border-radius:6px;font-weight:600}#anOutDlg .anGoL a.on{color:#8E2465}#anOutDlg .anGoL a:hover,#anOutDlg .anGoL a:focus{background:#f1f3f7}#anOutDlg .anGoH{font-size:.8em;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;margin:10px 4px 2px;font-weight:700}#anOutDlg .anGoL .anGoH~a,#anOutDlg .anGoL .anGoH~span.here{padding-left:16px}#anOutDlg .anGoL span.here{padding:7px 4px;font-weight:600;color:#111}#anOutDlg p{margin:12px 0 16px}#anOutDlg .anDB{display:flex;justify-content:flex-end;gap:8px}#anOutDlg button{font:inherit;padding:6px 14px;border:1px solid #ccc;background:#fff;border-radius:8px;cursor:pointer}#anOutDlg #anOutNo{background:#8e1f4f;border-color:#8e1f4f;color:#fff}#anOutDlg #anOutGo{background:transparent;border-color:transparent;color:#c0262d}#anOutDlg #anOutGo:hover{text-decoration:underline}";
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function setMsg(t, err) { var m = document.getElementById("anMsg"); if (m) { m.textContent = t || ""; m.className = "anM" + (err ? " anE" : ""); } }
  function whenBody(cb) { if (document.body) cb(); else document.addEventListener("DOMContentLoaded", cb); }

  function showGate(text) {
    document.documentElement.classList.add("an-lock");
    whenBody(function () {
      var g = document.getElementById("anGate");
      if (!g) {
        g = document.createElement("div"); g.id = "anGate";
        g.innerHTML = "<div class=\"anC\"><h1>Algebra Notebook</h1><p class=\"anP\">Sign in with your school Google account to open the activities and save your progress.</p>" +
          "<div class=\"anB\" id=\"anBtn\"></div><div class=\"anM\" id=\"anMsg\"></div>" +
          "<div class=\"anPg\">The Playgrounds are open to everyone, no sign-in needed:<br><a href=\"" + BASE + "playsolve/\">Play Solve</a><a href=\"" + BASE + "playgraph/\">Play Graph</a><a href=\"" + BASE + "playdata/\">Play Data</a></div></div>";
        document.body.appendChild(g);
      }
      if (text) { document.getElementById("anBtn").innerHTML = ""; setMsg(text); return; }
      loadGis(function () {
        google.accounts.id.initialize({ client_id: CONFIG.CLIENT_ID, callback: onCredential, hd: CONFIG.DOMAIN, auto_select: true, cancel_on_tap_outside: false, use_fedcm_for_prompt: true });
        google.accounts.id.renderButton(document.getElementById("anBtn"), { theme: "outline", size: "large", text: "signin_with", shape: "pill" });
        google.accounts.id.prompt();
      });
    });
  }
  function unlock() { document.documentElement.classList.remove("an-lock"); var g = document.getElementById("anGate"); if (g) g.remove(); }

  function chip(a) {
    whenBody(function () {
      var c = document.createElement("div"); c.id = "anChip";
      // a teacher: "Go to..." (a window of links: Home, Assignment Builder, Class Progress, the Playgrounds), then the name at the far right: it asks to sign out (2026-12-07)
      // (and, first, the class chosen: every teacher page shows only that class's students and assignments, 2026-12-07)
      // (a student: Home, their assignments, 2026-12-09)
      c.innerHTML = (a.teacher ? "<a id=\"anCls\" href=\"#\" aria-haspopup=\"dialog\" title=\"Choose a section\"></a><a id=\"anGo\" href=\"#\" aria-haspopup=\"dialog\">Go to...</a>" : "<a id=\"anHome\" href=\"" + BASE + "\" title=\"Your assignments\">Home</a>") + "<a id=\"anOut\" href=\"#\" aria-haspopup=\"dialog\" title=\"" + (a.teacher ? "Settings" : "Sign out") + "\"></a>";
      if (a.teacher) { c.querySelector("#anGo").onclick = function (e) { e.preventDefault(); goTo(); }; c.querySelector("#anCls").onclick = function (e) { e.preventDefault(); pickCls(); }; }
      var me = c.querySelector("#anOut"); me.textContent = a.name || a.email;
      me.onclick = function (e) { e.preventDefault(); askOut(a); };
      place(c); if (a.teacher) { clsLabel(); clsFetch(false); }
    });
  }
  // ---- the teacher's chosen class (kept in this browser, the same on every page): AN.cls() is its id ("" = all classes); pages redraw on "an:class" ----
  function clsKey(k) { return "an." + k + ":" + String((AUTHU && AUTHU.email) || "").toLowerCase(); }
  function clsList() { try { return JSON.parse(get(clsKey("clsList")) || "[]") || []; } catch (e) { return []; } }
  function clsSorted() { return clsList().slice().sort(function (x, y) { return clsName(x).localeCompare(clsName(y), undefined, { numeric: true }); }); }
  function clsGet() { var v = get(clsKey("cls")) || "", L = clsList(); if (!L.length) return v; return L.some(function (c) { return c.id === v; }) ? v : clsSorted()[0].id; }   // (no class chosen yet, or one no longer among the sections: the alphabetically first)
  function clsName(c) { return c ? (c.abbr || c.name || c.id) : ""; }
  function clsLabel() { var e = document.getElementById("anCls"); if (!e) return; var id = clsGet(), c = clsList().filter(function (x) { return x.id === id; })[0]; e.textContent = (id && c ? clsName(c) : "Class") + " ▾"; }
  function clsSet(id) { put(clsKey("cls"), id || ""); clsLabel(); try { window.dispatchEvent(new CustomEvent("an:class", { detail: id || "" })); } catch (e) { } }
  function clsSave(L) { var was = clsGet(); put(clsKey("clsList"), JSON.stringify((L || []).map(function (c) { return { id: String(c.id), name: c.name || "", abbr: c.abbr || "" }; }))); clsLabel(); var now = clsGet(); if (now !== was) try { window.dispatchEvent(new CustomEvent("an:class", { detail: now })); } catch (e) { } }   // (the class shown changed, e.g. the first visit: the pages redraw)
  var clsAsked = false;
  function clsFetch(force) {   // the class list: from the last visit at once, from the server once per page
    if (clsAsked && !force) return Promise.resolve(clsList()); clsAsked = true;
    return api("classes").then(function (j) { if (j && j.classes) clsSave(j.classes); return clsList(); }).catch(function () { return clsList(); });
  }
  function pickCls() {
    if (document.getElementById("anOutDlg")) return;
    var d = document.createElement("div"); d.id = "anOutDlg";
    var body = function () { var cur = clsGet(), L = clsList(); return clsSorted().map(function (c) { return "<a href=\"#\" data-cls=\"" + String(c.id).replace(/"/g, "&quot;") + "\"" + (c.id === cur ? " class=\"on\" aria-current=\"true\"" : "") + ">" + (c.id === cur ? "✓ " : "") + clsName(c).replace(/[&<>]/g, function (x) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[x]; }) + "</a>"; }).join("") + (L.length ? "" : "<div class=\"anGoH\" style=\"text-transform:none\">Loading your classes…</div>"); };
    d.innerHTML = "<div class=\"anD\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"anClsT\"><div id=\"anClsT\" class=\"anDT\">Choose a Section</div><nav class=\"anGoL\">" + body() + "</nav><div class=\"anDB\"><button type=\"button\" id=\"anOutNo\">Close</button></div></div>";
    var close = function () { d.remove(); document.removeEventListener("keydown", esc); }, esc = function (e) { if (e.key === "Escape") close(); };
    d.addEventListener("click", function (e) { var t = e.target.closest("[data-cls]"); if (t) { e.preventDefault(); clsSet(t.getAttribute("data-cls")); close(); return; } if (e.target === d || e.target.id === "anOutNo") close(); });
    document.addEventListener("keydown", esc); document.body.appendChild(d);
    if (!clsList().length) clsFetch(true).then(function () { var n = d.querySelector(".anGoL"); if (n) n.innerHTML = clsList().length ? body() : "<div class=\"anGoH\" style=\"text-transform:none\">No sections yet: choose them in Setup (click your name).</div>"; });
  }
  var AUTHU = null;
  var GOTO = [["", "Home"], ["teacher/build/", "Assignment Builder"], ["teacher/", "Class Progress"], ["Playgrounds"], ["playsolve/", "Equation Solver"], ["playgraph/", "Equation Table Graph Description"], ["playdata/", "Data"], ["q/", "Question Bank"]];
  function here(href) { try { var p = function (u) { return new URL(u, location.href).pathname.replace(/index\.html$/, "").replace(/\/?$/, "/"); }; return p(href) === p(location.href); } catch (e) { return false; } }
  function goTo() {   // the teacher's navigation window
    if (document.getElementById("anOutDlg")) return;
    var d = document.createElement("div"); d.id = "anOutDlg";
    d.innerHTML = "<div class=\"anD\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"anGoT\"><div id=\"anGoT\" class=\"anDT\">Go to...</div><nav class=\"anGoL\">" +
      GOTO.map(function (g) { return g.length < 2 ? "<div class=\"anGoH\">" + g[0] + "</div>" : here(BASE + g[0]) ? "<span class=\"here\" aria-current=\"page\">" + g[1] + "</span>" : "<a href=\"" + BASE + g[0] + "\">" + g[1] + "</a>"; }).join("") +
      "</nav></div>";   // (the page you are on is plain text; no Close button: a click outside the window or Escape closes it, 2026-12-11)
    var close = function () { d.remove(); document.removeEventListener("keydown", esc); }, esc = function (e) { if (e.key === "Escape") close(); };
    d.addEventListener("click", function (e) { if (e.target === d || e.target.id === "anOutNo") close(); });
    document.addEventListener("keydown", esc); document.body.appendChild(d);
    var f = d.querySelector(".anGoL a"); if (f) f.focus();
  }
  function askOut(a) {   // the name was clicked: sign out?
    if (document.getElementById("anOutDlg")) return;
    var d = document.createElement("div"); d.id = "anOutDlg";
    // a teacher's Setup (class meeting times, Classroom topics, co-teachers) sits above Sign out: drawn here by the Assignment Builder, a link to it elsewhere
    var set = a.teacher ? "<div class=\"anSet\"></div>" : "";   // (the same Setup on every page: setup.js)
    d.innerHTML = "<div class=\"anD" + (a.teacher ? " anDW" : "") + "\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"" + (a.teacher ? "anSetT" : "anOutT") + "\">" + (a.teacher ? "<h2 id=\"anSetT\" style=\"margin:0 0 10px;font-size:1.3rem\">Settings</h2>" : "") + "<div id=\"anOutT\" class=\"anDT\"></div><div class=\"anDE\"></div>" + set + (a.teacher ? "<div style=\"height:14px\"></div>" : "<p>Do you want to sign out?</p>") + "<div class=\"anDB\"><button type=\"button\" id=\"anOutNo\">" + (a.teacher ? "Close" : "Cancel") + "</button><button type=\"button\" id=\"anOutGo\" class=\"anDP\">Sign out</button></div></div>";
    d.querySelector(".anDT").textContent = a.name || a.email; d.querySelector(".anDE").textContent = a.name ? a.email : "";
    var close = function () { d.remove(); document.removeEventListener("keydown", esc); if (window.AN_setupSharedClose) try { AN_setupSharedClose(); } catch (er) { } }, esc = function (e) { if (e.key === "Escape") close(); };
    d.addEventListener("click", function (e) { if (e.target === d || e.target.id === "anOutNo") close(); });
    d.querySelector("#anOutGo").onclick = function () { this.disabled = true; this.textContent = "Signing out…"; signOut(); };
    document.addEventListener("keydown", esc); document.body.appendChild(d);
    if (a.teacher) { var se = d.querySelector(".anSet"); sharedSetup(se); }
    if (!a.teacher) d.querySelector("#anOutGo").focus();
  }
  function sharedSetup(el) {   // setup.js, loaded once, draws the Setup in the name's window
    if (window.AN_setupShared) { AN_setupShared(el); return; }
    el.innerHTML = "<div style=\"padding:8px 0;color:#5b6472;font-size:.9em\">Loading your setup…</div>";
    var s = document.createElement("script"); s.src = BASE + "setup.js?v=" + Date.now().toString(36).slice(0, -3); s.onload = function () { if (document.body.contains(el) && window.AN_setupShared) AN_setupShared(el); };
    s.onerror = function () { el.innerHTML = "<a href=\"" + BASE + "teacher/build/#setup\">Setup: class meeting times, Google Classroom topics, co-teachers</a>"; }; document.head.appendChild(s);
  }
  // the teacher's page links and the name sit at the top right: above the activity links in the side panel, or where a page asks for them ([data-an-chip])
  function place(c) {
    var go = function () { var t = document.querySelector("[data-an-chip]") || document.querySelector("aside.chat"); if (t) { c.className = "anIn"; t.insertBefore(c, t.firstChild); } else document.body.appendChild(c); };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();   // (the page may still be arriving)
  }
  function signInLink() {
    whenBody(function () {
      var c = document.createElement("div"); c.id = "anChip";
      c.innerHTML = "<span>Students: </span><a href=\"" + BASE + "\">Sign in to save progress</a>";
      place(c);
    });
  }

  // ---- due dates: the home page (no activity in the address) opens the activity due next; the dates are kept in "an:due" and the page is told when they arrive ----
  var DUE = "an:due";
  function fetchDue() {
    api("due").then(function (j) {
      var v = JSON.stringify(j.due || {}), was = get(DUE); put(DUE, v); if (j.hidden) put("an.hidden", JSON.stringify(j.hidden));   // (assignments the teacher hid from students)
      if (j.asg) { var aw = get("an.asgMine"); j.asg.forEach(function (r) { put("an.asg." + r.id, JSON.stringify(r)); }); put("an.asgMine", JSON.stringify(j.asg.map(function (r) { return r.id; }))); if (get("an.asgMine") !== aw) v = "";   /* (the student's assignments, opened or not: listed on the home page, 2026-12-09) */ }
      if (v !== was || !v) { v = JSON.stringify(j.due || {}); try { window.dispatchEvent(new CustomEvent("an:due", { detail: j.due || {} })); } catch (e) { } }
    }).catch(function () { });   // (an older server without "due": the welcome page stays as it was)
  }

  // ---- start ----
  var a = auth(); AUTHU = a;
  window.AN = { enabled: true, user: a, account: function () { askOut(a); }, api: api, signOut: signOut, base: BASE, cls: function () { return a && a.teacher ? clsGet() : ""; }, setCls: function (id) { if (a && a.teacher) clsSet(id); }, classList: clsList, classesSaved: clsSave };
  if (!a) { if (isPlay) signInLink(); else showGate(); return; }
  chip(a);
  if (seg === "" || seg === "algebranotebook" || seg === "index.html") fetchDue();
  var pulled = false; try { pulled = ss.getItem(PULLED) === "1"; } catch (e) { }
  if (!pulled) {
    if (!isPlay) showGate("Loading your work…");
    pull().then(function (changed) { if (changed) location.reload(); else unlock(); })
      .catch(function () { unlock(); });        // offline: keep working; changes are sent later
  }
})();
