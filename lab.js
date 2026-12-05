/* ==========================================================================
   ASTRALIS v3.0 — Space Lab, Simulators, Sky Map, Planetary Lander & Offline Tools
   RAZA STUDIOS · Raza Ansari
   ========================================================================== */

window.AstralisLab = (function () {
  const H = () => window.AstralisHaptics;
  const S = () => window.AstralisSensors;

  // Accurate NASA gravity (m/s²) & orbital period (Earth years) for all 12 worlds
  const LAB_WORLDS = [
    { id: 'mercury', name: 'Mercury', g: 3.7, year: 0.241, dia: 4879, distKm: 91700000 },
    { id: 'venus', name: 'Venus', g: 8.9, year: 0.615, dia: 12104, distKm: 41400000 },
    { id: 'earth', name: 'Earth', g: 9.8, year: 1.0, dia: 12756, distKm: 0 },
    { id: 'mars', name: 'Mars', g: 3.7, year: 1.881, dia: 6792, distKm: 78300000 },
    { id: 'jupiter', name: 'Jupiter', g: 23.1, year: 11.86, dia: 142984, distKm: 628700000 },
    { id: 'saturn', name: 'Saturn', g: 9.0, year: 29.45, dia: 120536, distKm: 1275000000 },
    { id: 'uranus', name: 'Uranus', g: 8.7, year: 83.75, dia: 51118, distKm: 2724000000 },
    { id: 'neptune', name: 'Neptune', g: 11.0, year: 163.7, dia: 49528, distKm: 4351000000 },
    { id: 'pluto', name: 'Pluto', g: 0.6, year: 247.9, dia: 2376, distKm: 5750000000 },
    { id: 'europa', name: 'Europa', g: 1.31, year: 11.86, dia: 3122, distKm: 628700000 },
    { id: 'titan', name: 'Titan', g: 1.35, year: 29.45, dia: 5150, distKm: 1275000000 },
    { id: 'enceladus', name: 'Enceladus', g: 0.113, year: 29.45, dia: 504, distKm: 1275000000 }
  ];

  const SCALE_STOPS = [
    { name: 'Human Explorer', size: '1.7 m', note: 'Reference biological scale on Earth.' },
    { name: 'International Space Station', size: '109 m', note: 'Largest human-made modular orbital habitat in LEO.' },
    { name: 'Enceladus', size: '504 km', note: 'Reflective cryovolcanic ocean moon of Saturn.' },
    { name: 'Earth’s Moon', size: '3,475 km', note: 'Stabilizes Earth’s axial tilt and drives ocean tides.' },
    { name: 'Earth', size: '12,756 km', note: 'Our ocean-bearing terrestrial home world.' },
    { name: 'Jupiter', size: '142,984 km', note: '11.2× wider than Earth; giant banded gas world.' },
    { name: 'The Sun', size: '1.39M km', note: 'Holds 99.86% of the entire Solar System’s mass.' },
    { name: 'Solar System (Neptune Orbit)', size: '9.0B km', note: 'Light takes over 4 hours to cross from Sun to Neptune.' },
    { name: 'Milky Way Galaxy', size: '105,700 light-years', note: 'Barred spiral home to an estimated 100–400 billion stars.' },
    { name: 'Observable Universe', size: '93 billion light-years', note: 'Cosmic horizon containing an estimated ~2 trillion galaxies.' }
  ];

  const CONSTELLATIONS = [
    {
      id: 'orion', name: 'Orion (The Hunter)', season: 'Winter Sky', bright: 'Rigel & Betelgeuse',
      desc: 'One of the most recognizable constellations worldwide, featuring Orion’s Belt and the Orion Nebula (M42).',
      stars: [[0.32, 0.24], [0.58, 0.28], [0.42, 0.48], [0.46, 0.50], [0.50, 0.52], [0.35, 0.74], [0.56, 0.72]],
      lines: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]]
    },
    {
      id: 'ursa', name: 'Ursa Major (Saptarishi)', season: 'Northern Sky', bright: 'Dubhe & Alioth',
      desc: 'Contains the famous Big Dipper asterism whose two outer bowl stars point straight toward Polaris (North Star).',
      stars: [[0.18, 0.42], [0.30, 0.36], [0.42, 0.40], [0.52, 0.48], [0.68, 0.46], [0.72, 0.62], [0.54, 0.64]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]
    },
    {
      id: 'cassiopeia', name: 'Cassiopeia', season: 'Circumpolar North', bright: 'Schedar & Caph',
      desc: 'Distinctive W-shaped constellation positioned directly across Polaris from the Big Dipper in the Milky Way band.',
      stars: [[0.18, 0.46], [0.34, 0.62], [0.50, 0.44], [0.66, 0.60], [0.82, 0.38]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4]]
    },
    {
      id: 'scorpius', name: 'Scorpius', season: 'Summer Sky', bright: 'Antares (Red Supergiant)',
      desc: 'Sweeping zodiac constellation anchored by the red supergiant Antares, curving toward the Milky Way galactic center.',
      stars: [[0.26, 0.24], [0.22, 0.34], [0.32, 0.38], [0.44, 0.44], [0.52, 0.58], [0.62, 0.70], [0.74, 0.66], [0.76, 0.56]],
      lines: [[0, 2], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]
    }
  ];

  const GLOSSARY = [
    { term: 'Event Horizon', def: 'The spherical boundary around a black hole beyond which the escape velocity exceeds the speed of light.' },
    { term: 'Light-Year', def: 'The distance light travels in vacuum in one Julian year—approximately 9.46 trillion kilometers.' },
    { term: 'Tidal Locking', def: 'Gravitational synchronization causing a moon (like our Moon, Europa, or Titan) to always show the same face to its host planet.' },
    { term: 'Gravitational Time Dilation', def: 'Einstein’s relativistic effect where clocks tick slower inside stronger gravitational wells, such as near a black hole.' },
    { term: 'Lagrange Point (L2)', def: 'A gravitational balance point (such as Sun-Earth L2, 1.5M km away) where space telescopes like JWST orbit stably.' },
    { term: 'Kuiper Belt', def: 'A vast ring of icy bodies beyond Neptune’s orbit, home to dwarf planet Pluto and ancient Solar System remnants.' },
    { term: 'Cryovolcanism', def: 'Volcanic eruptions of water, ammonia, or methane ice instead of molten rock—observed actively on Saturn’s moon Enceladus.' },
    { term: 'Escape Velocity', def: 'The minimum speed needed for an unpropelled object to break completely free from a planet’s gravitational pull.' }
  ];

  let activeLabTab = 'calculators';
  let onStateChangeCb = null;
  let getStateCb = null;
  let toastCb = null;

  // Time Dilation loop
  let tdInterval = null;
  let tdShipSec = 0;
  let tdEarthSec = 0;
  let tdRatio = 10;

  // Gravity Drop animation
  let dropAnimId = null;

  // Sky Map state
  let skyOffsetX = 0;
  let skyOffsetY = 0;
  let skyDragging = false;
  let skyLastX = 0;
  let skyLastY = 0;
  let skySelectedConst = 'orion';
  let skyCompassActive = false;

  // Planetary Lander Game state
  let landerAnimId = null;
  let landerState = null;

  function formatDuration(hours) {
    if (hours < 1 / 60) return `${(hours * 3600).toFixed(1)} sec`;
    if (hours < 1) return `${(hours * 60).toFixed(1)} min`;
    if (hours < 48) return `${hours.toFixed(1)} hours`;
    const days = hours / 24;
    if (days < 365) return `${days.toFixed(1)} days`;
    const yrs = days / 365.25;
    if (yrs < 1000) return `${yrs.toFixed(2)} years`;
    return `${Math.round(yrs).toLocaleString()} years`;
  }

  // ---------- 1. Calculators Tab ----------
  function renderCalculatorsTab(container) {
    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="section-kicker">NASA Gravity &amp; Orbital Formulas</div>
        <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">Your Weight &amp; Age Across 12 Worlds</h3>
        <div class="lab-input-row">
          <label class="lab-field">
            <span>Earth Weight (kg)</span>
            <input type="number" id="lab-weight-input" class="search-input" value="65" min="1" max="500">
          </label>
          <label class="lab-field">
            <span>Earth Age (years)</span>
            <input type="number" id="lab-age-input" class="search-input" value="20" min="1" max="150">
          </label>
        </div>
        <div class="lab-calc-grid" id="lab-weight-age-grid"></div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="section-kicker">True-to-Scale Diameter &amp; Gravity</div>
        <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">Planet Size Comparison</h3>
        <div class="lab-input-row">
          <label class="lab-field">
            <span>World A</span>
            <select id="lab-cmp-a" class="search-input">
              ${LAB_WORLDS.map((w) => `<option value="${w.id}" ${w.id === 'earth' ? 'selected' : ''}>${w.name}</option>`).join('')}
            </select>
          </label>
          <label class="lab-field">
            <span>World B</span>
            <select id="lab-cmp-b" class="search-input">
              ${LAB_WORLDS.map((w) => `<option value="${w.id}" ${w.id === 'jupiter' ? 'selected' : ''}>${w.name}</option>`).join('')}
            </select>
          </label>
        </div>
        <div id="lab-cmp-visual" class="cmp-stage"></div>
      </div>

      <div class="card">
        <div class="section-kicker">Interplanetary Kinematics</div>
        <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">Space Travel Time Calculator</h3>
        <div class="lab-input-row">
          <label class="lab-field">
            <span>Destination (Avg Distance from Earth)</span>
            <select id="lab-travel-dest" class="search-input">
              ${LAB_WORLDS.filter((w) => w.id !== 'earth').map((w) => `<option value="${w.id}" ${w.id === 'mars' ? 'selected' : ''}>${w.name}</option>`).join('')}
            </select>
          </label>
          <label class="lab-field">
            <span>Spacecraft Speed</span>
            <select id="lab-travel-speed" class="search-input">
              <option value="1079252848">Speed of Light (c · 1.08B km/h)</option>
              <option value="635000">Parker Solar Probe (635,000 km/h)</option>
              <option value="58500" selected>New Horizons (58,500 km/h)</option>
              <option value="40000">Apollo Spacecraft (40,000 km/h)</option>
              <option value="900">Commercial Jet (900 km/h)</option>
            </select>
          </label>
        </div>
        <div id="lab-travel-output" class="telemetry-item" style="margin-top:12px;"></div>
      </div>
    `;

    function updateWeightAge() {
      const wt = Math.max(1, Number(document.getElementById('lab-weight-input').value) || 65);
      const age = Math.max(1, Number(document.getElementById('lab-age-input').value) || 20);
      document.getElementById('lab-weight-age-grid').innerHTML = LAB_WORLDS.map((w) => {
        const wOn = (wt * (w.g / 9.8)).toFixed(1);
        const ageOn = (age / w.year).toFixed(2);
        return `
          <div class="telemetry-item">
            <span>${w.name}</span>
            <strong>${wOn} kg</strong>
            <div class="dest-card-meta">${ageOn} ${w.name} yrs</div>
          </div>
        `;
      }).join('');
    }

    function updateComparison() {
      const a = LAB_WORLDS.find((w) => w.id === document.getElementById('lab-cmp-a').value) || LAB_WORLDS[2];
      const b = LAB_WORLDS.find((w) => w.id === document.getElementById('lab-cmp-b').value) || LAB_WORLDS[4];
      const maxD = Math.max(a.dia, b.dia);
      const sizeA = Math.max(14, Math.round((a.dia / maxD) * 110));
      const sizeB = Math.max(14, Math.round((b.dia / maxD) * 110));
      const ratio = a.dia >= b.dia
        ? `${a.name} is ${(a.dia / b.dia).toFixed(2)}× wider than ${b.name}`
        : `${b.name} is ${(b.dia / a.dia).toFixed(2)}× wider than ${a.name}`;

      document.getElementById('lab-cmp-visual').innerHTML = `
        <div class="cmp-orbs">
          <div class="cmp-col">
            <div class="cmp-circle" style="width:${sizeA}px;height:${sizeA}px;"></div>
            <strong>${a.name}</strong>
            <span>${a.dia.toLocaleString()} km · ${a.g} m/s²</span>
          </div>
          <div class="cmp-col">
            <div class="cmp-circle" style="width:${sizeB}px;height:${sizeB}px;"></div>
            <strong>${b.name}</strong>
            <span>${b.dia.toLocaleString()} km · ${b.g} m/s²</span>
          </div>
        </div>
        <div style="text-align:center;font-family:var(--font-mono);font-size:12px;color:var(--silver-bright);margin-top:12px;">${ratio}</div>
      `;
    }

    function updateTravel() {
      const d = LAB_WORLDS.find((w) => w.id === document.getElementById('lab-travel-dest').value) || LAB_WORLDS[3];
      const speed = Number(document.getElementById('lab-travel-speed').value) || 58500;
      const hours = d.distKm / speed;
      document.getElementById('lab-travel-output').innerHTML = `
        <span>Estimated Direct Transit to ${d.name} (${(d.distKm / 1e6).toFixed(1)}M km)</span>
        <strong style="font-size:1.3rem;margin-top:4px;">${formatDuration(hours)}</strong>
      `;
    }

    document.getElementById('lab-weight-input').addEventListener('input', updateWeightAge);
    document.getElementById('lab-age-input').addEventListener('input', updateWeightAge);
    document.getElementById('lab-cmp-a').addEventListener('change', () => { H().tick(); updateComparison(); });
    document.getElementById('lab-cmp-b').addEventListener('change', () => { H().tick(); updateComparison(); });
    document.getElementById('lab-travel-dest').addEventListener('change', () => { H().tick(); updateTravel(); });
    document.getElementById('lab-travel-speed').addEventListener('change', () => { H().tick(); updateTravel(); });

    updateWeightAge();
    updateComparison();
    updateTravel();
  }

  // ---------- 2. Simulators Tab (Time Dilation, Gravity Drop, Asteroid Impact, Scale Zoom) ----------
  function renderSimulatorsTab(container) {
    if (tdInterval) clearInterval(tdInterval);
    if (dropAnimId) cancelAnimationFrame(dropAnimId);

    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="section-kicker">Einstein General Relativity · Interstellar Mode</div>
        <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:8px;">Black Hole Time Dilation Simulator</h3>
        <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:12px;">Slide your orbit closer to the Event Horizon (1.00 r<sub>s</sub>) to watch Earth time accelerate relative to your ship.</p>
        <input type="range" id="td-slider" min="101" max="1000" value="300" style="width:100%;accent-color:#ffffff;cursor:pointer;">
        <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;color:var(--text-muted);margin:6px 0 12px;">
          <span>Near Event Horizon (1.01 rₛ)</span>
          <span id="td-radius-label" style="color:var(--silver-bright);">3.00 rₛ</span>
          <span>Safe Orbit (10.0 rₛ)</span>
        </div>
        <div class="telemetry-grid">
          <div class="telemetry-item"><span>Ship Clock (You)</span><strong id="td-ship-clock">0.0 s</strong></div>
          <div class="telemetry-item"><span>Earth Clock (Outside)</span><strong id="td-earth-clock">0.0 s</strong></div>
          <div class="telemetry-item"><span>Time Dilation Factor</span><strong id="td-factor">1.22× faster on Earth</strong></div>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="section-kicker">Simultaneous 100m Vacuum Drop · Tactile Impact</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <h3 style="font-size:1.15rem;font-weight:700;">Gravity Drop Lab</h3>
          <button type="button" class="btn btn-primary btn-sm" id="btn-drop-spheres">Drop Spheres</button>
        </div>
        <canvas id="gravity-drop-canvas" width="600" height="220" style="width:100%;height:200px;background:#050505;border-radius:12px;border:1px solid var(--border-subtle);display:block;"></canvas>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="section-kicker">Kinetic Energy &amp; Crater Physics</div>
        <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">Asteroid Impact Simulator</h3>
        <div class="lab-input-row">
          <label class="lab-field">
            <span>Diameter</span>
            <select id="imp-size" class="search-input">
              <option value="20">20 m (Chelyabinsk Airburst)</option>
              <option value="140" selected>140 m (City-Scale Asteroid)</option>
              <option value="1000">1 km (Regional Catastrophe)</option>
              <option value="10000">10 km (Chicxulub Extinction)</option>
            </select>
          </label>
          <label class="lab-field">
            <span>Composition</span>
            <select id="imp-type" class="search-input">
              <option value="3000" selected>Rocky Silicate (3,000 kg/m³)</option>
              <option value="7800">Dense Iron-Nickel (7,800 kg/m³)</option>
              <option value="1000">Cometary Ice (1,000 kg/m³)</option>
            </select>
          </label>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0;">
          <span class="dest-card-meta">Impact Velocity: 20 km/s</span>
          <button type="button" class="btn btn-primary btn-sm" id="btn-run-impact">Simulate Impact</button>
        </div>
        <div id="imp-result" class="telemetry-grid"></div>
      </div>

      <div class="card">
        <div class="section-kicker">Powers of 10 · Logarithmic Scale</div>
        <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:8px;">Cosmic Scale Zoom</h3>
        <input type="range" id="scale-slider" min="0" max="${SCALE_STOPS.length - 1}" value="4" style="width:100%;accent-color:#ffffff;cursor:pointer;">
        <div id="scale-readout" class="telemetry-item" style="margin-top:12px;"></div>
      </div>
    `;

    // Time Dilation wiring
    tdShipSec = 0;
    tdEarthSec = 0;
    const tdSlider = document.getElementById('td-slider');
    function updateTDLabel() {
      tdRatio = Number(tdSlider.value) / 100;
      const factor = 1 / Math.sqrt(1 - (1 / tdRatio));
      document.getElementById('td-radius-label').textContent = `${tdRatio.toFixed(2)} rₛ`;
      document.getElementById('td-factor').textContent = `${factor.toFixed(2)}× faster on Earth`;
      if (tdRatio < 1.35) H().horizon();
    }
    tdSlider.addEventListener('input', updateTDLabel);
    updateTDLabel();

    tdInterval = setInterval(() => {
      const shipEl = document.getElementById('td-ship-clock');
      const earthEl = document.getElementById('td-earth-clock');
      if (!shipEl || !earthEl) {
        clearInterval(tdInterval);
        return;
      }
      const factor = 1 / Math.sqrt(1 - (1 / tdRatio));
      tdShipSec += 0.1;
      tdEarthSec += 0.1 * factor;
      shipEl.textContent = `${tdShipSec.toFixed(1)} s`;
      earthEl.textContent = `${tdEarthSec.toFixed(1)} s`;
    }, 100);

    // Gravity Drop Lab wiring
    const dropWorlds = [
      { name: 'Jupiter', g: 23.1 },
      { name: 'Earth', g: 9.8 },
      { name: 'Mars', g: 3.7 },
      { name: 'Moon', g: 1.62 },
      { name: 'Pluto', g: 0.6 }
    ];
    function drawDropFrame(elapsed, landedFlags) {
      const cv = document.getElementById('gravity-drop-canvas');
      if (!cv) return false;
      const ctx = cv.getContext('2d');
      const w = cv.width;
      const h = cv.height;
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, w, h);

      const topY = 26;
      const floorY = h - 34;
      const span = floorY - topY;
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.moveTo(16, floorY);
      ctx.lineTo(w - 16, floorY);
      ctx.stroke();

      let allDone = true;
      dropWorlds.forEach((dw, idx) => {
        const cx = ((idx + 0.5) / dropWorlds.length) * w;
        const distM = 0.5 * dw.g * elapsed * elapsed;
        const frac = Math.min(1, distM / 100);
        if (frac < 1) allDone = false;
        else if (!landedFlags[idx] && elapsed > 0) {
          landedFlags[idx] = true;
          H().tick();
        }
        const y = topY + frac * (span - 12);

        // Vertical guide tube
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath();
        ctx.moveTo(cx, topY);
        ctx.lineTo(cx, floorY);
        ctx.stroke();

        // Metallic silver sphere
        const grad = ctx.createRadialGradient(cx - 3, y - 3, 2, cx, y, 11);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(1, '#52525b');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, y, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#d4d4d8';
        ctx.font = '11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(dw.name, cx, h - 16);
        ctx.fillStyle = '#71717a';
        ctx.font = '9.5px monospace';
        ctx.fillText(`${dw.g} m/s²`, cx, h - 5);
      });
      return !allDone;
    }

    drawDropFrame(0, [false, false, false, false, false]);
    document.getElementById('btn-drop-spheres').addEventListener('click', () => {
      H().warp();
      if (dropAnimId) cancelAnimationFrame(dropAnimId);
      const start = performance.now();
      const landed = [false, false, false, false, false];
      function step(now) {
        const elapsed = (now - start) / 1000;
        if (drawDropFrame(elapsed, landed) && elapsed < 22) {
          dropAnimId = requestAnimationFrame(step);
        }
      }
      dropAnimId = requestAnimationFrame(step);
    });

    // Asteroid Impact wiring
    function computeImpact(triggerHaptic) {
      const d = Number(document.getElementById('imp-size').value) || 140;
      const rho = Number(document.getElementById('imp-type').value) || 3000;
      const v = 20000; // 20 km/s
      const vol = (4 / 3) * Math.PI * Math.pow(d / 2, 3);
      const mass = vol * rho;
      const joules = 0.5 * mass * v * v;
      const megatons = joules / 4.184e15;
      const craterKm = (0.015 * Math.pow(megatons, 0.294) * (d >= 100 ? 1.4 : 0.4)).toFixed(2);
      const shockKm = (2.4 * Math.pow(Math.max(megatons, 0.01), 0.33)).toFixed(1);

      if (triggerHaptic) H().impact();
      document.getElementById('imp-result').innerHTML = `
        <div class="telemetry-item"><span>Impact Energy</span><strong>${megatons >= 1000 ? Math.round(megatons).toLocaleString() : megatons.toFixed(2)} MT TNT</strong></div>
        <div class="telemetry-item"><span>Estimated Crater</span><strong>~${craterKm} km wide</strong></div>
        <div class="telemetry-item"><span>Airblast Radius</span><strong>~${shockKm} km</strong></div>
      `;
    }
    document.getElementById('btn-run-impact').addEventListener('click', () => computeImpact(true));
    computeImpact(false);

    // Cosmic Scale Zoom wiring
    const scaleSlider = document.getElementById('scale-slider');
    function updateScale() {
      const stop = SCALE_STOPS[Number(scaleSlider.value)] || SCALE_STOPS[4];
      document.getElementById('scale-readout').innerHTML = `
        <span>${stop.name}</span>
        <strong style="font-size:1.25rem;margin:4px 0;">${stop.size}</strong>
        <div style="font-size:13px;color:var(--text-secondary);">${stop.note}</div>
      `;
    }
    scaleSlider.addEventListener('input', () => { H().tick(); updateScale(); });
    updateScale();
  }

  // ---------- 3. Interactive Star & Constellation Map ----------
  function renderSkyMapTab(container) {
    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div class="section-kicker">Interactive Celestial Dome · Gyro Ready</div>
            <h3 style="font-size:1.15rem;font-weight:700;">Star &amp; Constellation Map</h3>
          </div>
          <button type="button" class="btn btn-sm ${skyCompassActive ? 'btn-primary' : 'btn-secondary'}" id="btn-sky-compass">
            ${skyCompassActive ? 'Live Gyro: ON' : 'Live Gyro: OFF'}
          </button>
        </div>
        <canvas id="sky-map-canvas" width="680" height="360" style="width:100%;height:300px;background:#000;border-radius:14px;border:1px solid var(--border-strong);display:block;touch-action:none;"></canvas>
        <div class="pill-row" style="margin:12px 0;">
          ${CONSTELLATIONS.map((c) => `
            <button type="button" class="filter-pill ${c.id === skySelectedConst ? 'active' : ''}" data-sky-const="${c.id}">${c.name}</button>
          `).join('')}
        </div>
        <div id="sky-const-info" class="telemetry-item"></div>
      </div>
    `;

    const cv = document.getElementById('sky-map-canvas');
    function drawSky() {
      if (!cv) return;
      const ctx = cv.getContext('2d');
      const w = cv.width;
      const h = cv.height;
      ctx.fillStyle = '#020204';
      ctx.fillRect(0, 0, w, h);

      // Background parallax stars
      for (let i = 0; i < 160; i++) {
        const bx = ((i * 193 + skyOffsetX * 1.4) % w + w) % w;
        const by = ((i * 97 + skyOffsetY * 1.4) % h + h) % h;
        const sz = i % 9 === 0 ? 2.0 : 1.1;
        ctx.fillStyle = `rgba(255,255,255,${0.2 + (i % 7) * 0.1})`;
        ctx.fillRect(bx, by, sz, sz);
      }

      const c = CONSTELLATIONS.find((x) => x.id === skySelectedConst) || CONSTELLATIONS[0];
      const ox = (skyOffsetX % 80) * 0.4;
      const oy = (skyOffsetY % 60) * 0.4;

      // Constellation lines
      ctx.strokeStyle = 'rgba(255,255,255,0.48)';
      ctx.lineWidth = 1.5;
      c.lines.forEach(([a, b]) => {
        const sa = c.stars[a];
        const sb = c.stars[b];
        ctx.beginPath();
        ctx.moveTo(sa[0] * w + ox, sa[1] * h + oy);
        ctx.lineTo(sb[0] * w + ox, sb[1] * h + oy);
        ctx.stroke();
      });

      // Constellation bright stars
      c.stars.forEach(([sx, sy]) => {
        const px = sx * w + ox;
        const py = sy * h + oy;
        const g = ctx.createRadialGradient(px, py, 1, px, py, 12);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.4, 'rgba(210,230,255,0.5)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, 12, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '11px monospace';
      ctx.fillText(`${c.name.toUpperCase()} · DRAG OR ENABLE GYRO`, 14, h - 14);
    }

    function updateConstInfo() {
      const c = CONSTELLATIONS.find((x) => x.id === skySelectedConst) || CONSTELLATIONS[0];
      document.getElementById('sky-const-info').innerHTML = `
        <span>${c.season} · Key Stars: ${c.bright}</span>
        <strong style="margin:4px 0;">${c.name}</strong>
        <div style="font-size:13px;color:var(--text-secondary);">${c.desc}</div>
      `;
      drawSky();
    }

    cv.addEventListener('pointerdown', (e) => {
      skyDragging = true;
      skyLastX = e.clientX;
      skyLastY = e.clientY;
    });
    window.addEventListener('pointermove', (e) => {
      if (!skyDragging) return;
      skyOffsetX += (e.clientX - skyLastX) * 0.6;
      skyOffsetY += (e.clientY - skyLastY) * 0.6;
      skyLastX = e.clientX;
      skyLastY = e.clientY;
      drawSky();
    });
    window.addEventListener('pointerup', () => { skyDragging = false; });

    container.querySelectorAll('[data-sky-const]').forEach((btn) => {
      btn.addEventListener('click', () => {
        H().tick();
        skySelectedConst = btn.getAttribute('data-sky-const');
        container.querySelectorAll('[data-sky-const]').forEach((b) => b.classList.toggle('active', b === btn));
        updateConstInfo();
      });
    });

    document.getElementById('btn-sky-compass').addEventListener('click', async (e) => {
      H().tick();
      skyCompassActive = !skyCompassActive;
      const ok = await S().setGyroEnabled(skyCompassActive);
      if (!ok) skyCompassActive = false;
      e.currentTarget.textContent = skyCompassActive ? 'Live Gyro: ON' : 'Live Gyro: OFF';
      e.currentTarget.className = `btn btn-sm ${skyCompassActive ? 'btn-primary' : 'btn-secondary'}`;
      if (toastCb) toastCb(skyCompassActive ? 'Sky Map Gyro Compass Active' : 'Sky Map Gyro Off');
    });

    S().onTilt((t) => {
      if (skyCompassActive && activeLabTab === 'skymap') {
        skyOffsetX = t.gamma * 2.2;
        skyOffsetY = (t.beta - 45) * 1.8;
        drawSky();
      }
    });

    updateConstInfo();
  }

  // ---------- 4. Planetary Lander Mini-Game ----------
  function renderLanderTab(container) {
    if (landerAnimId) cancelAnimationFrame(landerAnimId);
    const best = (getStateCb && getStateCb().profile.landerBest) || 0;

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <div class="section-kicker">Precision Gravity Flight Simulator</div>
            <h3 style="font-size:1.15rem;font-weight:700;">ASTRALIS Planetary Lander</h3>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="tag" id="lander-best-tag">BEST: ${best}</span>
            <select id="lander-world-select" class="filter-pill" style="background:#0a0a0a;color:#f5f5f7;cursor:pointer;">
              <option value="1.62">Moon (1.62 m/s²)</option>
              <option value="3.72">Mars (3.72 m/s²)</option>
              <option value="1.31">Europa (1.31 m/s²)</option>
            </select>
          </div>
        </div>
        <canvas id="lander-canvas" width="600" height="320" style="width:100%;height:280px;background:#000;border-radius:14px;border:1px solid var(--border-strong);display:block;touch-action:none;"></canvas>
        <div class="telemetry-grid" style="margin:10px 0;">
          <div class="telemetry-item"><span>Vertical Speed</span><strong id="lander-vy">0.0 m/s</strong></div>
          <div class="telemetry-item"><span>Fuel</span><strong id="lander-fuel">100%</strong></div>
          <div class="telemetry-item"><span>Status</span><strong id="lander-status">READY</strong></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1.4fr 1fr;gap:8px;">
          <button type="button" class="btn btn-secondary" id="btn-land-left">◄ Left</button>
          <button type="button" class="btn btn-primary" id="btn-land-thrust">▲ Thrust</button>
          <button type="button" class="btn btn-secondary" id="btn-land-right">Right ►</button>
        </div>
        <div style="text-align:center;margin-top:10px;">
          <button type="button" class="btn btn-ghost btn-sm" id="btn-land-restart">Restart Descent</button>
        </div>
      </div>
    `;

    const cv = document.getElementById('lander-canvas');
    const ctx = cv.getContext('2d');
    const keys = { left: false, right: false, thrust: false };

    function resetGame() {
      if (landerAnimId) cancelAnimationFrame(landerAnimId);
      const g = Number(document.getElementById('lander-world-select').value) || 1.62;
      landerState = {
        x: cv.width / 2 + (Math.random() - 0.5) * 140,
        y: 36,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 0,
        fuel: 100,
        g: g * 0.015,
        padX: cv.width / 2,
        padW: 86,
        done: false,
        msg: 'DESCENDING'
      };
      document.getElementById('lander-status').textContent = 'DESCENDING';
      loop();
    }

    function bindHold(id, prop) {
      const el = document.getElementById(id);
      if (!el) return;
      const start = (e) => { e.preventDefault(); keys[prop] = true; H().tick(); };
      const end = () => { keys[prop] = false; };
      el.addEventListener('pointerdown', start);
      el.addEventListener('pointerup', end);
      el.addEventListener('pointerleave', end);
      el.addEventListener('pointercancel', end);
    }
    bindHold('btn-land-left', 'left');
    bindHold('btn-land-thrust', 'thrust');
    bindHold('btn-land-right', 'right');

    document.getElementById('btn-land-restart').addEventListener('click', () => { H().warp(); resetGame(); });
    document.getElementById('lander-world-select').addEventListener('change', () => { H().tick(); resetGame(); });

    function loop() {
      const s = landerState;
      if (!s || !document.getElementById('lander-canvas')) return;

      if (!s.done) {
        s.vy += s.g;
        if (keys.thrust && s.fuel > 0) {
          s.vy -= 0.088;
          s.fuel = Math.max(0, s.fuel - 0.35);
        }
        if (keys.left && s.fuel > 0) {
          s.vx -= 0.038;
          s.fuel = Math.max(0, s.fuel - 0.12);
        }
        if (keys.right && s.fuel > 0) {
          s.vx += 0.038;
          s.fuel = Math.max(0, s.fuel - 0.12);
        }
        // Subtle gyro steering if user turned on Gyro
        if (S().isGyroEnabled()) {
          const tilt = S().getLatest().gamma;
          if (Math.abs(tilt) > 8 && s.fuel > 0) s.vx += (tilt / 90) * 0.035;
        }

        s.x = Math.max(18, Math.min(cv.width - 18, s.x + s.vx));
        s.y += s.vy;

        const floorY = cv.height - 26;
        if (s.y >= floorY - 12) {
          s.y = floorY - 12;
          s.done = true;
          const onPad = Math.abs(s.x - s.padX) <= s.padW / 2;
          const speedMS = s.vy * 3.2;
          if (onPad && speedMS <= 4.2) {
            const score = Math.round(500 + s.fuel * 5 + (4.5 - speedMS) * 80);
            s.msg = `TOUCHDOWN! +${score}`;
            H().success();
            if (getStateCb && onStateChangeCb) {
              const st = getStateCb();
              if (score > (st.profile.landerBest || 0)) {
                st.profile.landerBest = score;
                onStateChangeCb(st);
                const bt = document.getElementById('lander-best-tag');
                if (bt) bt.textContent = `BEST: ${score}`;
              }
            }
          } else {
            s.msg = onPad ? 'HARD IMPACT (>4.2 m/s)' : 'MISSED LANDING PAD';
            H().impact();
          }
          document.getElementById('lander-status').textContent = s.msg;
        }
      }

      // Draw frame
      ctx.fillStyle = '#020204';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      for (let i = 0; i < 45; i++) {
        ctx.fillRect((i * 131) % cv.width, (i * 59) % (cv.height - 40), 1.3, 1.3);
      }

      // Surface terrain & landing pad
      const floorY = cv.height - 26;
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.moveTo(0, floorY);
      ctx.lineTo(cv.width, floorY);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(s.padX - s.padW / 2, floorY - 2, s.padW, 4);

      // Lander craft
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.strokeStyle = '#ffffff';
      ctx.fillStyle = '#18181b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(10, 8);
      ctx.lineTo(-10, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Thrust plume
      if (!s.done && keys.thrust && s.fuel > 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.beginPath();
        ctx.moveTo(-5, 9);
        ctx.lineTo(5, 9);
        ctx.lineTo(0, 22 + Math.random() * 8);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      const vyEl = document.getElementById('lander-vy');
      const fEl = document.getElementById('lander-fuel');
      if (vyEl) vyEl.textContent = `${(s.vy * 3.2).toFixed(1)} m/s`;
      if (fEl) fEl.textContent = `${Math.round(s.fuel)}%`;

      if (!s.done) landerAnimId = requestAnimationFrame(loop);
    }

    resetGame();
  }

  // ---------- 5. Live Moon Phase (100% Offline Math), Sky Logbook & Glossary ----------
  function computeMoonPhase(date) {
    const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const synodic = 29.53058867;
    const daysSince = (date.getTime() - knownNewMoon) / 86400000;
    const age = ((daysSince % synodic) + synodic) % synodic;
    const frac = age / synodic;
    const illum = Math.round(((1 - Math.cos(frac * Math.PI * 2)) / 2) * 100);
    let name = 'New Moon';
    if (age < 1.8) name = 'New Moon';
    else if (age < 5.5) name = 'Waxing Crescent';
    else if (age < 9.2) name = 'First Quarter';
    else if (age < 12.9) name = 'Waxing Gibbous';
    else if (age < 16.6) name = 'Full Moon';
    else if (age < 20.3) name = 'Waning Gibbous';
    else if (age < 24.0) name = 'Last Quarter';
    else if (age < 27.7) name = 'Waning Crescent';

    const daysToFull = ((14.765 - age) + synodic) % synodic;
    const nextFull = new Date(date.getTime() + daysToFull * 86400000).toISOString().slice(0, 10);
    return { age: age.toFixed(1), illum, name, nextFull, frac };
  }

  function renderMoonAndLogTab(container) {
    const moon = computeMoonPhase(new Date());
    const state = getStateCb ? getStateCb() : { skyLogs: [] };

    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="section-kicker">100% Offline Astronomical Calculation</div>
        <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">Live Moon Phase &amp; Lunar Calendar</h3>
        <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
          <canvas id="moon-phase-canvas" width="110" height="110" style="width:92px;height:92px;border-radius:50%;background:#000;border:1px solid var(--border-strong);"></canvas>
          <div style="flex:1;min-width:200px;">
            <div style="font-size:1.25rem;font-weight:700;">${moon.name}</div>
            <div class="dest-card-meta" style="margin-top:4px;">Illumination: ${moon.illum}% · Lunar Age: ${moon.age} days</div>
            <div class="dest-card-meta" style="margin-top:4px;">Next Full Moon (Est.): ${moon.nextFull}</div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="section-kicker">Offline IndexedDB Journal</div>
        <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:10px;">Personal Sky Observation Logbook</h3>
        <div class="field-row" style="flex-wrap:wrap;">
          <input type="text" id="log-target-input" class="search-input" style="flex:1;min-width:140px;" placeholder="Target (e.g., Jupiter, Orion)">
          <input type="text" id="log-note-input" class="search-input" style="flex:2;min-width:180px;" placeholder="Observation note...">
          <button type="button" class="btn btn-primary btn-sm" id="btn-add-skylog">Log Sighting</button>
        </div>
        <div class="bookmark-list" id="skylog-list" style="margin-top:12px;"></div>
      </div>

      <div class="card">
        <div class="section-kicker">Offline Astrophysics Reference</div>
        <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:10px;">Cosmic Glossary</h3>
        <div class="world-discovery-list">
          ${GLOSSARY.map((g) => `
            <div class="telemetry-item">
              <span>${g.term}</span>
              <div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">${g.def}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Draw Moon phase visual
    const mCv = document.getElementById('moon-phase-canvas');
    if (mCv) {
      const mCtx = mCv.getContext('2d');
      mCtx.fillStyle = '#0a0a0c';
      mCtx.fillRect(0, 0, 110, 110);
      mCtx.beginPath();
      mCtx.arc(55, 55, 44, 0, Math.PI * 2);
      mCtx.fillStyle = '#e5e7eb';
      mCtx.fill();
      // Shadow overlay based on phase fraction
      const phaseOffset = Math.cos(moon.frac * Math.PI * 2) * 44;
      mCtx.beginPath();
      mCtx.arc(55 + phaseOffset, 55, 44, 0, Math.PI * 2);
      mCtx.fillStyle = 'rgba(0,0,0,0.88)';
      mCtx.fill();
    }

    function drawLogs() {
      const logs = (getStateCb && getStateCb().skyLogs) || [];
      const wrap = document.getElementById('skylog-list');
      if (!wrap) return;
      if (!logs.length) {
        wrap.innerHTML = `<p style="font-size:13px;color:var(--text-muted);">No sky observations logged yet. Record your first stargazing sighting above.</p>`;
        return;
      }
      wrap.innerHTML = logs.map((l, idx) => `
        <div class="bookmark-item">
          <div>
            <div style="font-size:14px;font-weight:600;">${l.target} <span class="dest-card-meta">· ${l.date}</span></div>
            <div style="font-size:12.5px;color:var(--text-secondary);">${l.note}</div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-del-skylog="${idx}">Remove</button>
        </div>
      `).join('');

      wrap.querySelectorAll('[data-del-skylog]').forEach((btn) => {
        btn.addEventListener('click', () => {
          H().tick();
          const st = getStateCb();
          st.skyLogs.splice(Number(btn.getAttribute('data-del-skylog')), 1);
          onStateChangeCb(st);
          drawLogs();
        });
      });
    }

    document.getElementById('btn-add-skylog').addEventListener('click', () => {
      const target = document.getElementById('log-target-input').value.trim();
      const note = document.getElementById('log-note-input').value.trim();
      if (!target) {
        if (toastCb) toastCb('Enter a target world or constellation');
        return;
      }
      H().success();
      const st = getStateCb();
      st.skyLogs.unshift({ target, note: note || 'Clear sky observation', date: new Date().toISOString().slice(0, 10) });
      onStateChangeCb(st);
      document.getElementById('log-target-input').value = '';
      document.getElementById('log-note-input').value = '';
      drawLogs();
      if (toastCb) toastCb('Sighting saved offline');
    });

    drawLogs();
  }

  // ---------- Export HD Phone Wallpaper (1080x2400) ----------
  function exportWallpaper(title, sourceCanvas) {
    try {
      const cv = document.createElement('canvas');
      cv.width = 1080;
      cv.height = 2400;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 1080, 2400);

      // Subtle starfield
      for (let i = 0; i < 240; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.18 + (i % 7) * 0.1})`;
        ctx.fillRect((i * 293) % 1080, (i * 521) % 2400, i % 6 === 0 ? 2.5 : 1.3, i % 6 === 0 ? 2.5 : 1.3);
      }

      if (sourceCanvas) {
        const sw = sourceCanvas.naturalWidth || sourceCanvas.width || 960; const sh = sourceCanvas.naturalHeight || sourceCanvas.height || 600; const aspect = sw / Math.max(1, sh);
        const drawW = 1020;
        const drawH = drawW / aspect;
        ctx.drawImage(sourceCanvas, (1080 - drawW) / 2, (2400 - drawH) / 2, drawW, drawH);
      }

      ctx.fillStyle = '#f5f5f7';
      ctx.font = 'bold 56px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(title || 'ASTRALIS').toUpperCase(), 540, 2060);
      ctx.fillStyle = '#71717a';
      ctx.font = '24px monospace';
      ctx.fillText('ASTRALIS · RAZA STUDIOS', 540, 2120);

      const a = document.createElement('a');
      a.download = `astralis-${String(title || 'wallpaper').toLowerCase().replace(/\s+/g, '-')}-1080x2400.png`;
      a.href = cv.toDataURL('image/png');
      a.click();
      H().success();
      if (toastCb) toastCb('Exported 1080×2400 HD Wallpaper');
    } catch (_) {
      if (toastCb) toastCb('Wallpaper export unavailable here');
    }
  }

  // ---------- Export Shareable ASTRALIS Explorer Pass (1080x1350 PNG) ----------
  function exportExplorerPass(state, badgesCount) {
    try {
      const cv = document.createElement('canvas');
      cv.width = 1080;
      cv.height = 1350;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 1080, 1350);

      // Outer metallic silver border
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 4;
      ctx.strokeRect(48, 48, 984, 1254);

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '26px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('RAZA STUDIOS · OFFICIAL EXPLORER PASS', 540, 150);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 76px sans-serif';
      ctx.fillText('ASTRALIS', 540, 260);

      ctx.fillStyle = '#d4d4d8';
      ctx.font = '28px monospace';
      ctx.fillText('EXPLORE BEYOND THE UNIVERSE.', 540, 320);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 54px sans-serif';
      ctx.fillText(`COMMANDER ${state.profile.callsign.toUpperCase()}`, 540, 520);

      const bestQuiz = state.quizHistory.length
        ? Math.max(...state.quizHistory.map((q) => Math.round((q.score / q.total) * 100))) + '%'
        : '—';

      const rows = [
        ['WORLDS EXPLORED', `${state.explored.length} / 16`],
        ['BADGES UNLOCKED', `${badgesCount} / 7`],
        ['BEST QUIZ SCORE', bestQuiz],
        ['LANDER HIGH SCORE', String(state.profile.landerBest || 0)]
      ];

      rows.forEach(([k, v], idx) => {
        const y = 660 + idx * 115;
        ctx.fillStyle = '#0c0c0c';
        ctx.fillRect(140, y - 55, 800, 86);
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.lineWidth = 2;
        ctx.strokeRect(140, y - 55, 800, 86);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '24px monospace';
        ctx.fillText(k, 180, y);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 34px monospace';
        ctx.fillText(v, 900, y + 3);
      });

      ctx.textAlign = 'center';
      ctx.fillStyle = '#71717a';
      ctx.font = '22px monospace';
      ctx.fillText('RAZA ANSARI — FOUNDER & DEVELOPER · ANDROID EDITION', 540, 1220);

      const a = document.createElement('a');
      a.download = 'astralis-explorer-pass.png';
      a.href = cv.toDataURL('image/png');
      a.click();
      H().success();
      if (toastCb) toastCb('Explorer Pass PNG exported');
    } catch (_) {
      if (toastCb) toastCb('Export unavailable here');
    }
  }

  function renderTab(tabId) {
    activeLabTab = tabId || activeLabTab;
    const stage = document.getElementById('lab-stage');
    if (!stage) return;
    if (tdInterval) { clearInterval(tdInterval); tdInterval = null; }
    if (dropAnimId) { cancelAnimationFrame(dropAnimId); dropAnimId = null; }
    if (landerAnimId) { cancelAnimationFrame(landerAnimId); landerAnimId = null; }

    document.querySelectorAll('[data-lab-tab]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-lab-tab') === activeLabTab);
    });

    if (activeLabTab === 'calculators') renderCalculatorsTab(stage);
    else if (activeLabTab === 'simulators') renderSimulatorsTab(stage);
    else if (activeLabTab === 'skymap') renderSkyMapTab(stage);
    else if (activeLabTab === 'lander') renderLanderTab(stage);
    else if (activeLabTab === 'moonlog') renderMoonAndLogTab(stage);
  }

  function init(opts) {
    getStateCb = opts.getState;
    onStateChangeCb = opts.onStateChange;
    toastCb = opts.showToast;

    document.querySelectorAll('[data-lab-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        H().tick();
        const st = getStateCb();
        if (!st.profile.usedSpaceLab) {
          st.profile.usedSpaceLab = true;
          onStateChangeCb(st);
        }
        renderTab(btn.getAttribute('data-lab-tab'));
      });
    });
  }

  return {
    init,
    renderTab,
    exportWallpaper,
    exportExplorerPass,
    computeMoonPhase
  };
})();
