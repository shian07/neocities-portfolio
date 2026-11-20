(function () {
  "use strict";

  var LS = window.localStorage;

  var count = document.getElementById("visitorCount");
  if (count) {
    var n = parseInt(LS.getItem("mori-visits") || "0", 10);
    n = isNaN(n) ? 0 : n + 1;
    LS.setItem("mori-visits", String(n));
    count.textContent = String(n).padStart(6, "0");
  }

  var seed = [
    { name: "pixelwitch", msg: "Your site made my whole day better. Thanks for the blinkies.", date: "2026-11-14" },
    { name: "Anonymous at 3am", msg: "The moth field guide section. I have that same book. We are the same person.", date: "2026-11-09" },
    { name: "crt_ghost", msg: "Signed the book, borrowed a button, left peacefully.", date: "2026-10-28" }
  ];

  var form = document.getElementById("gbForm");
  var list = document.getElementById("gbEntries");
  var stored = [];
  try {
    stored = JSON.parse(LS.getItem("mori-guestbook") || "[]");
    if (!Array.isArray(stored)) stored = [];
  } catch (err) {
    stored = [];
  }

  function render() {
    if (!list) return;
    list.innerHTML = "";
    stored.concat(seed).forEach(function (entry) {
      var li = document.createElement("li");
      var icon = document.createElement("img");
      icon.src = "assets/badges/stamp-star.svg";
      icon.alt = "";
      icon.width = 40;
      icon.height = 40;
      li.appendChild(icon);
      var meta = document.createElement("span");
      meta.className = "gb-meta";
      meta.textContent = entry.date + " — ";
      var name = document.createElement("strong");
      name.textContent = entry.name;
      meta.appendChild(name);
      var msg = document.createElement("span");
      msg.textContent = entry.msg;
      var body = document.createElement("div");
      body.className = "gb-body";
      body.appendChild(meta);
      body.appendChild(msg);
      li.appendChild(body);
      list.appendChild(li);
    });
  }

  if (form && list) {
    render();
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = form.elements.name.value.trim() || "Anonymous";
      var msg = form.elements.msg.value.trim();
      if (!msg) {
        form.elements.msg.focus();
        return;
      }
      stored.unshift({
        name: name.slice(0, 40),
        msg: msg.slice(0, 280),
        date: new Date().toISOString().slice(0, 10)
      });
      LS.setItem("mori-guestbook", JSON.stringify(stored.slice(0, 30)));
      form.reset();
      render();
      list.scrollTop = 0;
      var status = form.querySelector("[data-form-status]");
      if (status) status.textContent = "Saved in this browser. Thanks for visiting.";
    });
  }

  var tracks = [
    "Slowdive, When the Sun Hits.",
    "C418, Sweden.",
    "Japanese Breakfast, Kokomo, IN.",
    "Board of Canada, A Room With No Door.",
    "A chiptune I made at thirteen, four chords and eleven tracks."
  ];
  var nodes = document.querySelectorAll(".js-track");
  if (nodes.length) {
    var i = Math.floor(Math.random() * tracks.length);
    function setTrack() {
      Array.prototype.forEach.call(nodes, function (node) {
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
