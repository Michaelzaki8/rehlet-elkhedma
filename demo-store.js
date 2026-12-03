/* مخزن تجريبي في الذاكرة: بيشتغل لما Firebase يكون لسه ما اتضبطش (البيانات بتضيع مع الريفريش) */
window.DemoStore = function () {
  var cols = { weeks: {}, records: {}, bonus: {}, adj: {}, settings: {} }, subs = [], n = 0;
  function notify() { subs.forEach(function (f) { f(); }); }
  function seed() {
    if (!(window.DEMO_SEED || /sample/.test(location.search))) return;
    var ids = window.CFG.servants.map(function (s) { return s.id; });
    var ws = ["2026-12-04", "2026-12-11", "2026-12-18", "2027-01-01"];
    var pat = [[1,1,1,1],[1,1,0,1],[1,0,1,1],[1,1,1,0],[0,1,1,1],[1,1,1,1],[1,0,0,1],[1,1,1,1]];
    ws.forEach(function (w, wi) {
      cols.weeks[w] = { date: w };
      ids.forEach(function (sid, si) {
        var c = pat[(si + wi * 3) % pat.length].slice();
        if (si === 0 || (wi < 2 && si < 5)) c = [1,1,1,1];
        if (si === 6 && wi > 1) return;
        cols.records[w + "_" + sid] = { week: w, sid: sid, c: c };
      });
    });
    cols.bonus.b1 = { sid: ids[2], pts: 3, reason: "نظّم نشاط للأولاد", at: Date.now() - 86400000 };
    cols.bonus.b2 = { sid: ids[3], pts: 2, reason: "جهّزت لعبة جديدة للأولاد", at: Date.now() - 3600000 };
  }
  seed();
  function snap(c) { return { docs: Object.keys(cols[c]).map(function (id) { return { id: id, data: function () { return cols[c][id]; } }; }) }; }
  return {
    collection: function (c) {
      return {
        onSnapshot: function (next) { var f = function () { next(snap(c)); }; subs.push(f); setTimeout(f, 0); },
        add: function (d) { cols[c]["d" + (++n)] = d; notify(); return Promise.resolve(); }
      };
    },
    doc: function (path) {
      var p = path.split("/"), c = p[0], id = p[1];
      return {
        set: function (d) { cols[c][id] = d; notify(); return Promise.resolve(); },
        update: function (d) { Object.assign(cols[c][id] || (cols[c][id] = {}), d); notify(); return Promise.resolve(); },
        delete: function () { delete cols[c][id]; notify(); return Promise.resolve(); },
        onSnapshot: function (next) { var f = function () { next({ exists: !!cols[c][id], data: function () { return cols[c][id]; } }); }; subs.push(f); setTimeout(f, 0); }
      };
    },
    onAuth: function (cb) { setTimeout(function () { cb({ email: window.CFG.adminEmail }); }, 0); },
    signIn: function () { return Promise.resolve(); },
    signOut: function () { return Promise.resolve(); }
  };
};
