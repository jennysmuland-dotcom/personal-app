:root {
  --bg-void: #030814;
  --bg-deep: #061124;
  --glass: rgba(11, 27, 54, 0.92);
  --glass-soft: rgba(17, 39, 75, 0.86);
  --ink: #f8fafc;
  --muted: #8da2c0;
  --line: rgba(125, 211, 252, 0.22);
  --line-bright: rgba(125, 211, 252, 0.52);
  --cyan: #38bdf8;
  --teal: #2dd4bf;
  --indigo: #818cf8;
  --amber: #fbbf24;
  --orange: #fb923c;
  --rose: #fb7185;
  --radius-lg: 14px;
  --radius-md: 10px;
  --radius-pill: 999px;
  --tap: 40px;
  --shadow-card: 0 12px 28px rgba(1, 6, 18, 0.58);
}

* { box-sizing: border-box; }

html, body {
  margin: 0;
  width: 100%;
  max-width: 100%;
  min-height: 100dvh;
  overflow-x: hidden;
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 13.5px;
  line-height: 1.35;
  color: var(--ink);
  background:
    radial-gradient(circle at 18% 0%, rgba(29, 78, 216, 0.32) 0%, transparent 48%),
    radial-gradient(circle at 86% 12%, rgba(14, 165, 233, 0.16) 0%, transparent 42%),
    linear-gradient(180deg, var(--bg-deep) 0%, var(--bg-void) 100%);
}

.biome-shell {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  min-height: 100dvh;
  padding: max(8px, env(safe-area-inset-top)) 10px 80px;
}

.biome-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 9px 11px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, rgba(9, 22, 46, 0.98), rgba(18, 45, 89, 0.96));
  border: 1px solid var(--line);
  box-shadow: var(--shadow-card);
}

.biome-brand { display: flex; align-items: center; gap: 8px; min-width: 0; }
.biome-brand-title { font-size: 0.95rem; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; }
.biome-brand-sub { font-size: 0.65rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; }

.biome-date-pill {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 0 10px;
  border-radius: var(--radius-pill);
  background: rgba(7, 18, 38, 0.92);
  border: 1px solid var(--line);
  color: #e0f2fe;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
}

.biome-subtabs {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  padding: 4px;
  margin: 8px 0 10px;
  border-radius: var(--radius-md);
  background: rgba(6, 15, 32, 0.92);
  border: 1px solid var(--line);
  scrollbar-width: none;
}
.biome-subtabs::-webkit-scrollbar { display: none; }

.biome-subtab {
  flex: 1 0 auto;
  min-height: 32px;
  padding: 0 8px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted);
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}
.biome-subtab.is-active {
  color: #f0f9ff;
  background: linear-gradient(135deg, rgba(2, 132, 199, 0.35), rgba(79, 70, 229, 0.35));
  border-color: var(--line-bright);
}

.biome-card {
  background: var(--glass);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 11px 12px;
  margin-bottom: 10px;
  box-shadow: var(--shadow-card);
}
.biome-card.accent-cyan { border-left: 3px solid var(--cyan); }
.biome-card.accent-teal { border-left: 3px solid var(--teal); }
.biome-card.accent-amber { border-left: 3px solid var(--amber); }
.biome-card.accent-orange { border-left: 3px solid var(--orange); }
.biome-card.accent-indigo { border-left: 3px solid var(--indigo); }

.biome-card.celestial-hero {
  background:
    radial-gradient(circle at 14% 18%, rgba(251, 191, 36, 0.18), transparent 40%),
    radial-gradient(circle at 86% 14%, rgba(129, 140, 248, 0.28), transparent 45%),
    linear-gradient(155deg, #091533 0%, #13285c 58%, #1a3b7a 100%);
  border-color: rgba(165, 180, 252, 0.42);
}

.biome-card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 8px; }
.biome-card-title { font-size: 0.74rem; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #e2e8f0; }

.biome-sync-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 10px;
  border-radius: var(--radius-md);
  background: rgba(13, 148, 136, 0.16);
  border: 1px solid rgba(45, 212, 191, 0.38);
  font-size: 0.72rem;
  color: #99f6e4;
  margin-bottom: 8px;
}

.biome-metrics-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; }
.biome-metrics-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }

.biome-metric {
  padding: 7px 6px;
  border-radius: var(--radius-md);
  background: rgba(5, 14, 30, 0.84);
  border: 1px solid rgba(125, 211, 252, 0.16);
  text-align: center;
}
.biome-metric-label { font-size: 0.6rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
.biome-metric-val { font-size: 0.78rem; font-weight: 800; color: #f8fafc; margin-top: 1px; }

.biome-dial-wrap { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.biome-dial-svg {
  width: 100%;
  max-width: 420px;
  height: auto;
  display: block;
  border-radius: 16px;
  background: radial-gradient(circle at 50% 45%, #122b57 0%, #071329 68%, #030814 100%);
  border: 1px solid rgba(125, 211, 252, 0.25);
}

.biome-legend-bar {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: var(--radius-md);
  background: rgba(5, 14, 30, 0.86);
  border: 1px solid rgba(125, 211, 252, 0.2);
}

.biome-legend-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 30px;
  padding: 0 10px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(125, 211, 252, 0.28);
  background: rgba(15, 34, 68, 0.85);
  color: #e2e8f0;
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  cursor: pointer;
}
.biome-legend-btn.is-active { background: rgba(56, 189, 248, 0.24); border-color: var(--cyan); color: #fff; }

.biome-align-box {
  width: 100%;
  padding: 8px 10px;
  border-radius: var(--radius-md);
  background: rgba(6, 16, 34, 0.92);
  border: 1px solid rgba(125, 211, 252, 0.2);
}
.biome-align-head { display: flex; justify-content: space-between; font-size: 0.68rem; font-weight: 800; letter-spacing: 0.04em; color: #bae6fd; margin-bottom: 5px; }

/* Horizontal 4-box strip (no vertical scroll box) */
.biome-summary-strip {
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 6px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  padding-bottom: 2px;
  scrollbar-width: none;
}
.biome-summary-strip::-webkit-scrollbar { display: none; }

.biome-summary-box {
  flex: 1 0 0;
  min-width: 104px;
  scroll-snap-align: start;
  padding: 8px 8px;
  border-radius: var(--radius-md);
  background: linear-gradient(160deg, rgba(13, 30, 60, 0.96), rgba(6, 15, 32, 0.98));
  border: 1px solid rgba(125, 211, 252, 0.2);
  border-top: 3px solid var(--cyan);
}
.biome-summary-box.sleep { border-top-color: var(--indigo); }
.biome-summary-box.work { border-top-color: var(--cyan); }
.biome-summary-box.move { border-top-color: var(--orange); }
.biome-summary-box.leisure { border-top-color: var(--teal); }
.biome-summary-k { font-size: 0.63rem; font-weight: 800; text-transform: uppercase; color: #e2e8f0; white-space: nowrap; }
.biome-summary-v { font-size: 0.88rem; font-weight: 800; color: #fff; margin-top: 2px; white-space: nowrap; }
.biome-summary-sub { font-size: 0.59rem; color: var(--muted); margin-top: 2px; line-height: 1.25; }

.biome-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--radius-md);
  background: var(--glass-soft);
  border: 1px solid rgba(125, 211, 252, 0.16);
  margin-bottom: 6px;
}
.biome-row.is-done { background: rgba(13, 148, 136, 0.18); border-color: rgba(45, 212, 191, 0.45); }
.biome-row.is-done .biome-row-title { text-decoration: line-through; color: var(--muted); }
.biome-row-main { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
.biome-row-title { font-weight: 700; font-size: 0.82rem; }
.biome-row-meta { font-size: 0.72rem; color: var(--muted); margin-top: 2px; }

.biome-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  font-size: 0.64rem;
  font-weight: 800;
  text-transform: uppercase;
  background: rgba(56, 189, 248, 0.16);
  color: #bae6fd;
  border: 1px solid rgba(56, 189, 248, 0.32);
  white-space: nowrap;
}
.biome-pill.fixed { background: rgba(99, 102, 241, 0.25); color: #c7d2fe; border-color: rgba(129, 140, 248, 0.5); }
.biome-pill.flex { background: rgba(245, 158, 11, 0.22); color: #fde68a; border-color: rgba(251, 191, 36, 0.45); }
.biome-pill.ok { background: rgba(20, 184, 166, 0.22); color: #99f6e4; border-color: rgba(45, 212, 191, 0.48); }

.biome-btn {
  min-height: 32px;
  padding: 0 10px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line);
  background: rgba(22, 48, 92, 0.85);
  color: var(--ink);
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}
.biome-btn.primary { background: linear-gradient(135deg, #0284c7, #4f46e5); border-color: transparent; color: #fff; }
.biome-btn.ok { background: rgba(13, 148, 136, 0.35); border-color: rgba(45, 212, 191, 0.6); color: #99f6e4; }
.biome-btn.danger { background: rgba(159, 18, 57, 0.38); border-color: rgba(251, 113, 133, 0.5); color: #fecdd3; }
.biome-btn.icon-only { width: 32px; padding: 0; display: inline-flex; align-items: center; justify-content: center; }

.biome-rep-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 5px; width: 100%; margin-top: 6px; }
.biome-meter { height: 7px; border-radius: var(--radius-pill); background: rgba(4, 11, 24, 0.9); overflow: hidden; }
.biome-meter > span { display: block; height: 100%; background: linear-gradient(90deg, var(--cyan), var(--teal)); }

.biome-receipt {
  margin-top: 6px;
  padding: 6px 9px;
  border-radius: var(--radius-md);
  background: rgba(13, 148, 136, 0.18);
  border: 1px solid rgba(45, 212, 191, 0.45);
  color: #99f6e4;
  font-size: 0.72rem;
  font-weight: 600;
}

.biome-hidden-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 11px;
  border-radius: var(--radius-md);
  background: rgba(13, 148, 136, 0.14);
  border: 1px dashed rgba(45, 212, 191, 0.5);
  margin-bottom: 8px;
  font-size: 0.76rem;
}

.biome-buffer { margin: 2px 0 6px 8px; padding: 4px 8px; border-left: 2px dashed rgba(251, 191, 36, 0.65); font-size: 0.7rem; color: #fde68a; }
.biome-input, .biome-select, .biome-textarea { width: 100%; min-height: var(--tap); padding: 8px 10px; border-radius: var(--radius-md); border: 1px solid var(--line); background: rgba(4, 11, 24, 0.92); color: var(--ink); font-size: 0.84rem; }
.biome-textarea { min-height: 82px; resize: vertical; }
.biome-svg-box { width: 100%; border-radius: var(--radius-md); background: rgba(4, 11, 24, 0.92); border: 1px solid rgba(125, 211, 252, 0.16); display: block; }

.biome-bottom-nav {
  position: fixed;
  left: 0; right: 0; bottom: 0;
  z-index: 60;
  display: flex;
  justify-content: space-around;
  gap: 2px;
  padding: 6px 6px calc(6px + env(safe-area-inset-bottom));
  background: rgba(4, 10, 22, 0.97);
  border-top: 1px solid var(--line);
}
.biome-bottom-nav button {
  flex: 1 1 0;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--muted);
  font-size: 0.64rem;
  font-weight: 700;
  padding: 4px 2px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
}
.biome-bottom-nav button.is-active { color: var(--cyan); background: rgba(56, 189, 248, 0.15); }
.is-hidden { display: none !important; }
