import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, doc, onSnapshot, addDoc, setDoc, updateDoc, deleteDoc }
  from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth, onAuthStateChanged, signInWithPopup, signInWithRedirect, GoogleAuthProvider, signOut }
  from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

var cfg = window.CFG;
var configured = cfg.firebase && cfg.firebase.apiKey && cfg.firebase.apiKey.indexOf("PASTE") !== 0;

if (!configured) {
  /* لسه ما ضبطتش Firebase: وضع تجريبي بيانات في الذاكرة بس */
  window.startApp(window.DemoStore(), { demo: true });
} else {
  var app = initializeApp(cfg.firebase);
  var fdb = getFirestore(app);
  var auth = getAuth(app);
  var store = {
    collection: function (name) {
      return {
        onSnapshot: function (next, err) {
          return onSnapshot(collection(fdb, name), function (s) {
            next({ docs: s.docs.map(function (d) { return { id: d.id, data: function () { return d.data(); } }; }) });
          }, err);
        },
        add: function (d) { return addDoc(collection(fdb, name), d); }
      };
    },
    doc: function (path) {
      var p = path.split("/"), ref = doc(fdb, p[0], p[1]);
      return {
        set: function (d) { return setDoc(ref, d); },
        update: function (d) { return updateDoc(ref, d); },
        delete: function () { return deleteDoc(ref); },
        onSnapshot: function (next, err) {
          return onSnapshot(ref, function (s) { next({ exists: s.exists(), data: function () { return s.data(); } }); }, err);
        }
      };
    },
    onAuth: function (cb) { return onAuthStateChanged(auth, cb); },
    signIn: function () {
      var prov = new GoogleAuthProvider();
      return signInWithPopup(auth, prov).catch(function (e) {
        if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) return signInWithRedirect(auth, prov);
        throw e;
      });
    },
    signOut: function () { return signOut(auth); }
  };
  window.startApp(store, { demo: false });
}
