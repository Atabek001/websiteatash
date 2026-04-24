// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  initTerminal();
  initThreatCards();
  initAttacks();
  initViruses();
  initProtection();
  initChecklist();
  initScrollEffects();
  initNavActiveState();
  animateCounters();
  startThreatLevelCycle();
});

// ===================== TERMINAL =====================
const terminalLines = [
  { text: '$ initializing threat_monitor v4.2.1...', cls: '' },
  { text: '[OK] Network interface eth0 listening', cls: 't-info' },
  { text: '[OK] IDS signatures loaded: 847,293', cls: 't-info' },
  { text: '[WARN] 3 suspicious IPs blocked (last hour)', cls: 't-warn' },
  { text: '[SCAN] Port scan from 185.220.101.xx', cls: 't-warn' },
  { text: '[OK] Firewall rules updated', cls: 't-info' },
  { text: '[ALERT] SQL injection attempt blocked', cls: 't-error' },
  { text: '  → Source: 45.142.212.100', cls: 't-error' },
  { text: '  → Target: /api/login?id=1 OR 1=1--', cls: 't-error' },
  { text: '[OK] Request blocked by WAF rule #4471', cls: 't-info' },
  { text: '[SCAN] Analysing 12,847 packets/sec...', cls: '' },
  { text: '[OK] All systems nominal. Monitoring active.', cls: 't-info' },
  { text: '$ █', cls: 'cursor' },
];

function initTerminal() {
  const output = document.getElementById('terminal-output');
  let idx = 0;
  function addLine() {
    if (idx >= terminalLines.length) return;
    const { text, cls } = terminalLines[idx];
    const div = document.createElement('div');
    div.className = 't-line' + (cls ? ' ' + cls : '');
    div.textContent = text;
    div.style.animationDelay = `${idx * 0.08}s`;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
    idx++;
    setTimeout(addLine, 120 + Math.random() * 80);
  }
  setTimeout(addLine, 600);
}

// ===================== THREAT CARDS =====================
function initThreatCards() {
  const grid = document.getElementById('threat-cards');
  const sevLabels = { critical: 'Критичный', high: 'Высокий', medium: 'Средний', low: 'Низкий' };
  THREATS.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'threat-card reveal';
    card.style.setProperty('--card-accent', t.accentColor);
    card.style.transitionDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <div class="card-icon">${t.icon}</div>
      <div class="card-title">${t.title}</div>
      <div class="card-desc">${t.desc}</div>
      <span class="card-severity sev-${t.severity}">▲ ${sevLabels[t.severity]}</span>
    `;
    grid.appendChild(card);
  });
}

// ===================== ATTACKS =====================
function initAttacks() {
  const container = document.getElementById('attacks-container');
  ATTACKS.forEach((a, i) => {
    const item = document.createElement('div');
    item.className = 'attack-item reveal';
    item.style.transitionDelay = `${i * 0.08}s`;

    const numStr = String(i + 1).padStart(2, '0');
    const signsHTML = a.signs.map(s => `<li>${s}</li>`).join('');
    const protHTML = a.protect.map(p => `<li>${p}</li>`).join('');

    item.innerHTML = `
      <div class="attack-header">
        <div class="attack-title-wrap">
          <span class="attack-num">${numStr}</span>
          <span class="attack-name">${a.name}</span>
          <span class="attack-tag" style="background:${a.tagColor}22; color:${a.tagColor}; border:1px solid ${a.tagColor}55">${a.tag}</span>
        </div>
        <span class="attack-chevron">▼</span>
      </div>
      <div class="attack-body">
        <div>
          <div class="attack-section-title">Как работает</div>
          <p class="attack-text">${a.how}</p>
        </div>
        <div>
          <div class="attack-section-title">Признаки атаки</div>
          <ul class="signs-list">${signsHTML}</ul>
        </div>
        <div>
          <div class="attack-section-title">Методы защиты</div>
          <ul class="protect-list">${protHTML}</ul>
        </div>
        <div>
          <div class="attack-section-title">Пример кода</div>
          <pre class="code-example">${a.code}</pre>
        </div>
      </div>
    `;

    item.querySelector('.attack-header').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.attack-item.open').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });

    container.appendChild(item);
  });
}

// ===================== VIRUSES =====================
function initViruses() {
  const grid = document.getElementById('virus-grid');
  VIRUSES.forEach((v, i) => {
    const card = document.createElement('div');
    card.className = 'virus-card reveal';
    card.style.transitionDelay = `${i * 0.08}s`;
    const signsHTML = v.signs.map(s => `<div class="virus-sign">${s}</div>`).join('');
    card.innerHTML = `
      <div class="virus-icon">${v.icon}</div>
      <div class="virus-name">${v.name}</div>
      <div class="virus-type">${v.type}</div>
      <div class="virus-desc">${v.desc}</div>
      <div class="virus-signs-title">⚠ Признаки заражения</div>
      ${signsHTML}
      <div class="virus-protect">${v.protect}</div>
    `;
    grid.appendChild(card);
  });
}

// ===================== PROTECTION =====================
function initProtection() {
  const grid = document.getElementById('protection-grid');
  PROTECTIONS.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'prot-card reveal';
    card.style.transitionDelay = `${i * 0.07}s`;
    const itemsHTML = p.items.map(it => `
      <div class="prot-item">
        <span class="prot-check">✓</span>
        <span class="prot-text">${it}</span>
      </div>
    `).join('');
    card.innerHTML = `
      <div class="prot-icon">${p.icon}</div>
      <div class="prot-title">${p.title}</div>
      ${itemsHTML}
    `;
    grid.appendChild(card);
  });
}

// ===================== CHECKLIST =====================
let checkedItems = new Set();

function initChecklist() {
  const list = document.getElementById('checklist-items');
  document.getElementById('check-total').textContent = CHECKLIST.length;

  CHECKLIST.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'check-item reveal';
    el.style.transitionDelay = `${i * 0.04}s`;
    el.innerHTML = `
      <div class="check-box" id="box-${i}"></div>
      <div class="check-content">
        <div class="check-cat">${item.cat}</div>
        <div class="check-title">${item.title}</div>
        <div class="check-desc">${item.desc}</div>
      </div>
    `;
    el.addEventListener('click', () => toggleCheck(i, el));
    list.appendChild(el);
  });
}

function toggleCheck(i, el) {
  if (checkedItems.has(i)) {
    checkedItems.delete(i);
    el.classList.remove('done');
    el.querySelector('.check-box').textContent = '';
  } else {
    checkedItems.add(i);
    el.classList.add('done');
    el.querySelector('.check-box').textContent = '✓';
  }
  updateProgress();
}

function updateProgress() {
  const total = CHECKLIST.length;
  const done = checkedItems.size;
  const pct = Math.round((done / total) * 100);

  document.getElementById('check-score').textContent = done;
  document.getElementById('progress-fill').style.width = pct + '%';

  let label = 'Начните проверку';
  if (pct === 100) label = '🏆 ОТЛИЧНО! Ваша система хорошо защищена';
  else if (pct >= 75) label = '✅ Хорошая защита — продолжайте!';
  else if (pct >= 50) label = '⚡ Неплохо, но есть что улучшить';
  else if (pct >= 25) label = '⚠️ Требуется серьёзная работа над безопасностью';
  else if (pct > 0)   label = '🔴 Ваша система крайне уязвима';
  document.getElementById('progress-label').textContent = label;
}

// ===================== SCROLL EFFECTS =====================
function initScrollEffects() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  // Observe after small delay to allow DOM to populate
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }, 100);
}

// ===================== COUNTER ANIMATION =====================
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 1800;
    const start = performance.now();
    function update(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target);
      if (t < 1) requestAnimationFrame(update);
    }
    setTimeout(() => requestAnimationFrame(update), 400);
  });
}

// ===================== NAV ACTIVE STATE =====================
function initNavActiveState() {
  const sections = ['threats', 'attacks', 'viruses', 'protection', 'checklist'];
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`.nav-link[data-section="${e.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

// ===================== THREAT LEVEL CYCLE =====================
function startThreatLevelCycle() {
  const levels = [
    { label: 'НИЗКИЙ', cls: 'level-low' },
    { label: 'СРЕДНИЙ', cls: 'level-med' },
    { label: 'ВЫСОКИЙ', cls: 'level-high' },
    { label: 'КРИТИЧНЫЙ', cls: 'level-high' },
  ];
  const el = document.getElementById('threat-level');
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % levels.length;
    el.className = levels[idx].cls;
    el.textContent = levels[idx].label;
  }, 4000);
}
