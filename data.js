window.DASHBOARD_DATA = {
  updated: "2026-12-18",
  corpus: {
    n: 251,
    aiNamed: 74,
    aiShare: 29.5,
    levels: [
      { level: 0, label: "Level 0 · No AI named", n: 70, color: "#94a3b8" },
      { level: 1, label: "Level 1 · Computational or data, no AI named", n: 107, color: "#38bdf8" },
      { level: 2, label: "Level 2 · AI a named desired area", n: 31, color: "#2563eb" },
      { level: 3, label: "Level 3 · AI is the central identity", n: 43, color: "#0f766e" }
    ]
  },
  windows: [
    { label: "Window 1", dates: "Oct 5 to Nov 10, 2026", n: 57, aiNamed: 23, share: 40.4, ci: [28.6, 53.3] },
    { label: "Window 2", dates: "Nov 11 to Dec 15, 2026", n: 43, aiNamed: 11, share: 25.6, ci: [14.9, 40.2] }
  ],
  breakdowns: {
    strata: {
      note: "The Window 1 pattern is bimodal: AI naming concentrates in research-intensive institutions and is absent from the small primarily-undergraduate and teaching-focused cells.",
      rows: [
        { label: "Research-intensive", n: 32, aiNamed: 19, share: 59.4, color: "#2563eb" },
        { label: "Other research", n: 10, aiNamed: 3, share: 30.0, color: "#0f766e" },
        { label: "Primarily-undergraduate", n: 11, aiNamed: 0, share: 0, color: "#b45309" },
        { label: "Teaching-focused", n: 3, aiNamed: 0, share: 0, color: "#b45309" }
      ]
    },
    subfields: {
      note: "Environmental engineering and Earth systems carry the highest Window 1 shares, on small cells. General environmental science is much lower, which is why discipline must be reported beside the pooled figure.",
      rows: [
        { label: "Environmental engineering", n: 13, aiNamed: 8, share: 61.5, color: "#2563eb" },
        { label: "Earth systems and climate", n: 17, aiNamed: 8, share: 47.1, color: "#0f766e" },
        { label: "Hydrology and water", n: 14, aiNamed: 5, share: 35.7, color: "#38bdf8" },
        { label: "Geospatial and data systems", n: 3, aiNamed: 1, share: 33.3, color: "#7c3aed" },
        { label: "General environmental science", n: 9, aiNamed: 1, share: 11.1, color: "#b45309" },
        { label: "Social science and policy", n: 1, aiNamed: 0, share: 0, color: "#94a3b8" }
      ]
    }
  },
  bridge: [
    { label: "Summary coding", share: 27.3, color: "#94a3b8" },
    { label: "Full-text coding", share: 39.4, color: "#2563eb" }
  ],
  captures: [
    { date: "Nov 27", n: 69, share: 31.9 },
    { date: "Dec 4", n: 15, share: 33.3 },
    { date: "Dec 11", n: 32, share: 34.4 },
    { date: "Dec 18", n: 34, share: 26.5 }
  ],
  disciplines: [
    { name: "Resilience", framing: 26, text: 29 },
    { name: "Sustainability", framing: 19, text: 30 },
    { name: "Climate adaptation", framing: 12, text: 13 },
    { name: "Sustainability science", framing: 1, text: 3 },
    { name: "Coupled human-natural systems", framing: 2, text: 2 },
    { name: "Risk assessment", framing: 1, text: 1 },
    { name: "Climate risk", framing: 1, text: 1 },
    { name: "Environmental economics", framing: 0, text: 0 }
  ]
};
