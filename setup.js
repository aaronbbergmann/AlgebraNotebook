// A teacher's Setup, in Settings (the window their name opens; it held Sign out alone before 2026-12-09) on every page (the home page, an activity, Class Progress, the Assignment Builder): a list of headers,
// each opening its part (one at a time): Your sections (chosen from the teacher's Google Classroom classes), Section meeting times, Google Classroom
// topics, Co-teachers. auth.js loads this file the first time a teacher clicks their name. A page that keeps the same data (the Assignment Builder) sets
// window.AN_setupHost = { get: () => ({ CLS, TOP, COT }), set: ({ CLS, TOP, COT }) => …, closed: () => … } and is told of every change.
(function () {
  var BASE = (window.AN && AN.base) || "./", TCL = null, TCM = "", CLS = [], TOP = {}, COT = [], OWNER = true, EL = null, loaded = null, OPEN = null, CRS = null, CRSERR = "";
  var css = "#anOutDlg .anSet .h{color:#5b6472;font-size:.9em}#anOutDlg .anSet .sx{border-bottom:1px solid #e3e3ea}#anOutDlg .anSet .sx>button.sxH{display:flex;width:100%;align-items:center;justify-content:space-between;text-align:left;border:0;border-radius:0;background:none;padding:12px 2px;font-weight:700;font-size:1rem;color:#111}" +
    "#anOutDlg .anSet .sx>button.sxH:hover{background:#f6f6f9}#anOutDlg .anSet .sxH .sxS{font-weight:400;color:#5b6472;font-size:.85em;margin-left:auto;padding-right:10px}#anOutDlg .anSet .sxH .sxC{transition:transform .15s;color:#5b6472}#anOutDlg .anSet .sx.on .sxC{transform:rotate(90deg)}" +
    "#anOutDlg .anSet .sxB{padding:0 2px 12px}#anOutDlg .anSet .crow{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;padding:6px 0;border-bottom:1px solid #eee}#anOutDlg .anSet .crow .cn{font-weight:600}" +
    "#anOutDlg .anSet .opt{display:flex;gap:8px;align-items:center;padding:6px 0}#anOutDlg .anSet input[type=email],#anOutDlg .anSet input:not([type]){font:inherit;padding:6px 10px;border:1px solid #ccc;border-radius:8px}#anOutDlg .anSet a{color:#2d70b3}" +
    "#anOutDlg .anSet .crsR{display:flex;align-items:center;gap:10px;justify-content:space-between}#anOutDlg .anSet .crsR input[data-abbr]{width:10rem;padding:4px 8px}#anOutDlg .anSet label.crs{display:flex;gap:8px;align-items:center;padding:5px 0;cursor:pointer}#anOutDlg .anSet .err{color:#c0262d;font-size:.9em}" +
    "#anOutDlg .anSet .gcSync{display:inline-flex;align-items:center;gap:8px}#anOutDlg .anSet .trio{display:inline-flex;align-items:center;gap:4px;line-height:1}#anOutDlg .anSet .trio img,#anOutDlg .anSet .trio>svg:not([style*='14px']){width:18px;height:18px;display:block}" +
    "#anOutDlg .anSet .tcP{margin-top:10px;padding-top:10px;border-top:1px solid #eee}#anOutDlg .anSet .tcP .tcG{display:grid;gap:8px;margin:8px 0}";
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function host() { return window.AN_setupHost || null; }
  function tell() { if (window.AN && AN.classesSaved) try { AN.classesSaved(CLS); } catch (e) { } var h = host(); if (h && h.set) try { h.set({ CLS: CLS, TOP: TOP, COT: COT }); } catch (e) { } }
  function gcLoad() { if (window.GC) return Promise.resolve(); return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = BASE + "teacher/gc.js"; s.onload = function () { ok(); }; s.onerror = function () { no(new Error("Could not load Google Classroom.")); }; document.head.appendChild(s); }); }
  function gcFirst() { return OWNER ? Promise.resolve() : gcLoad().then(function () { return GC.ready(); }); }
  function load() {
    if (loaded) return loaded;
    var h = host(), who = AN.api("whoami").then(function (w) { OWNER = w.owner !== false; }).catch(function () { });
    if (h && h.get) { var g = h.get(); CLS = g.CLS || []; TOP = g.TOP || {}; COT = g.COT || []; loaded = who; return loaded; }
    loaded = Promise.all([who.then(function () { return OWNER ? AN.api("topics", { again: false }).then(function (j) { TOP = (j && j.topics) || {}; }).catch(function () { }) : null; }),
      AN.api("classes").then(function (j) { CLS = j.classes || []; }), AN.api("setupState", {}).then(function (s) { COT = (s && s.coteachers) || []; }).catch(function () { })]);
    return loaded;
  }
  function courses() {   // the teacher's Google Classroom classes, for Your sections
    if (CRS) return Promise.resolve(CRS);
    return (OWNER ? AN.api("courses") : gcFirst().then(function () { return GC.courses(); }).then(function (cs) { return { courses: cs }; })).then(function (j) { CRS = j.courses || []; CRSERR = ""; return CRS; });
  }
  function importTopics() {
    if (OWNER) return AN.api("topics", { again: true }).then(function (j) { TOP = j.topics || {}; tell(); draw(); });
    return gcFirst().then(function () { var out = {}; return CLS.reduce(function (p, c) { return p.then(function () { return GC.topics(c.id).then(function (t) { out[c.id] = t; }).catch(function () { out[c.id] = []; }); }); }, Promise.resolve()).then(function () { TOP = out; tell(); draw(); return AN.api("setTopics", { topics: out }); }); });
  }
  var GCI = "<span class=\"trio\" aria-hidden=\"true\"><img src=\"https://ssl.gstatic.com/classroom/favicon.png\" alt=\"\" width=\"18\" height=\"18\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#555\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"width:14px;height:14px\"><path d=\"M4 12h15M13 6l6 6-6 6\"/></svg><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#333\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"9\" cy=\"8\" r=\"3.2\"/><path d=\"M3 19c.6-3.3 3-5 6-5s5.4 1.7 6 5\"/><circle cx=\"17\" cy=\"9\" r=\"2.5\"/><path d=\"M16.5 14c2.4.2 4 1.8 4.5 4.5\"/></svg></span>";   // (Google Classroom → the class list, the picture the sync button had on Class Progress)
  function synced(j) { try { window.dispatchEvent(new CustomEvent("an:roster", { detail: j })); } catch (e) { } }   // (Class Progress reloads its student list)
  function part(k, title, sum, body) { var on = OPEN === k; return "<div class=\"sx" + (on ? " on" : "") + "\"><button type=\"button\" class=\"sxH\" data-sx=\"" + k + "\" aria-expanded=\"" + on + "\"><span>" + title + "</span><span class=\"sxS\">" + sum + "</span><span class=\"sxC\">›</span></button>" + (on ? "<div class=\"sxB\">" + body() + "</div>" : "") + "</div>"; }
  function draw() {
    if (!EL || !document.body.contains(EL)) return;
    var nm = CLS.filter(function (c) { return (c.meetings || []).length; }).length, nt = CLS.filter(function (c) { return (TOP[c.id] || []).length; }).length;
    EL.innerHTML =
      part("sec", "Your sections", CLS.length ? CLS.length + (CLS.length === 1 ? " section" : " sections") : "none yet", function () {
        var have = {}, ab = {}; CLS.forEach(function (c) { have[c.id] = 1; ab[c.id] = c.abbr || ""; });
        var list = CRS ? (CRS.length ? CRS.map(function (c) { return "<div class=\"crsR\"><label class=\"crs\"><input type=\"checkbox\" data-crs=\"" + esc(c.id) + "\"" + (have[c.id] ? " checked" : "") + "> " + esc(c.name) + "</label><input data-abbr=\"" + esc(c.id) + "\" value=\"" + esc(ab[c.id] || "") + "\" placeholder=\"Abbreviation\" aria-label=\"Abbreviation for " + esc(c.name) + "\" maxlength=\"24\"></div>"; }).join("") : "<div class=\"h\">No active Google Classroom classes were found where you are a teacher.</div>")
          : CRSERR ? "<div class=\"err\">" + esc(CRSERR) + "</div>" : "<div class=\"h\">Loading your Google Classroom classes…</div>";
        return "<div class=\"h\">Check the Google Classroom classes that are your sections, type a short abbreviation for each (like A Block or Alg2-A), then click Save sections. Their students join your class list (students who leave keep their saved work).</div>" + list +
          (CRS && CRS.length ? "<div class=\"opt\"><button type=\"button\" id=\"secSave\">Save sections</button>" + (CLS.length ? "<button type=\"button\" id=\"secSync\" class=\"gcSync\" title=\"Sync rosters and names from Google Classroom for your saved sections\">" + GCI + "Sync rosters</button>" : "") + "<span class=\"h\" id=\"secMsg\"></span></div>" : "");
      }) +
      part("mt", "Section meeting times", CLS.length ? nm + " of " + CLS.length + " found" : "", function () {
        return "<div class=\"h\">Type each section's calendar course code exactly as it appears in your class calendar events (like HAlg2-D2), then click Find class times. Its meetings become the due dates you choose from.</div>" +
          (CLS.length ? CLS.map(function (c) { var n = (c.meetings || []).length; return "<div class=\"crow\"><span class=\"cn\">" + esc(c.name) + "</span><input data-code=\"" + esc(c.id) + "\" value=\"" + esc(c.code || "") + "\" placeholder=\"Calendar code\" style=\"width:9rem\"><button type=\"button\" data-find=\"" + esc(c.id) + "\">Find class times</button><span class=\"h\">" + (n ? n + " class meetings found" : c.code ? "No meetings found for " + esc(c.code) : "") + "</span></div>"; }).join("") : "<div class=\"h\">Choose your sections first.</div>");
      }) +
      part("tp", "Google Classroom topics", CLS.length ? nt + " of " + CLS.length + " imported" : "", function () {
        return "<div class=\"opt\"><button type=\"button\" id=\"topImp\">" + (Object.keys(TOP).length ? "Import again" : "Import topics") + "</button> <span class=\"h\">" + CLS.map(function (c) { return esc(c.name) + ": " + ((TOP[c.id] || []).length) + " topics"; }).join(" · ") + "</span></div>";
      }) +
      (OWNER ? part("ct", "Co-teachers", TCL && typeof TCL !== "string" ? TCL.length + "" : "", function () {   // (the Admin only: the teacher accounts; the personal "share with" list was dropped 2026-12-11, since every teacher's assignments show in the builder)
        return teachersHTML();
      }) : "");
  }
  // Teachers (the Admin only, moved here from Class Progress 2026-12-09): each teacher has their own Progress Sheet, made in the Admin's Drive and shared with them as editor
  function teachersHTML() {
    var L = TCL == null ? "<div class=\"h\">Loading…</div>" : typeof TCL === "string" ? "<div class=\"err\">" + esc(TCL) + "</div>" : TCL.length ? TCL.map(function (x) { return "<div class=\"crow\">" + esc(x.name || x.email) + " · " + esc(x.email) + " · <a href=\"https://docs.google.com/spreadsheets/d/" + esc(x.sheet) + "/edit\" target=\"_blank\" rel=\"noopener\">their Sheet</a><button type=\"button\" data-tcdel=\"" + esc(x.email) + "\" data-tcn=\"" + esc(x.name || x.email) + "\" style=\"margin-left:auto;color:#b42318\" title=\"Delete this teacher: their access ends and their data is deleted\">Delete</button></div>"; }).join("") : "<div class=\"h\">No other teachers yet.</div>";
    return "<div class=\"tcP\">" + L + "<div class=\"h\" style=\"margin-top:8px\">Add a teacher: they get their own Progress Sheet (in your Drive, shared with them as editor). Their students and assignments go there.</div>" +
      "<div class=\"tcG\"><input id=\"tcE\" type=\"email\" placeholder=\"School email\" aria-label=\"Teacher's school email\"><input id=\"tcN\" placeholder=\"Name\" aria-label=\"Teacher's name\"></div><div class=\"opt\"><button type=\"button\" id=\"tcA\">Add teacher</button><span class=\"h\" id=\"tcM\">" + TCM + "</span></div></div>";
  }
  function teachersLoad() { AN.api("listTeachers").then(function (j) { TCL = j.teachers || []; draw(); }).catch(function (e) { TCL = (e && e.message) || "Could not load the teachers."; draw(); }); }
  function openPart(k) {
    OPEN = OPEN === k ? null : k; draw();
    if (OPEN === "ct" && OWNER) { TCM = ""; if (TCL == null || typeof TCL === "string") { TCL = null; teachersLoad(); } }
    if (OPEN === "sec" && !CRS) courses().then(draw).catch(function (er) { CRSERR = (er && er.message) || "Could not reach Google Classroom."; draw(); });
  }
  function saveSections(b) {
    var ids = [].map.call(EL.querySelectorAll("[data-crs]:checked"), function (x) { return x.getAttribute("data-crs"); }), msg = EL.querySelector("#secMsg");
    if (!ids.length) { msg.textContent = "Choose at least one class."; return; }
    b.disabled = true; b.textContent = "Saving…";
    var abbrs = {}; ids.forEach(function (id) { var i = EL.querySelector("[data-abbr=\"" + id + "\"]"); abbrs[id] = i ? i.value.trim() : ""; });
    var abErr = ""; AN.api("setAbbrs", { abbrs: abbrs }).then(function (j) { if (j && j.error) abErr = j.message || "x"; }).catch(function (er) { abErr = (er && er.message) || "x"; })
    .then(function () { return (OWNER ? AN.api("syncClassroom", { courseIds: ids }) : gcFirst().then(function () { return Promise.all(ids.map(function (id) { return GC.roster(id).then(function (r) { r.id = id; r.name = ((CRS || []).filter(function (c) { return c.id === id; })[0] || {}).name || id; return r; }); })); }).then(function (cls) { return AN.api("syncRoster", { classes: cls }); }))
; })
      .then(function (j) { synced(j); return AN.api("classes").then(function (k) { CLS = k.classes || []; if (abErr) CLS.forEach(function (c) { if (abbrs[c.id] != null && !c.abbr) c.abbr = abbrs[c.id]; }); tell(); draw(); var m = EL && EL.querySelector("#secMsg"); if (m) m.textContent = "Saved: " + j.students + " students" + (j.added ? ", " + j.added + " added" : "") + (j.removed ? ", " + j.removed + " left the list" : "") + "." + (abErr ? " The abbreviations were not saved: the Apps Script (server/Code.gs) needs to be updated and redeployed." : ""); }); })
      .catch(function (er) { b.disabled = false; b.textContent = "Save sections"; msg.textContent = (er && er.message) || "The sections were not saved."; });
  }
  document.addEventListener("click", function (e) {
    if (!EL || !EL.contains(e.target)) return; var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-sx")) { openPart(b.getAttribute("data-sx")); return; }
    if (b.id === "secSave") { saveSections(b); return; }
    if (b.id === "secSync") {   // the saved sections' rosters, again from Google Classroom (the button that was on Class Progress)
      var ids = CLS.map(function (c) { return c.id; }), sm = EL.querySelector("#secMsg"); b.disabled = true; sm.textContent = "Syncing…";
      (OWNER ? AN.api("syncClassroom", { courseIds: ids }) : gcFirst().then(function () { return Promise.all(CLS.map(function (c) { return GC.roster(c.id).then(function (r) { r.id = c.id; r.name = c.name || c.id; return r; }); })); }).then(function (cls) { return AN.api("syncRoster", { classes: cls }); }))
        .then(function (j) { b.disabled = false; synced(j); var m = EL && EL.querySelector("#secMsg"); if (m) m.textContent = "Synced with Google Classroom: " + j.students + " students" + (j.added ? ", " + j.added + " added" : "") + (j.removed ? ", " + j.removed + " left the list (their saved work is kept)" : "") + "."; })
        .catch(function (er) { b.disabled = false; sm.textContent = (er && er.message) || "The sync didn't finish."; });
      return;
    }
    if (b.hasAttribute("data-tcdel")) {   // Delete a teacher (2026-12-11): access and data
      var em = b.getAttribute("data-tcdel"), nm = b.getAttribute("data-tcn");
      if (!confirm("Delete " + nm + " (" + em + ")?\n\nThey lose access to Algebra Notebook as a teacher, and their data is deleted: their assignments, their class lists and their students' attempts on their assignments. Students' own progress stays. This cannot be undone.")) return;
      b.disabled = true; b.textContent = "Deleting…";
      AN.api("removeTeacher", { email: em }).then(function (j) { TCM = "Deleted " + esc(nm) + "." + (j.url ? " Their emptied Sheet is still in your Drive: <a href=\"" + esc(j.url) + "\" target=\"_blank\" rel=\"noopener\">open it</a> to move it to the trash." : "") + ((j.warnings || []).length ? " <span class=\"err\">" + esc(j.warnings.join(" ")) + "</span>" : ""); teachersLoad(); })
        .catch(function (e) { TCM = "<span class=\"err\">" + esc((e && e.message) || "Could not delete the teacher.") + "</span>"; draw(); });
      return;
    }
    if (b.id === "tcA") {
      b.disabled = true; b.textContent = "Adding…";
      AN.api("addTeacher", { email: EL.querySelector("#tcE").value.trim(), name: EL.querySelector("#tcN").value.trim() }).then(function (j) { TCM = "Added. Their Sheet: <a href=\"" + esc(j.url) + "\" target=\"_blank\" rel=\"noopener\">open</a>. Send them the site link: they sign in and see Class progress and the builder."; teachersLoad(); })
        .catch(function (e) { TCM = "<span class=\"err\">" + esc((e && e.message) || "Could not add the teacher.") + "</span>"; draw(); });
      return;
    }
    if (b.hasAttribute("data-find")) {
      var id = b.getAttribute("data-find"), code = EL.querySelector("[data-code=\"" + id + "\"]").value.trim(); b.disabled = true; b.textContent = "Looking…";
      gcFirst().then(function () { return AN.api("setCode", { id: id, code: code }); }).then(function (j) { return OWNER ? j : GC.meetings(code).then(function (m) { return { meetings: m }; }); }).then(function (j) { CLS.forEach(function (c) { if (c.id === id) { c.code = code; c.meetings = j.meetings || []; } }); tell(); draw(); }).catch(function (er) { b.disabled = false; b.textContent = "Find class times"; alert(er.message || "Could not read the calendar."); });
    } else if (b.id === "topImp") { b.disabled = true; b.textContent = "Importing…"; importTopics().catch(function (er) { alert(er.message || "Could not read Google Classroom."); draw(); }); }
    else if (b.id === "setCotAdd" || b.hasAttribute("data-cotrm")) {
      var L = COT.slice(); if (b.id === "setCotAdd") { var v = EL.querySelector("#setCot").value.trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+$/.test(v)) return; L.push(v); } else L = L.filter(function (m) { return m !== b.getAttribute("data-cotrm"); });
      AN.api("setCoteachers", { coteachers: L }).then(function (j) { COT = j.coteachers || L; tell(); draw(); }).catch(function (er) { alert(er.message || "Could not save."); });
    }
  });
  // el: the box in the name's window; focus (optional): a section id whose calendar code box is focused (the Assignment Builder, when a section has no meetings yet)
  window.AN_setupShared = function (el) {
    EL = el; var f = window.AN_setupFocus || null; window.AN_setupFocus = null; if (f) OPEN = "mt"; if (host()) loaded = null;
    el.innerHTML = "<div class=\"h\" style=\"padding:8px 0\">Loading your setup…</div>";
    load().then(function () { draw(); if (f) { var i = el.querySelector("[data-code=\"" + f + "\"]"); if (i) i.focus(); } }).catch(function () { if (EL === el) el.innerHTML = "<div class=\"h\" style=\"padding:8px 0\">Setup could not load. Try again in a moment.</div>"; });
  };
  window.AN_setupSharedClose = function () { if (!EL) return; EL = null; var h = host(); if (h && h.closed) try { h.closed(); } catch (e) { } };
})();
