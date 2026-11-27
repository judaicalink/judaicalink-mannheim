/* The platform bar and dock (kit 1): opens and closes the menu, marks where the visitor is. Works on the shadow root of <jl-bar>. */
(function () {
  "use strict";
  var host = document.querySelector("jl-bar");
  var root = host && host.shadowRoot;
  if (!root) return;
  var overlay = root.querySelector(".overlay"), opener = null;

  /* where the visitor is */
  var here = null;
  root.querySelectorAll(".it[data-path]").forEach(function (a) {
    var p = "/" + a.dataset.path + "/";
    if (location.pathname.indexOf(p) === 0) { a.setAttribute("aria-current", "page"); here = a; }
  });
  if (here) {
    var h = root.querySelector(".here");
    h.querySelector(".here-title").textContent = here.dataset.title;
    h.querySelector(".here-about").href = "/showcases/" + here.dataset.path + "/";
    h.hidden = false;
  }

  function open(ev) {
    opener = ev && ev.currentTarget;
    overlay.hidden = false; host.setAttribute("data-open", "");
    var first = root.querySelector(".it[aria-current]") || root.querySelector(".sheet a");
    if (first) first.focus();
  }
  function close(byKey) {
    if (overlay.hidden) return;
    overlay.hidden = true; host.removeAttribute("data-open");
    if (opener && byKey === true) opener.focus();   /* back to the button only for keyboard use */
  }
  /* the pill stays above the overlay and toggles the menu: the pointer never leaves it, so it does not change */
  root.querySelectorAll("[data-open]").forEach(function (b) {
    b.addEventListener("click", function (ev) { if (overlay.hidden) open(ev); else close(ev.detail === 0); });
  });
  root.querySelector("[data-close]").addEventListener("click", function (ev) { close(ev.detail === 0); });
  overlay.addEventListener("click", function (ev) { if (ev.target === overlay) close(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") close(true); });
  /* keep the focus inside the open menu */
  overlay.addEventListener("keydown", function (ev) {
    if (ev.key !== "Tab") return;
    var f = overlay.querySelectorAll("a, button"), a = f[0], z = f[f.length - 1], cur = root.activeElement;
    if (ev.shiftKey && cur === a) { z.focus(); ev.preventDefault(); } else if (!ev.shiftKey && cur === z) { a.focus(); ev.preventDefault(); }
  });
  /* the drop-downs of the bar: one at a time, closed by a click elsewhere */
  var dds = root.querySelectorAll(".dd");
  dds.forEach(function (d) { d.addEventListener("toggle", function () { if (d.open) dds.forEach(function (o) { if (o !== d) o.open = false; }); }); });
  document.addEventListener("click", function (ev) { if (ev.target !== host) dds.forEach(function (d) { d.open = false; }); });

  /* feedback: the panel of feedback.js opens from the button outside the shadow root */
  root.querySelectorAll("[data-feedback]").forEach(function (b) {
    b.addEventListener("click", function () { close(); var f = host.querySelector("[data-jl-feedback]"); if (f) f.click(); });
  });

  /* the dock: the real width of its label for the opening, and the end of the opening (hover takes over) */
  var name = root.querySelector(".pill .name");
  if (name) {
    host.style.setProperty("--w", name.scrollWidth + "px");
    name.addEventListener("animationend", function (ev) { if (ev.animationName === "jl-open") host.setAttribute("data-played", ""); });
  }

})();
