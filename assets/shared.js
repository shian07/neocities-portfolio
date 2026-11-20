(function () {
  "use strict";

  var LS = window.localStorage;

  /* ---- visitor counter ---- */
  var counter = document.getElementById("counter");
  if (counter) {
    var n = parseInt(LS.getItem("mori-visits") || "0", 10);
    n = isNaN(n) ? 0 : n + 1;
    LS.setItem("mori-visits", String(n));
    var digits = String(n).padStart(6, "0").slice(-6).split("");
    counter.innerHTML = "";
    digits.forEach(function (d) {
      var s = document.createElement("span");
      s.textContent = d;
      counter.appendChild(s);
    });
  }

  /* ---- guestbook ---- */
  var seed = [
    { name: "pixelwitch", msg: "your site made my whole day better ♡ thanks for the blinkies!!", date: "2026-11-14" },
    { name: "anon @ 3am", msg: "the moth field guide section. i have that same book. we are the same person.", date: "2026-11-09" },
    { name: "crt_ghost", msg: "signed the book, stole a button, left peacefully", date: "2026-10-28" },
    { name: "moss", msg: "stardew mention!! 400 hours is nothing, i have 900. send help.", date: "2026-10-02" }
  ];
  var form = document.getElementById("gbForm");
  var list = document.getElementById("gbEntries");
  var stored;

  function renderEntries() {
    if (!list) return;
    list.innerHTML = "";
    stored.concat(seed).forEach(function (e) {
      var div = document.createElement("div");
      div.className = "gb-entry";
      var meta = document.createElement("span");
      meta.className = "gb-meta";
      meta.textContent = e.date + " wrote ";
      var name = document.createElement("span");
      name.className = "gb-name";
      name.textContent = e.name;
      meta.appendChild(name);
      var msg = document.createElement("div");
      msg.textContent = e.msg;
      div.appendChild(meta);
      div.appendChild(msg);
      list.appendChild(div);
    });
  }

  try {
    stored = JSON.parse(LS.getItem("mori-guestbook") || "[]");
    if (!Array.isArray(stored)) stored = [];
  } catch (err) {
    stored = [];
  }

  if (form && list) {
    renderEntries();
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = form.elements.name.value.trim() || "anonymous";
      var msg = form.elements.msg.value.trim();
      if (!msg) return;
      var entry = {
        name: name.slice(0, 40),
        msg: msg.slice(0, 280),
        date: new Date().toISOString().slice(0, 10)
      };
      stored.unshift(entry);
      LS.setItem("mori-guestbook", JSON.stringify(stored.slice(0, 30)));
      form.reset();
      renderEntries();
      list.scrollTop = 0;
    });
  }

  /* ---- calm mode ---- */
  var calmBtn = document.getElementById("calmToggle");
  if (calmBtn) {
    var calm = LS.getItem("mori-calm") === "1";
    function applyCalm() {
      document.body.classList.toggle("calm", calm);
      calmBtn.setAttribute("aria-pressed", calm ? "true" : "false");
      calmBtn.textContent = calm ? "☀ calm mode: on" : "◐ calm mode";
    }
    applyCalm();
    calmBtn.addEventListener("click", function () {
      calm = !calm;
      LS.setItem("mori-calm", calm ? "1" : "0");
      applyCalm();
    });
  }

  /* ---- custom cursor (pointer devices only) ---- */
  var cursor = document.getElementById("cursor");
  if (cursor && window.matchMedia("(pointer: fine)").matches) {
    document.body.classList.add("has-cursor");
    var x = 0, y = 0, cx = 0, cy = 0;
    document.addEventListener("mousemove", function (ev) {
      x = ev.clientX;
      y = ev.clientY;
    });
    (function follow() {
      cx += (x - cx) * 0.25;
      cy += (y - cy) * 0.25;
      cursor.style.transform = "translate(" + (cx - 7) + "px," + (cy - 7) + "px)";
      requestAnimationFrame(follow);
    })();
  }

  /* ---- rotate the fake "now playing" line ---- */
  var tracks = [
    "Slowdive — When the Sun Hits",
    "C418 — Sweden",
    "Japanese Breakfast — Kokomo, IN",
    "Board of Canada — A Room With No Door",
    "a chiptune i made in 2003 (4 chords, 11 tracks)"
  ];
  var npNodes = document.querySelectorAll(".js-track");
  if (npNodes.length) {
    var i = Math.floor(Math.random() * tracks.length);
    function setTrack() {
      Array.prototype.forEach.call(npNodes, function (node) {
        node.textContent = tracks[i];
      });
    }
    setTrack();
    setInterval(function () {
      i = (i + 1) % tracks.length;
      setTrack();
    }, 12000);
  }
})();
