// ===== SIDEBAR TOGGLE =====
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');
const backdrop = document.getElementById('sidebarBackdrop');

function openSidebar() {
    sidebar.classList.add('open');
    backdrop.classList.add('active');
}

function closeSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
}

menuToggle.addEventListener('click', function () {
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
});

backdrop.addEventListener('click', closeSidebar);

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        closeSidebar();
    }
});

window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
        closeSidebar();
    }
});

    // ===== LIVE FEED =====
    const liveUsers = [
      { name: 'Andrea López', action: 'Haciendo peso muerto — 120kg PR 🔥', time: 'Ahora', in: true, color: '#F5A623' },
      { name: 'Marco Ruiz', action: 'Cardio HIIT — 25 min', time: 'Hace 2m', in: true, color: '#22C55E' },
      { name: 'Sofia Herrera', action: 'Clase de Yoga Flow', time: 'Hace 5m', in: true, color: '#A855F7' },
      { name: 'Carlos Mendoza', action: 'Press banca — 4×10 @ 90kg', time: 'Hace 8m', in: true, color: '#3B82F6' },
      { name: 'Valentina Torres', action: 'Pierna completa — Sentadilla 80kg', time: 'Hace 12m', in: true, color: '#06B6D4' },
      { name: 'Diego Ramírez', action: 'Espalda — Dominadas lastradas +20kg', time: 'Hace 15m', in: true, color: '#F5A623' },
      { name: 'Fernanda García', action: 'Calentamiento zona funcional', time: 'Hace 18m', in: true, color: '#22C55E' },
      { name: 'Roberto Sánchez', action: 'Salió del gym', time: 'Hace 22m', in: false, color: '#888' },
      { name: 'Paula Martínez', action: 'Check-in completado', time: 'Hace 25m', in: true, color: '#A855F7' },
      { name: 'Javier Ortiz', action: 'Salió del gym — 1h 45m sesión', time: 'Hace 30m', in: false, color: '#3B82F6' },
    ];
    document.getElementById('liveFeed').innerHTML = liveUsers.map(u => `
  <div class="feed-item">
    <div class="feed-status ${u.in ? 'in' : 'out'}"></div>
    <div class="feed-avatar" style="background:${u.color}">${u.name.split(' ').map(w => w[0]).join('')}</div>
    <div class="feed-info">
      <div class="feed-name">${u.name}</div>
      <div class="feed-action">${u.action}</div>
    </div>
    <div class="feed-time">${u.time}</div>
  </div>
`).join('');

    // ===== WEEKLY CHART =====
    const weekData = [{ d: 'Lun', v: 42 }, { d: 'Mar', v: 38 }, { d: 'Mié', v: 51 }, { d: 'Jue', v: 45 }, { d: 'Vie', v: 56 }, { d: 'Sáb', v: 63 }, { d: 'Dom', v: 28 }];
    const maxV = Math.max(...weekData.map(d => d.v));
    document.getElementById('weekChart').innerHTML = weekData.map(d => `
  <div class="chart-bar-wrap">
    <div class="chart-bar" style="height:${(d.v / maxV) * 100}%" data-val="${d.v}"></div>
    <span class="chart-day">${d.d}</span>
  </div>
`).join('');

    // ===== ATHLETES TABLE =====
    const athletes = [
      { name: 'Andrea López', plan: 'Olympus', obj: 'Definición', adh: 96, trend: 'up', pr: 'Peso muerto 120kg', color: '#F5A623' },
      { name: 'Carlos Mendoza', plan: 'Olympus', obj: 'Volumen', adh: 89, trend: 'up', pr: 'Press banca 100kg', color: '#3B82F6' },
      { name: 'Marco Ruiz', plan: 'Titan', obj: 'Rendimiento', adh: 82, trend: 'up', pr: 'Sentadilla 140kg', color: '#22C55E' },
      { name: 'Valentina Torres', plan: 'Titan', obj: 'Recomposición', adh: 91, trend: 'up', pr: 'Hip thrust 120kg', color: '#06B6D4' },
      { name: 'Sofia Herrera', plan: 'Warrior', obj: 'Tonificación', adh: 75, trend: 'down', pr: 'Dominadas ×8', color: '#A855F7' },
      { name: 'Diego Ramírez', plan: 'Olympus', obj: 'Fuerza', adh: 94, trend: 'up', pr: 'Peso muerto 180kg', color: '#F5A623' },
      { name: 'Fernanda García', plan: 'Titan', obj: 'Definición', adh: 88, trend: 'up', pr: 'Sentadilla 90kg', color: '#22C55E' },
    ];
    const planColors = { Olympus: 'gold', Titan: 'blue', Warrior: 'purple' };
    const trendColors = { up: 'green', down: 'red' };
    document.getElementById('athTable').innerHTML = `
  <thead><tr><th>Atleta</th><th>Plan</th><th>Objetivo</th><th>Adherencia</th><th>Último PR</th><th>Tendencia</th></tr></thead>
  <tbody>${athletes.map(a => `
    <tr>
      <td><div class="ath-user"><div class="ath-av" style="background:${a.color}">${a.name.split(' ').map(w => w[0]).join('')}</div><div><div class="ath-name">${a.name}</div></div></div></td>
      <td><span class="tag-pill tag-${planColors[a.plan]}">${a.plan}</span></td>
      <td style="font-size:12px;color:var(--t2)">${a.obj}</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="progress-bar ath-adherence-bar"><div class="progress-fill ${a.adh > 85 ? 'gold' : 'red'}" style="width:${a.adh}%"></div></div>
          <span style="font-size:12px;font-weight:700;color:${a.adh > 85 ? 'var(--gold)' : 'var(--red)'}">${a.adh}%</span>
        </div>
      </td>
      <td style="font-size:12px;color:var(--t2)">${a.pr}</td>
      <td><span class="tag-pill tag-${trendColors[a.trend]}">${a.trend === 'up' ? '↑ Subiendo' : '↓ Bajando'}</span></td>
    </tr>
  `).join('')}</tbody>
`;

    // ===== LEADERBOARD =====
    const leaders = [
      { name: 'Diego Ramírez', stat: '32 PRs · 98% asistencia', val: '985', color: '#F5A623' },
      { name: 'Andrea López', stat: '28 PRs · 96% asistencia', val: '940', color: '#F5A623' },
      { name: 'Carlos Mendoza', stat: '24 PRs · 89% asistencia', val: '875', color: '#3B82F6' },
      { name: 'Valentina Torres', stat: '22 PRs · 91% asistencia', val: '830', color: '#06B6D4' },
      { name: 'Marco Ruiz', stat: '20 PRs · 82% asistencia', val: '790', color: '#22C55E' },
      { name: 'Fernanda García', stat: '18 PRs · 88% asistencia', val: '745', color: '#22C55E' },
      { name: 'Sofia Herrera', stat: '12 PRs · 75% asistencia', val: '620', color: '#A855F7' },
    ];
    document.getElementById('leaderboard').innerHTML = leaders.map((l, i) => `
  <div class="leader-item">
    <div class="leader-rank">${i + 1}</div>
    <div class="leader-av" style="background:${l.color}">${l.name.split(' ').map(w => w[0]).join('')}</div>
    <div class="leader-info"><div class="leader-name">${l.name}</div><div class="leader-stat">${l.stat}</div></div>
    <div class="leader-val">${l.val}</div>
  </div>
`).join('');

    // ===== BODY MEASUREMENTS =====
    const measures = [
      { label: 'Peso', val: '82.1', unit: 'kg', change: '+2.3kg', pos: true },
      { label: 'Grasa', val: '15.3', unit: '%', change: '-1.8%', pos: false },
      { label: 'Músculo', val: '38.2', unit: 'kg', change: '+3.1kg', pos: true },
      { label: 'Pecho', val: '104', unit: 'cm', change: '+3cm', pos: true },
      { label: 'Brazo', val: '38.5', unit: 'cm', change: '+2cm', pos: true },
      { label: 'Cintura', val: '81', unit: 'cm', change: '-3cm', pos: false },
      { label: 'Pierna', val: '62', unit: 'cm', change: '+2.5cm', pos: true },
      { label: 'IMC', val: '24.8', unit: '', change: '+0.7', pos: true },
      { label: 'Agua', val: '58.2', unit: '%', change: '+1.2%', pos: true },
    ];
    document.getElementById('measurements').innerHTML = measures.map(m => `
  <div class="measure-item">
    <div class="measure-val">${m.val}<span style="font-size:12px;color:var(--t3);font-family:Outfit">${m.unit}</span></div>
    <div class="measure-label">${m.label}</div>
    <div class="measure-change ${m.pos ? 'pos' : 'neg'}">${m.change}</div>
  </div>
`).join('');

    // ===== SCHEDULE =====
    const schedule = [
      { time: '6:00', title: 'Apertura y check del equipo', sub: 'Setup diario', count: null },
      { time: '7:00', title: 'Clase HIIT Quema Total', sub: 'Nivel intermedio-avanzado', count: '18/20' },
      { time: '9:00', title: 'Sesión personal — Andrea López', sub: 'Día de espalda · Semana 8', count: '1:1' },
      { time: '10:30', title: 'Sesión personal — Carlos Mendoza', sub: 'Día de pierna · Semana 12', count: '1:1' },
      { time: '12:00', title: 'Clase Funcional', sub: 'Nivel todos', count: '12/25' },
      { time: '14:00', title: 'Mediciones corporales (3 atletas)', sub: 'Andrea, Marco, Valentina', count: '3' },
      { time: '16:00', title: 'Clase Powerlifting', sub: 'Técnica de sentadilla', count: '8/12' },
      { time: '18:00', title: 'Sesión grupal — Plan Olympus', sub: 'Entrenamiento de hombro + core', count: '6' },
      { time: '20:00', title: 'Revisión de planes semanales', sub: 'Preparar próxima semana', count: null },
    ];
    document.getElementById('schedule').innerHTML = schedule.map(s => `
  <div class="sched-item">
    <div class="sched-time">${s.time}</div>
    <div class="sched-info"><div class="sched-title">${s.title}</div><div class="sched-sub">${s.sub}</div></div>
    ${s.count ? `<div class="sched-count">${s.count}</div>` : ''}
  </div>
`).join('');

    // ===== LIVE UPDATE SIMULATION =====
    const randomNames = ['Luis Pérez', 'Ana Moreno', 'Pedro Vega', 'Karla Díaz', 'Tomás Reyes', 'Natalia Cruz', 'Iván Silva', 'Camila Rojo'];
    const randomActions = ['Check-in completado', 'Entró a zona de pesas', 'Inició cardio', 'Clase de spinning', 'Entrenamiento funcional', 'Zona de estiramientos'];
    const randomColors = ['#F5A623', '#22C55E', '#3B82F6', '#A855F7', '#06B6D4'];

    setInterval(() => {
      const feed = document.getElementById('liveFeed');
      const name = randomNames[Math.floor(Math.random() * randomNames.length)];
      const action = randomActions[Math.floor(Math.random() * randomActions.length)];
      const color = randomColors[Math.floor(Math.random() * randomColors.length)];
      const initials = name.split(' ').map(w => w[0]).join('');

      const newItem = document.createElement('div');
      newItem.className = 'feed-item';
      newItem.innerHTML = `
    <div class="feed-status in"></div>
    <div class="feed-avatar" style="background:${color}">${initials}</div>
    <div class="feed-info"><div class="feed-name">${name}</div><div class="feed-action">${action}</div></div>
    <div class="feed-time">Ahora</div>
  `;
      feed.insertBefore(newItem, feed.firstChild);

      // Update live count
      const liveEl = document.querySelector('.live-dot');
      const currentCount = parseInt(liveEl.textContent.match(/\d+/)[0]);
      const newCount = currentCount + (Math.random() > 0.4 ? 1 : -1);
      liveEl.textContent = `EN VIVO — ${Math.max(20, newCount)} en gym`;
    }, 8000);