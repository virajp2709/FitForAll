// FitForAll Design System Showcase — Interactive Controls

const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

// Copy Color Hex Swatches
document.querySelectorAll('.swatch').forEach((el) => {
  el.addEventListener('click', async () => {
    const hex = el.dataset.copy;
    try { await navigator.clipboard.writeText(hex); } catch {}
    showToast(`Copied ${hex}`);
  });
});

// Generic Toast Buttons
document.querySelectorAll('[data-toast]').forEach((btn) => {
  btn.addEventListener('click', () => showToast(btn.dataset.toast));
});

// Sidebar active link highlighting
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  },
  { rootMargin: '-25% 0px -65% 0px' }
);
sections.forEach((s) => observer.observe(s));

// Step 3: Interactive Onboarding Wizard
let obStep = 1;
let obGoal = 'Hypertrophy';
const obEquip = new Set(['Barbell', 'Dumbbells']);
const obGoals = ['Strength', 'Hypertrophy', 'Fat Loss', 'General Health'];
const obGear = ['Barbell', 'Dumbbells', 'Kettlebells', 'Bodyweight'];

function renderOnboarding() {
  const content = document.getElementById('obContent');
  document.getElementById('obLabel').textContent = `Step ${obStep} of 3`;
  const pct = obStep === 1 ? 33 : obStep === 2 ? 66 : 100;
  document.getElementById('obPct').textContent = `${pct}%`;
  document.getElementById('obBar').style.width = `${pct}%`;
  document.getElementById('obBack').disabled = obStep === 1;
  document.getElementById('obNext').textContent = obStep === 3 ? 'Go to Dashboard' : 'Continue';

  if (obStep === 1) {
    content.innerHTML = `<h3 style="font-size:1.15rem; margin-bottom:2px;">What's your primary goal?</h3>` +
      obGoals.map((g) => `<div class="select-card ${obGoal === g ? 'selected' : ''}" data-goal="${g}"><span>${g}</span><span class="${obGoal === g ? 'emerald' : 'muted'}">${obGoal === g ? '●' : '○'}</span></div>`).join('');
    content.querySelectorAll('[data-goal]').forEach((card) => card.addEventListener('click', () => {
      obGoal = card.dataset.goal; renderOnboarding();
    }));
  } else if (obStep === 2) {
    content.innerHTML = `<h3 style="font-size:1.15rem; margin-bottom:2px;">Select your equipment</h3>` +
      obGear.map((e) => `<div class="select-card ${obEquip.has(e) ? 'selected' : ''}" data-gear="${e}"><span>${e}</span><span class="${obEquip.has(e) ? 'emerald' : 'muted'}">${obEquip.has(e) ? '☑' : '☐'}</span></div>`).join('');
    content.querySelectorAll('[data-gear]').forEach((card) => card.addEventListener('click', () => {
      const g = card.dataset.gear;
      obEquip.has(g) ? obEquip.delete(g) : obEquip.add(g);
      renderOnboarding();
    }));
  } else {
    content.innerHTML = `<div style="text-align:center; padding:34px 12px;">
      <div style="width:68px; height:68px; margin:0 auto 14px; border-radius:50%; background:rgba(0,217,165,0.16); border:2px solid #00D9A5; display:flex; align-items:center; justify-content:center; font-size:2rem; color:#00D9A5;">✓</div>
      <h3 style="font-size:1.3rem;">You're all set!</h3>
      <p class="muted" style="font-size:0.86rem; margin:8px 0 14px;">Goal: <strong style="color:#fff;">${obGoal}</strong><br/>Equipment: ${Array.from(obEquip).join(', ') || 'Bodyweight'}</p>
      <span class="chip chip-emerald">100% Free Forever</span>
    </div>`;
  }
}
document.getElementById('obBack').addEventListener('click', () => { if (obStep > 1) { obStep--; renderOnboarding(); } });
document.getElementById('obNext').addEventListener('click', () => {
  if (obStep < 3) { obStep++; renderOnboarding(); } else { showToast('Ready to start logging!'); }
});
document.querySelectorAll('[data-ob-jump]').forEach((b) => b.addEventListener('click', () => {
  obStep = Number(b.dataset.obJump); renderOnboarding();
}));
renderOnboarding();

// Step 5: Live Workout Logger Interactive Steppers
let weight = 80, reps = 8, rpe = 8.0, setNum = 2;
const updateLoggerUI = () => {
  document.getElementById('valWeight').textContent = weight % 1 === 0 ? weight : weight.toFixed(1);
  document.getElementById('valReps').textContent = reps;
  document.getElementById('valRpe').textContent = rpe.toFixed(1);
  document.getElementById('loggerProgress').textContent = `Set ${setNum} of 12`;
};
document.querySelectorAll('[data-step]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const [key, deltaStr] = btn.dataset.step.split(':');
    const d = Number(deltaStr);
    if (key === 'weight') weight = Math.max(0, weight + d);
    if (key === 'reps') reps = Math.max(1, reps + d);
    if (key === 'rpe') rpe = Math.min(10, Math.max(5, rpe + d));
    updateLoggerUI();
  });
});
document.getElementById('finishSetBtn').addEventListener('click', () => {
  const hist = document.getElementById('setHistory');
  const row = document.createElement('div');
  row.className = 'set-row';
  row.innerHTML = `<span class="mono muted">Set ${setNum}</span><span class="mono" style="color:#fff;">${weight} kg × ${reps} · RPE ${rpe.toFixed(1)}</span><span class="emerald">✓</span>`;
  hist.appendChild(row);
  setNum = Math.min(12, setNum + 1);
  updateLoggerUI();
  showToast('Set logged offline · queued for sync');
});

// Step 6: Exercise Library Filter + Search
const exercises = [
  { name: 'Barbell Bench Press', muscle: 'Chest', eq: 'Barbell', diff: 'Intermediate' },
  { name: 'Back Squat', muscle: 'Legs', eq: 'Barbell', diff: 'Intermediate' },
  { name: 'Romanian Deadlift', muscle: 'Back', eq: 'Barbell', diff: 'Intermediate' },
  { name: 'Incline DB Press', muscle: 'Chest', eq: 'Dumbbells', diff: 'Beginner' },
  { name: 'Weighted Pull-Up', muscle: 'Back', eq: 'Bodyweight', diff: 'Advanced' },
  { name: 'Bulgarian Split Squat', muscle: 'Legs', eq: 'Dumbbells', diff: 'Intermediate' },
];
let activeFilter = 'All';
function renderExercises() {
  const q = document.getElementById('exSearch').value.trim().toLowerCase();
  const list = exercises.filter((e) => {
    const matchF = activeFilter === 'All' || e.muscle === activeFilter || e.eq === activeFilter;
    const matchQ = !q || e.name.toLowerCase().includes(q) || e.muscle.toLowerCase().includes(q);
    return matchF && matchQ;
  });
  document.getElementById('exGrid').innerHTML = list.length
    ? list.map((e) => `
      <div class="card">
        <div class="ex-thumb"><div class="play-badge">▶</div></div>
        <h4 style="margin-bottom:6px;">${e.name}</h4>
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
          <span class="chip chip-emerald">${e.muscle}</span>
          <span class="chip">${e.eq}</span>
          <span class="chip chip-indigo">${e.diff}</span>
        </div>
        <button class="btn btn-ghost btn-sm" type="button" style="width:100%;" onclick="showToast('Added ${e.name} to program')">Add to Program</button>
      </div>`).join('')
    : `<div class="card" style="grid-column:1/-1; text-align:center;"><img src="../assets/svg/empty-no-programs.svg" alt="" style="width:120px; margin:0 auto 8px; display:block;" /><h4>No matching exercises</h4></div>`;
}
document.getElementById('exSearch').addEventListener('input', renderExercises);
document.querySelectorAll('#exFilters [data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll('#exFilters .chip-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderExercises();
  });
});
renderExercises();

// Step 7: Muscle Map Toggle
const mapImg = document.getElementById('muscleMapImg');
document.getElementById('mapFrontBtn').addEventListener('click', (e) => {
  mapImg.src = '../assets/svg/muscle-map-front.svg';
  e.target.classList.add('active');
  document.getElementById('mapBackBtn').classList.remove('active');
});
document.getElementById('mapBackBtn').addEventListener('click', (e) => {
  mapImg.src = '../assets/svg/muscle-map-back.svg';
  e.target.classList.add('active');
  document.getElementById('mapFrontBtn').classList.remove('active');
});

// Step 8: Program Builder toggles
const visBtn = document.getElementById('visBtn');
visBtn.addEventListener('click', () => {
  const isPub = visBtn.textContent.includes('Public');
  visBtn.textContent = isPub ? 'Private Program' : 'Public Program';
  visBtn.classList.toggle('active', !isPub);
});
document.getElementById('saveProgramBtn').addEventListener('click', () => showToast('Program saved to Supabase!'));

// Step 9: Progress SVG Line Chart
const seriesData = {
  volume: { title: '90-Day Training Volume (kg)', pts: [18200, 19800, 21100, 20400, 22600, 23900, 24680, 26100] },
  weight: { title: 'Estimated 1RM — Bench Press (kg)', pts: [85, 87.5, 87.5, 90, 92.5, 92.5, 95, 97.5] },
  reps: { title: 'Total Working Reps per Week', pts: [168, 174, 182, 176, 190, 198, 204, 216] },
};
function renderChart(key) {
  const { title, pts } = seriesData[key];
  document.getElementById('chartTitle').textContent = title;
  const svg = document.getElementById('progressChart');
  const min = Math.min(...pts) * 0.94, max = Math.max(...pts) * 1.04;
  const xStep = 660 / (pts.length - 1);
  const coords = pts.map((v, i) => [56 + i * xStep, 184 - ((v - min) / (max - min)) * 144]);
  const lineD = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L${coords[coords.length - 1][0]},190 L${coords[0][0]},190 Z`;
  svg.innerHTML = `
    <defs><linearGradient id="cGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#00D9A5" stop-opacity="0.28"/><stop offset="100%" stop-color="#00D9A5" stop-opacity="0"/></linearGradient></defs>
    <g stroke="#1E293B" stroke-width="1">
      <line x1="48" y1="40" x2="728" y2="40"/><line x1="48" y1="90" x2="728" y2="90"/><line x1="48" y1="140" x2="728" y2="140"/><line x1="48" y1="190" x2="728" y2="190"/>
    </g>
    <path d="${areaD}" fill="url(#cGrad)"/>
    <path d="${lineD}" fill="none" stroke="#00D9A5" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${coords.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="#0B0F19" stroke="#00D9A5" stroke-width="2.5"/><text x="${x}" y="210" text-anchor="middle" fill="#64748B" font-family="JetBrains Mono, monospace" font-size="11">W${i + 1}</text>`).join('')}
  `;
}
document.querySelectorAll('#chartToggle [data-metric]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#chartToggle .chip-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderChart(btn.dataset.metric);
  });
});
renderChart('volume');

// Step 10: Squad Join Toggle
document.querySelectorAll('[data-join]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const joined = btn.textContent === 'Joined';
    btn.textContent = joined ? 'Join' : 'Joined';
    btn.classList.toggle('btn-primary', joined);
    btn.classList.toggle('btn-ghost', !joined);
    showToast(joined ? 'Left squad' : 'Joined 5AM Barbell Club!');
  });
});

// Step 11: Theme Toggle Preview
document.querySelectorAll('#themeToggle [data-theme]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#themeToggle .chip-btn').forEach((b) => b.classList.toggle('active', b === btn));
    document.getElementById('profilePreview').classList.toggle('light-mode', btn.dataset.theme === 'light');
    showToast(`Theme preview: ${btn.dataset.theme}`);
  });
});

// Step 13: PWA Maskable Preview Shape
document.querySelectorAll('#maskToggle [data-mask]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#maskToggle .chip-btn').forEach((b) => b.classList.toggle('active', b === btn));
    const frame = document.getElementById('maskPreview');
    frame.className = `mask-frame ${btn.dataset.mask}`;
  });
});
