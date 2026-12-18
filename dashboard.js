(function () {
  const data = window.DASHBOARD_DATA;
  const pct = (value) => `${Number(value).toFixed(1)}%`;
  const byId = (id) => document.getElementById(id);

  function barRow(row, max = 100) {
    const width = Math.max(0, Math.min(100, (row.share / max) * 100));
    return `<div class="bar-row">
      <label>${row.label}</label>
      <div class="bar-track"><div class="bar-fill" style="width:${width}%;background:${row.color || "#2563eb"}"></div></div>
      <div class="bar-value">${pct(row.share)}<br><small>${row.aiNamed} of ${row.n}</small></div>
    </div>`;
  }

  function renderBreakdown(kind) {
    const target = byId("breakdown-chart");
    const note = byId("breakdown-note");
    if (!target) return;
    const block = data.breakdowns[kind];
    target.innerHTML = block.rows.map((row) => barRow(row)).join("");
    if (note) note.textContent = block.note;
    document.querySelectorAll("[data-breakdown]").forEach((button) => {
      button.classList.toggle("active", button.dataset.breakdown === kind);
    });
  }

  function renderDonut() {
    const target = byId("corpus-donut");
    const legend = byId("corpus-legend");
    if (!target) return;
    const total = data.corpus.levels.reduce((sum, row) => sum + row.n, 0);
    const radius = 62;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    const circles = data.corpus.levels.map((row) => {
      const fraction = row.n / total;
      const dash = fraction * circumference;
      const circle = `<circle cx="90" cy="90" r="${radius}" fill="none" stroke="${row.color}" stroke-width="24" stroke-dasharray="${dash} ${circumference - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 90 90)" />`;
      offset += dash;
      return circle;
    }).join("");
    target.innerHTML = `<svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Corpus AI level distribution donut chart">${circles}<text x="90" y="84" text-anchor="middle" font-size="28" font-weight="850" fill="#17212b">${total}</text><text x="90" y="108" text-anchor="middle" font-size="12" fill="#5d6b78">postings</text></svg>`;
    if (legend) {
      legend.innerHTML = data.corpus.levels.map((row) => `<div><span style="background:${row.color}"></span>${row.label}: <strong>${row.n}</strong></div>`).join("");
    }
  }

  function renderBridge() {
    const target = byId("bridge-chart");
    if (!target) return;
    target.innerHTML = data.bridge.map((row) => barRow({ label: row.label, share: row.share, aiNamed: row.share === 39.4 ? 39 : 27, n: 99, color: row.color })).join("");
  }

  function renderWindows() {
    const target = byId("window-chart");
    if (!target) return;
    target.innerHTML = data.windows.map((row) => {
      const left = row.ci[0];
      const width = row.ci[1] - row.ci[0];
      return `<div class="window-row">
        <label><strong>${row.label}</strong><span>${row.dates}</span></label>
        <div class="ci-track" aria-label="${row.label} interval from ${row.ci[0]} percent to ${row.ci[1]} percent">
          <div class="ci-range" style="left:${left}%;width:${width}%"></div>
          <div class="ci-point" style="left:${row.share}%"></div>
        </div>
        <div class="window-value"><strong>${pct(row.share)}</strong><span>${row.aiNamed} of ${row.n} · CI ${row.ci[0]}% to ${row.ci[1]}%</span></div>
      </div>`;
    }).join("");
  }

  function renderCaptures() {
    const target = byId("capture-chart");
    if (!target) return;
    const width = 640;
    const height = 260;
    const left = 44;
    const right = 18;
    const top = 24;
    const bottom = 42;
    const min = 20;
    const max = 40;
    const x = (index) => left + (index * (width - left - right)) / (data.captures.length - 1);
    const y = (value) => top + ((max - value) / (max - min)) * (height - top - bottom);
    const points = data.captures.map((row, index) => `${x(index)},${y(row.share)}`).join(" ");
    const grid = [20, 25, 30, 35, 40].map((value) => `<line x1="${left}" y1="${y(value)}" x2="${width - right}" y2="${y(value)}" stroke="#d9e1e7" stroke-width="1"/><text class="axis-label" x="8" y="${y(value) + 4}">${value}%</text>`).join("");
    const dots = data.captures.map((row, index) => `<circle cx="${x(index)}" cy="${y(row.share)}" r="6" fill="#0f766e" stroke="#ffffff" stroke-width="3"/><text class="chart-point-label" x="${x(index)}" y="${y(row.share) - 13}" text-anchor="middle">${pct(row.share)}</text><text class="axis-label" x="${x(index)}" y="${height - 16}" text-anchor="middle">${row.date} · n=${row.n}</text>`).join("");
    target.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart of AI-named share by weekly capture">${grid}<polyline points="${points}" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>`;
  }

  function renderDisciplines() {
    const target = byId("discipline-chart");
    if (!target) return;
    const max = Math.max(...data.disciplines.flatMap((row) => [row.framing, row.text]));
    const legend = `<div class="chart-legend"><span><span class="legend"><span style="background:#2563eb"></span></span>Framing level</span><span><span class="legend"><span style="background:#0f766e"></span></span>Text level</span></div>`;
    const rows = data.disciplines.map((row) => {
      const framingWidth = max ? (row.framing / max) * 100 : 0;
      const textWidth = max ? (row.text / max) * 100 : 0;
      return `<div class="discipline-row">
        <label><strong>${row.name}</strong></label>
        <div class="discipline-bars">
          <div class="bar-track"><div class="bar-fill framing" style="width:${framingWidth}%"></div></div>
          <div class="bar-track"><div class="bar-fill text" style="width:${textWidth}%"></div></div>
        </div>
        <div class="discipline-count">framing ${row.framing}<br>text ${row.text}</div>
      </div>`;
    }).join("");
    target.innerHTML = legend + rows;
  }

  document.querySelectorAll("[data-breakdown]").forEach((button) => {
    button.addEventListener("click", () => renderBreakdown(button.dataset.breakdown));
  });

  renderDonut();
  renderBridge();
  renderWindows();
  renderBreakdown("strata");
  renderCaptures();
  renderDisciplines();
})();
