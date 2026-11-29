// Draws the little SVG line charts from data-series and counts up the KPIs.
const NS = "http://www.w3.org/2000/svg";

document.querySelectorAll("svg.chart").forEach((svg, idx) => {
  const values = svg.dataset.series.split(",").map(Number);
  const w = 300, h = 90, pad = 6;
  const max = Math.max(...values), min = Math.min(...values);
  const x = (i) => pad + (i * (w - pad * 2)) / (values.length - 1);
  const y = (v) => h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ");

  const defs = document.createElementNS(NS, "defs");
  defs.innerHTML = `<linearGradient id="g${idx}" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#6366f1" stop-opacity=".25"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></linearGradient>`;
  svg.appendChild(defs);

  const area = document.createElementNS(NS, "polygon");
  area.setAttribute("points", `${x(0)},${h} ${points} ${x(values.length - 1)},${h}`);
  area.setAttribute("fill", `url(#g${idx})`);
  svg.appendChild(area);

  const line = document.createElementNS(NS, "polyline");
  line.setAttribute("points", points);
  line.setAttribute("fill", "none");
  line.setAttribute("stroke", "#6366f1");
  line.setAttribute("stroke-width", "2.5");
  line.setAttribute("stroke-linejoin", "round");
  line.setAttribute("stroke-linecap", "round");
  svg.appendChild(line);

  const last = values.length - 1;
  const dot = document.createElementNS(NS, "circle");
  dot.setAttribute("cx", x(last));
  dot.setAttribute("cy", y(values[last]));
  dot.setAttribute("r", "4");
  dot.setAttribute("fill", "#0ea5a4");
  svg.appendChild(dot);
});

document.querySelectorAll("[data-count]").forEach((el) => {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - start) / 900);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});
