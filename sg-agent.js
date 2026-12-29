(function () {
  if (window.__sgAgentLoaded) return;
  window.__sgAgentLoaded = true;

  var cfg = {
    name: "Spartan Gym",
    location: "Ambey Nagar / Pelawal, Hazaribagh",
    morning: "5:30 AM – 11:00 AM",
    evening: "4:00 PM – 10:30 PM"
  };

  var roasts = [
    "Bro gym ke baare mein pooch, mujhe Spartan Gym ka AI agent banaya gaya hai — UPSC, cricket ya shaadi ka rishta dhoondhne ke liye nahi.",
    "Arre bhai, main dumbbell aur shifts sambhalta hoon, faltu sawal nahi. Gym timing, trial ya membership pooch!",
    "Out-of-syllabus sawal detected! Mera kaam sirf Spartan Gym ke answers dena hai — baaki cheezon ke liye apna dimaag ya counter use kar."
  ];
  var roastIdx = 0;

  function replyFor(q) {
    var s = (q || "").toLowerCase().trim();
    if (!s) return "Koi gym sawal likh — timing, location, trial, ya plans.";
    if (s.indexOf("time") !== -1 || s.indexOf("timing") !== -1 || s.indexOf("khul") !== -1 || s.indexOf("subah") !== -1 || s.indexOf("shaam") !== -1 || s.indexOf("shift") !== -1) {
      return "Spartan Gym shifts: Morning " + cfg.morning + " aur Evening " + cfg.evening + ". Exact batch ke liye timings.html dekho.";
    }
    if (s.indexOf("where") !== -1 || s.indexOf("location") !== -1 || s.indexOf("kahan") !== -1 || s.indexOf("address") !== -1 || s.indexOf("pelawal") !== -1 || s.indexOf("ambey") !== -1) {
      return "Location: " + cfg.location + ". Exact pin/directions ke liye contact ya home page check karo.";
    }
    if (s.indexOf("trial") !== -1 || s.indexOf("demo") !== -1 || s.indexOf("fee") !== -1 || s.indexOf("fees") !== -1 || s.indexOf("plan") !== -1 || s.indexOf("price") !== -1) {
      return "Trial aur plan details ke liye trial.html kholo — final fee/offer counter ya WhatsApp desk se hi confirm hoga.";
    }
    if (s.indexOf("girl") !== -1 || s.indexOf("women") !== -1 || s.indexOf("ladies") !== -1 || s.indexOf("ladki") !== -1) {
      return "Ladies/timing slots ke liye desk se confirm kar lena — timings.html par latest schedule check karo.";
    }
    if (s.indexOf("gym") !== -1 || s.indexOf("workout") !== -1 || s.indexOf("trainer") !== -1 || s.indexOf("cardio") !== -1 || s.indexOf("spartan") !== -1) {
      return "Spartan Gym ke baare mein exact info timings.html aur trial.html mein hai. Kya jaanna hai: shifts, trial ya location?";
    }
    var r = roasts[roastIdx % roasts.length];
    roastIdx += 1;
    return r;
  }

  var style = document.createElement("style");
  style.textContent = [
    ".sg-fab{position:fixed;right:16px;bottom:18px;z-index:9999;background:#c84b31;color:#fff;border:0;border-radius:999px;padding:12px 16px;font:700 13px/1 system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.35);cursor:pointer}",
    ".sg-panel{position:fixed;right:16px;bottom:72px;width:min(350px,calc(100vw - 32px));max-height:70vh;display:none;flex-direction:column;background:#161514;color:#f6f3ec;border:1px solid rgba(246,243,236,.18);border-radius:14px;overflow:hidden;z-index:9999;box-shadow:0 18px 44px rgba(0,0,0,.55);font:400 13.5px/1.45 system-ui,sans-serif}",
    ".sg-panel.open{display:flex}",
    ".sg-hd{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:#201e1c;border-bottom:1px solid rgba(246,243,236,.12);font-weight:700}",
    ".sg-x{background:0;border:0;color:#f6f3ec;font-size:18px;cursor:pointer}",
    ".sg-log{padding:12px;overflow:auto;display:flex;flex-direction:column;gap:8px;flex:1}",
    ".sg-m{padding:9px 11px;border-radius:10px;max-width:88%}",
    ".sg-bot{background:#262421;align-self:flex-start}",
    ".sg-usr{background:#c84b31;color:#fff;align-self:flex-end}",
    ".sg-form{display:flex;border-top:1px solid rgba(246,243,236,.12)}",
    ".sg-form input{flex:1;background:#10100f;color:#f6f3ec;border:0;padding:11px 12px;outline:none}",
    ".sg-form button{background:#f6f3ec;color:#141413;border:0;padding:0 14px;font-weight:700;cursor:pointer}"
  ].join("");
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "sg-fab";
  btn.textContent = "Gym AI";

  var panel = document.createElement("div");
  panel.className = "sg-panel";
  panel.innerHTML =
    '<div class="sg-hd"><span>Spartan Gym AI Agent</span><button type="button" class="sg-x" aria-label="Close">×</button></div>' +
    '<div class="sg-log"><div class="sg-m sg-bot">Yo! Main Spartan Gym ka AI agent hoon. Timings, trial ya location pooch — faltu sawal pe roast milega.</div></div>' +
    '<form class="sg-form"><input type="text" placeholder="Gym timing, trial, location..." autocomplete="off" /><button type="submit">Send</button></form>';

  document.body.appendChild(panel);
  document.body.appendChild(btn);

  var log = panel.querySelector(".sg-log");
  var form = panel.querySelector(".sg-form");
  var input = form.querySelector("input");

  function addMsg(txt, cls) {
    var d = document.createElement("div");
    d.className = "sg-m " + cls;
    d.textContent = txt;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }

  btn.addEventListener("click", function () {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) input.focus();
  });
  panel.querySelector(".sg-x").addEventListener("click", function () {
    panel.classList.remove("open");
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) return;
    addMsg(q, "sg-usr");
    input.value = "";
    setTimeout(function () { addMsg(replyFor(q), "sg-bot"); }, 140);
  });

  fetch("./data/gym.config.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (d && d.timings) {
      cfg.morning = d.timings.morning || cfg.morning;
      cfg.evening = d.timings.evening || cfg.evening;
    }
    if (d && d.location) cfg.location = d.location;
  }).catch(function () {});
})();
