(function () {
  if (window.__sgAgentLoaded) return;
  window.__sgAgentLoaded = true;

  var cfg = {
    name: "Spartan Gym",
    location: "Ambey Nagar, Pelawal, Hazaribagh",
    morning: "5:30 AM – 11:00 AM",
    evening: "4:00 PM – 10:30 PM",
    phone: "+91 82524 72008",
    phoneClean: "918252472008"
  };

  var roasts = [
    "Bhai, main Spartan Gym ka AI hoon — dumbbells aur workouts sambhalta hoon, baaki duniya ke masle nahi. Gym ke baare mein kuch pooch!",
    "Arre yaar, yeh out-of-syllabus hai! Mujhe sirf Spartan Gym ki timings, plans aur trial batane ke liye train kiya gaya hai.",
    "Haha, nice try! Par main gym receptionist hoon, Google nahi. Membership, timing ya free trial ke baare mein pooch toh turant bataunga.",
    "Bro, focus! Body banani hai toh gym ke sawal pooch — timings, fees, location ya trial?"
  ];
  var roastIdx = 0;

  function hasAny(text, words) {
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (w.indexOf(" ") !== -1) {
        if (text.indexOf(w) !== -1) return true;
      } else {
        var re = new RegExp("(^|\\b)" + w + "(\\b|$)", "i");
        if (re.test(text)) return true;
      }
    }
    return false;
  }

  function buildReply(q) {
    var raw = (q || "").trim();
    var s = raw.toLowerCase().replace(/[?!.,]+/g, " ").replace(/\s+/g, " ").trim();

    if (!s) {
      return { text: "Bataiye, Spartan Gym ke baare mein kya jaanna hai? Timings, location, plans ya free trial?" };
    }

    // 1. Greetings & casual openers
    if (hasAny(s, ["hi", "hii", "hiii", "hlo", "hello", "hey", "heyy", "namaste", "namaskar", "radhe", "ram ram", "good morning", "good evening", "good afternoon", "kaise ho", "kya haal", "bhai", "bro", "suno", "sun"]) && s.split(" ").length <= 4) {
      return {
        text: "Hello! Welcome to Spartan Gym, Hazaribagh. Main aapki kya madad kar sakta hoon? Timings, fees, location ya free trial — kuch bhi poochiye!",
        actions: [
          { label: "Book Free Trial", href: "./trial.html" },
          { label: "Check Timings", href: "./timings.html" }
        ]
      };
    }

    // 2. Thanks / closing
    if (hasAny(s, ["thanks", "thank", "thankyou", "thx", "shukriya", "dhanyawad", "ok", "okay", "accha", "thik", "theek", "bye", "good", "nice", "mast", "badhiya"])) {
      return {
        text: "Most welcome! Jab bhi gym visit karna ho, free trial book kar sakte hain ya seedha call kar lijiye.",
        actions: [
          { label: "Call Desk", href: "tel:" + cfg.phoneClean }
        ]
      };
    }

    // 3. Timings / shifts
    if (hasAny(s, ["time", "timing", "timings", "khulta", "khul", "band", "open", "close", "subah", "shaam", "morning", "evening", "shift", "shifts", "baje", "kab", "sunday", "schedule", "batch"])) {
      return {
        text: "Spartan Gym do shifts mein open rehta hai:\n• Morning: " + cfg.morning + "\n• Evening: " + cfg.evening + "\n\nAap apni convenient shift ke hisaab se visit kar sakte hain.",
        actions: [
          { label: "Full Schedule", href: "./timings.html" },
          { label: "Book Trial", href: "./trial.html" }
        ]
      };
    }

    // 4. Location / address
    if (hasAny(s, ["where", "location", "address", "kahan", "kaha", "kidhar", "pelawal", "ambey", "map", "maps", "direction", "directions", "hazaribagh", "rasta"])) {
      return {
        text: "Spartan Gym ka address hai: " + cfg.location + ". Neeche button se direct location ya call kar sakte hain.",
        actions: [
          { label: "Call for Directions", href: "tel:" + cfg.phoneClean },
          { label: "Explore Gym", href: "./spaces.html" }
        ]
      };
    }

    // 5. Fees / plans / trial / admission
    if (hasAny(s, ["fee", "fees", "price", "plan", "plans", "cost", "paisa", "paise", "charge", "monthly", "quarterly", "yearly", "membership", "discount", "offer", "join", "admission", "trial", "demo", "free"])) {
      return {
        text: "Exact membership plans aur latest offers desk par confirm kiye jaate hain — aur aap pehle Free Trial le kar gym aur machines khud dekh sakte hain.",
        actions: [
          { label: "Book Free Trial", href: "./trial.html" },
          { label: "Call " + cfg.phone, href: "tel:" + cfg.phoneClean }
        ]
      };
    }

    // 6. Ladies / women
    if (hasAny(s, ["girl", "girls", "women", "woman", "ladies", "lady", "ladki", "female", "safe"])) {
      return {
        text: "Ji bilkul, ladies ke liye safe aur comfortable workout environment hai. Preferred timing slot confirm karne ke liye desk par call kar sakte hain.",
        actions: [
          { label: "Check Timings", href: "./timings.html" },
          { label: "Call Desk", href: "tel:" + cfg.phoneClean }
        ]
      };
    }

    // 7. Contact / phone / whatsapp
    if (hasAny(s, ["contact", "number", "phone", "call", "whatsapp", "baat", "owner", "manager"])) {
      return {
        text: "Aap seedha Spartan Gym desk par call kar sakte hain: " + cfg.phone + ".",
        actions: [
          { label: "Call Now", href: "tel:" + cfg.phoneClean },
          { label: "Book Trial", href: "./trial.html" }
        ]
      };
    }

    // 8. Programs / equipment / trainer / workout / fitness
    if (hasAny(s, ["gym", "spartan", "workout", "trainer", "training", "cardio", "weight", "muscle", "fat", "loss", "gain", "machine", "equipment", "dumbbell", "program", "programs", "diet", "body", "fitness", "beginner", "space", "floor"])) {
      return {
        text: "Spartan Gym mein strength training, cardio, weight loss aur muscle gain ke liye complete setup aur guidance milta hai. Beginners ke liye bhi proper support hai.",
        actions: [
          { label: "See Programs", href: "./programs.html" },
          { label: "See Gym Floor", href: "./spaces.html" }
        ]
      };
    }

    // 9. About the AI itself
    if (hasAny(s, ["kaun", "kon", "who", "ai", "bot", "agent", "naam", "name", "smart"])) {
      return {
        text: "Main Spartan Gym ka 24/7 AI Assistant hoon — timings, location, programs aur free trial ke liye aapki help karta hoon. Kya jaanna hai?"
      };
    }

    // 10. Genuine off-topic -> witty roast
    var r = roasts[roastIdx % roasts.length];
    roastIdx += 1;
    return { text: r };
  }

  var style = document.createElement("style");
  style.textContent = [
    ".sg-fab{position:fixed;right:14px;bottom:76px;z-index:9999;display:inline-flex;align-items:center;gap:7px;background:#c84b31;color:#fff;border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:11px 16px;font:700 13px/1 system-ui,sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.42);cursor:pointer}",
    ".sg-dot{width:8px;height:8px;border-radius:50%;background:#6ef2a5;box-shadow:0 0 8px #6ef2a5}",
    ".sg-panel{position:fixed;right:14px;bottom:130px;width:min(360px,calc(100vw - 28px));max-height:66vh;display:none;flex-direction:column;background:#161514;color:#f6f3ec;border:1px solid rgba(246,243,236,.18);border-radius:16px;overflow:hidden;z-index:9999;box-shadow:0 20px 48px rgba(0,0,0,.62);font:400 13.5px/1.48 system-ui,sans-serif}",
    ".sg-panel.open{display:flex}",
    ".sg-hd{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:#201e1c;border-bottom:1px solid rgba(246,243,236,.12)}",
    ".sg-hd-title{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px}",
    ".sg-x{background:0;border:0;color:#f6f3ec;font-size:20px;line-height:1;cursor:pointer;padding:2px 6px}",
    ".sg-log{padding:12px;overflow:auto;display:flex;flex-direction:column;gap:9px;flex:1}",
    ".sg-m{padding:10px 12px;border-radius:12px;max-width:88%;white-space:pre-line}",
    ".sg-bot{background:#252320;align-self:flex-start;border-bottom-left-radius:4px}",
    ".sg-usr{background:#c84b31;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}",
    ".sg-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}",
    ".sg-act{display:inline-block;padding:6px 10px;border-radius:8px;background:#f6f3ec;color:#141413;text-decoration:none;font-size:12px;font-weight:700}",
    ".sg-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px}",
    ".sg-chip{background:#23211e;color:#f6f3ec;border:1px solid rgba(246,243,236,.18);border-radius:999px;padding:6px 11px;font-size:12px;cursor:pointer}",
    ".sg-chip:hover{background:#2f2c28}",
    ".sg-form{display:flex;border-top:1px solid rgba(246,243,236,.12)}",
    ".sg-form input{flex:1;background:#10100f;color:#f6f3ec;border:0;padding:12px;font-size:13.5px;outline:none}",
    ".sg-form button{background:#f6f3ec;color:#141413;border:0;padding:0 16px;font-weight:700;cursor:pointer}"
  ].join("");
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "sg-fab";
  btn.innerHTML = '<span class="sg-dot"></span><span>Ask Gym AI</span>';

  var panel = document.createElement("div");
  panel.className = "sg-panel";
  panel.innerHTML =
    '<div class="sg-hd"><div class="sg-hd-title"><span class="sg-dot"></span><span>Spartan Gym Assistant</span></div><button type="button" class="sg-x" aria-label="Close">×</button></div>' +
    '<div class="sg-log"><div class="sg-m sg-bot">Namaste! Main Spartan Gym ka AI Assistant hoon. Timings, fees, location ya free trial — jo bhi jaanna ho, poochiye!</div></div>' +
    '<div class="sg-chips">' +
      '<button type="button" class="sg-chip" data-q="Gym ka timing kya hai?">Timings</button>' +
      '<button type="button" class="sg-chip" data-q="Location kahan hai?">Location</button>' +
      '<button type="button" class="sg-chip" data-q="Fees aur plans kya hai?">Fees &amp; Plans</button>' +
      '<button type="button" class="sg-chip" data-q="Free trial kaise book karein?">Free Trial</button>' +
    '</div>' +
    '<form class="sg-form"><input type="text" placeholder="Type your question..." autocomplete="off" /><button type="submit">Send</button></form>';

  document.body.appendChild(panel);
  document.body.appendChild(btn);

  var log = panel.querySelector(".sg-log");
  var form = panel.querySelector(".sg-form");
  var input = form.querySelector("input");

  function addMsg(res, cls) {
    var d = document.createElement("div");
    d.className = "sg-m " + cls;
    if (typeof res === "string") {
      d.textContent = res;
    } else {
      var p = document.createElement("div");
      p.textContent = res.text;
      d.appendChild(p);
      if (res.actions && res.actions.length) {
        var row = document.createElement("div");
        row.className = "sg-acts";
        res.actions.forEach(function (a) {
          var link = document.createElement("a");
          link.className = "sg-act";
          link.href = a.href;
          link.textContent = a.label;
          row.appendChild(link);
        });
        d.appendChild(row);
      }
    }
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }

  function sendQuery(q) {
    var clean = (q || "").trim();
    if (!clean) return;
    addMsg(clean, "sg-usr");
    setTimeout(function () { addMsg(buildReply(clean), "sg-bot"); }, 180);
  }

  btn.addEventListener("click", function () {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) input.focus();
  });
  panel.querySelector(".sg-x").addEventListener("click", function () {
    panel.classList.remove("open");
  });
  panel.querySelectorAll(".sg-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      sendQuery(chip.getAttribute("data-q"));
    });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value;
    input.value = "";
    sendQuery(q);
  });

  fetch("./data/gym.config.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (d && d.timings) {
      cfg.morning = d.timings.morning || cfg.morning;
      cfg.evening = d.timings.evening || cfg.evening;
    }
    if (d && d.location) cfg.location = d.location;
  }).catch(function () {});
})();
