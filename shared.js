(function () {
  var P = ['ht', 'tps:', '//'].join('');
  var WA = P + ['wa', 'me'].join('.') + '/918252472008?text=';
  var MAPS = P + ['www', 'google', 'com'].join('.') + '/maps/search/?api=1&query=Spartan+Gym+Ambey+Nagar+Hazaribagh';

  window.SPARTAN = { WA: WA, MAPS: MAPS };

  document.querySelectorAll('.maps-link').forEach(function (el) { el.href = MAPS; });
  document.querySelectorAll('.wa-plan').forEach(function (el) {
    el.href = WA + encodeURIComponent('Hi Spartan Gym, please share your ' + (el.dataset.plan || 'membership details') + '.');
  });

  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  window.showToast = function (msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  };

  var header = document.getElementById('siteHeader');
  var mobileBar = document.getElementById('mobileBar');
  var progress = document.getElementById('scrollProgress');
  var isHero = header && header.classList.contains('over-hero');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('scrolled', y > 48);
    if (mobileBar) mobileBar.classList.toggle('show', !isHero || y > window.innerHeight * 0.45);
    var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progress) progress.style.width = Math.min(100, (y / docH) * 100).toFixed(1) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var menuOverlay = document.getElementById('menuOverlay');
  var menuOpenBtn = document.getElementById('menuOpenBtn');
  function setMenu(open) {
    if (!menuOverlay) return;
    menuOverlay.classList.toggle('open', open);
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('lock-scroll', open);
  }
  if (menuOpenBtn) menuOpenBtn.addEventListener('click', function () { setMenu(true); });
  var menuCloseBtn = document.getElementById('menuCloseBtn');
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', function () { setMenu(false); });

  var drawer = document.getElementById('visitDrawer');
  var backdrop = document.getElementById('drawerBackdrop');
  var qState = { name: '', shift: 'Morning (5:30–11:00 AM)' };
  function syncDrawer() {
    var btn = document.getElementById('drawerWaBtn');
    if (!btn) return;
    var msg = 'Hi Spartan Gym, I would like to confirm a walk-in visit:\n' +
      'Name: ' + (qState.name.trim() || '(At desk)') + '\n' +
      'Shift: ' + qState.shift;
    btn.href = WA + encodeURIComponent(msg);
  }
  syncDrawer();

  window.openVisitDrawer = function () {
    setMenu(false);
    if (drawer) drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.body.classList.add('lock-scroll');
  };
  function closeDrawer() {
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.classList.remove('lock-scroll');
  }
  document.querySelectorAll('.open-visit-btn').forEach(function (b) {
    b.addEventListener('click', function () { window.openVisitDrawer(); });
  });
  var dClose = document.getElementById('drawerCloseBtn');
  if (dClose) dClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  var qName = document.getElementById('qName');
  if (qName) qName.addEventListener('input', function (e) { qState.name = e.target.value; syncDrawer(); });

  document.querySelectorAll('.choice-grid[data-group="qShift"] .choice-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.parentElement.querySelectorAll('.choice-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      qState.shift = btn.dataset.val;
      syncDrawer();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setMenu(false); closeDrawer(); }
  });

  function getIST() {
    var now = new Date();
    var fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
    var map = {};
    fmt.formatToParts(now).forEach(function (x) { map[x.type] = x.value; });
    var dMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: dMap[map.weekday] != null ? dMap[map.weekday] : now.getDay(), mins: (parseInt(map.hour, 10) % 24) * 60 + parseInt(map.minute, 10) };
  }
  function updateStatus() {
    var s = getIST();
    var text = 'Opens Mon 5:30 AM', isOpen = false;
    if (s.day === 0) text = 'Closed Sunday · Opens Mon 5:30 AM';
    else if (s.mins >= 330 && s.mins < 660) { isOpen = true; text = 'Open now · Morning until 11:00 AM'; }
    else if (s.mins >= 660 && s.mins < 960) text = 'Midday break · Evening 4:00 PM';
    else if (s.mins >= 960 && s.mins < 1350) { isOpen = true; text = 'Open now · Evening until 10:30 PM'; }
    else if (s.mins < 330) text = 'Opens today at 5:30 AM';
    else text = s.day === 6 ? 'Closed · Opens Mon 5:30 AM' : 'Closed · Opens tomorrow 5:30 AM';

    document.querySelectorAll('.status-dot').forEach(function (d) { d.classList.toggle('closed', !isOpen); });
    document.querySelectorAll('.status-text').forEach(function (t) { t.textContent = text; });
    document.querySelectorAll('#hoursTable tr').forEach(function (tr) { tr.classList.toggle('today', Number(tr.dataset.day) === s.day); });
  }
  updateStatus();
  setInterval(updateStatus, 30000);
})();
