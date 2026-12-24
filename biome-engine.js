(function (global) {
  "use strict";

  const STORAGE_KEY = "jenny_hub_biome_engine_v1";
  const DEFAULT_EXEC_URL =
    "https://script.google.com/macros/s/AKfycbzNp6D5bpDmY0UAfOzxZUxezIq_ZLM-m_iaKJHvWPfKhPYqv2OaKtcu_Lunkwk5Xa9Z/exec";
  const DEFAULT_SYNC_KEY = "smuland2026";
  const DEFAULT_SLEEP = { startHour: 22, endHour: 5 };
  const TASK_LIMIT = 500;

  const DEFAULT_BLOCK = [
    "politico.com", "axios.com", "mygym.com", "susie wiles",
    "calendar-notification@google.com", "nytimes.com", "rescueme.org",
    "uber.com", "hearthdisplay.com", "espnmail.com", "newyorker.com",
    "spotify.com", "insiderintelligence.com", "nextdoor.com", "everbridge.net"
  ];
  const DEFAULT_PRIO = [
    "statefarm.com", "wiles", "mdot.maryland.gov", "mva", "evite.com",
    "parentsquare.com", "nazzaro", "payzer.com", "embarkwealth.com",
    "qoswim.captynmail.com", "joffreyworkshop.enrollioapp6.com",
    "nyulangone.org", "ameriprise.com", "passport", "insurance"
  ];

  const DEFAULT_GOALS = [
    { id: "m_wake", label: "Wake up", section: "morning", points: 2, target: 1, timerSeconds: 0 },
    { id: "m_meds", label: "Take medicine", section: "morning", points: 5, target: 1, timerSeconds: 0 },
    { id: "m_walk", label: "Walk for 30m on walking pad", section: "morning", points: 12, target: 1, timerSeconds: 1800 },
    { id: "m_brush", label: "Brush teeth", section: "morning", points: 3, target: 1, timerSeconds: 0 },
    { id: "m_bed", label: "Make bed", section: "morning", points: 3, target: 1, timerSeconds: 0 },
    { id: "m_face", label: "Wash face", section: "morning", points: 3, target: 1, timerSeconds: 0 },
    { id: "m_changed", label: "Get changed", section: "morning", points: 3, target: 1, timerSeconds: 0 },
    { id: "m_hydrate", label: "Hydrate & electrolytes", section: "morning", points: 4, target: 1, timerSeconds: 0 },
    { id: "s_swings", label: "100 Kettlebell Swings", section: "strength", points: 18, target: 100, timerSeconds: 0 },
    { id: "s_squats", label: "50 Squats", section: "strength", points: 14, target: 50, timerSeconds: 0 },
    { id: "n_vibe", label: "Sit on vibration plate", section: "night", points: 6, target: 1, timerSeconds: 0 },
    { id: "n_tea", label: "Drink tea", section: "night", points: 3, target: 1, timerSeconds: 0 },
    { id: "n_meds", label: "Take medicine", section: "night", points: 5, target: 1, timerSeconds: 0 },
    { id: "n_face", label: "Wash face", section: "night", points: 3, target: 1, timerSeconds: 0 },
    { id: "n_brush", label: "Brush teeth", section: "night", points: 3, target: 1, timerSeconds: 0 },
    { id: "n_serum", label: "Use hair serum", section: "night", points: 3, target: 1, timerSeconds: 0 },
    { id: "n_read", label: "Read for 10m (instead of TV)", section: "night", points: 8, target: 1, timerSeconds: 600 },
    { id: "n_gratitude", label: "Daily Gratitude prompt", section: "night", points: 5, target: 1, timerSeconds: 0 },
    { id: "n_stretch", label: "Evening cool-down / stretch", section: "night", points: 4, target: 1, timerSeconds: 0 }
  ];

  const SEED_CUES = [
    { id: "cue_takostudy", title: "NYU Langone TakoStudy: Registry follow-up", sender: "TakoStudy@nyulangone.org", dueDate: "", dueLabel: "Dec 22", cue: "Follow-Up", nextDeadline: "Suggested: Dec 28", bodyPreview: "Takotsubo registry follow-up.", source: "cue" },
    { id: "cue_nazzaro_winter", title: "Pamela Nazzaro (ParentSquare): TMES Winter Challenge", sender: "donotreply@parentsquare.com", dueDate: "2026-12-21", dueLabel: "Dec 21–Break", cue: "School", nextDeadline: "Track reading logs", bodyPreview: "Winter Reading Challenge.", source: "cue" },
    { id: "cue_gk_dec28", title: "GK Mechanical: Appointment arrival window", sender: "deliveries@payzer.com", dueDate: "2026-12-28", dueLabel: "Dec 28 · 12–2pm", cue: "VIP / Critical", nextDeadline: "Confirm home access Dec 28", bodyPreview: "12201 Galesville Dr arrival window.", source: "cue" },
    { id: "cue_qosa_meet", title: "QOSA: PVS January Open Meet sign-ups", sender: "no-reply@qoswim.captynmail.com", dueDate: "2027-01-03", dueLabel: "Due Jan 3", cue: "Action", nextDeadline: "Register by Sun, Jan 3", bodyPreview: "January Open Meet sign-ups.", source: "cue" },
    { id: "cue_joffrey_jan9", title: "Joffrey Workshop: Bella Ballet registration", sender: "info@joffreyworkshop.enrollioapp6.com", dueDate: "2027-01-09", dueLabel: "Jan 9–10", cue: "Family", nextDeadline: "Sat/Sun workshop", bodyPreview: "Bella Ballet workshop.", source: "cue" }
  ];

  const DEFAULT_MEALS = [
    { id: "meal_chicken_broc", title: "Chicken with broccoli & pasta", prepMin: 35, notes: "Boil pasta & steam broccoli together.", items: [{ name: "Chicken", qty: 1, alloc: "planned", aisle: "Meat Case · Wegmans" }, { name: "Broccoli", qty: 2, alloc: "planned", aisle: "Produce · Wegmans" }] },
    { id: "meal_chili", title: "Chili (One-Pot)", prepMin: 30, notes: "Takes ~30m total; cheddar bag is flex.", items: [{ name: "Ground meat", qty: 1, alloc: "planned", aisle: "Meat Case · Wegmans" }, { name: "Cheddar cheese (8oz bag)", qty: 8, alloc: "free", aisle: "Dairy · Instacart" }] },
    { id: "meal_steak_peppers", title: "Steak with peppers & rice", prepMin: 35, notes: "Sear steak while peppers & rice finish.", items: [{ name: "Steak", qty: 1, alloc: "planned", aisle: "Meat Case · Wegmans" }, { name: "Bell peppers", qty: 3, alloc: "planned", aisle: "Produce · Wegmans" }] },
    { id: "meal_tortellini", title: "Tortellini night", prepMin: 15, notes: "Fastest weeknight option.", items: [{ name: "Tortellini", qty: 1, alloc: "planned", aisle: "Aisle 7 · Wegmans" }] },
    { id: "meal_shrimp_linguine", title: "Linguine with shrimp & peas", prepMin: 20, notes: "Toss shrimp & peas at the end.", items: [{ name: "Shrimp", qty: 1, alloc: "planned", aisle: "Seafood · Wegmans" }] }
  ];

  const STAPLES_CART = ["Olive oil", "Kosher salt", "Black pepper", "Garlic", "Butter"];

  const state = {
    todayKey: "2026-12-23",
    dayOffset: 0,
    execUrl: DEFAULT_EXEC_URL,
    syncKey: DEFAULT_SYNC_KEY,
    stepGoal: 11000,
    targetDays7d: 5,
    pointsPerFullDay: 25,
    kbWeightKg: 16,
    kbStrokeMode: 2,
    cycleStartDate: "2026-12-14",
    cycleLength: 28,
    showHiddenSections: false,
    hiddenSectionsByDay: {},
    goals: DEFAULT_GOALS,
    habitDays: {},
    dirtyHabitDays: {},
    stepsByDay: {},
    sleepByDay: {},
    sleepMetrics: {},
    fitnessByDay: {},
    activityLogsByDay: {},
    adhocByDay: {},
    mealsLibrary: DEFAULT_MEALS,
    mealInventory: [{ id: "inv_cheddar", name: "Cheddar cheese (8oz bag)", qty: 8, unit: "oz", allocation: "free", status: "ok" }],
    cookLog: [],
    cartChecked: Object.fromEntries(STAPLES_CART.map((x) => [x, true])),
    selfTasks: [],
    completedTaskIds: [],
    clearedTaskIds: [],
    expandedTaskIds: ["cue_takostudy"],
    allDayDeadlines: [],
    domainRules: { block: DEFAULT_BLOCK, prioritize: DEFAULT_PRIO },
    syncedTasks: [],
    calendarEvents: [],
    journalCategories: ["Physiology", "Stress & Load", "Family Logistics", "Sleep & Rest", "Gratitude"],
    journalEntries: [],
    gratitudeByDay: {},
    learningMemory: [],
    newsFeed: [],
    savedNews: [],
    syncMeta: {},
    lastSyncAt: 0,
    context: { moonName: "Waning Gibbous", illumination: 97, weather: "Forecast pending" }
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved) Object.assign(state, saved);
  } catch (_) {}

  const activeTimers = {};
  let syncInFlight = null;

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function activeKey() {
    const d = new Date(state.todayKey + "T12:00:00");
    d.setDate(d.getDate() + state.dayOffset);
    return d.toISOString().slice(0, 10);
  }

  function fmtDate(dk) {
    const d = new Date(dk + "T12:00:00");
    return isNaN(d.getTime()) ? dk : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function fmtMins(m) {
    const n = ((m % 1440) + 1440) % 1440;
    return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
  }

  function fmtSec(s) {
    const v = Math.max(0, Number(s || 0));
    return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`;
  }

  function ensureHabitDay(dk) {
    if (!state.habitDays[dk]) state.habitDays[dk] = { checked: {}, reps: {}, timers: {} };
    state.habitDays[dk].checked = state.habitDays[dk].checked || {};
    state.habitDays[dk].reps = state.habitDays[dk].reps || {};
    state.habitDays[dk].timers = state.habitDays[dk].timers || {};
    return state.habitDays[dk];
  }

  function setReceipt(elId, text) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = text;
    el.classList.remove("is-hidden");
  }

  async function postBox(action, payload, label, receiptId) {
    saveLocal();
    const stamp = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    if (receiptId) setReceipt(receiptId, `Saving ${label} (${fmtDate(activeKey())} · ${stamp})...`);
    try {
      const res = await fetch(state.execUrl, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(Object.assign({ key: state.syncKey, action }, payload || {}))
      });
      const out = JSON.parse(await res.text());
      if (!out.ok) throw new Error(out.error || "save_failed");
      if (action === "saveHabits" && payload?.habitDays) {
        Object.keys(payload.habitDays).forEach((k) => delete state.dirtyHabitDays[k]);
      }
      if (action === "syncHealthExport") {
        state.syncMeta.health_export_status = `imported_${out.imported || 0}_rows`;
        if (receiptId) setReceipt(receiptId, `Health Data Export synced (${out.imported || 0} rows) at ${stamp}`);
        await pullWarehouse(false, true);
      } else if (receiptId) {
        setReceipt(receiptId, `Saved ${label} for ${fmtDate(activeKey())} at ${stamp} · Warehouse OK`);
      }
      saveLocal();
      return out;
    } catch (e) {
      if (receiptId) setReceipt(receiptId, `Saved locally for ${fmtDate(activeKey())} at ${stamp} (${e.message})`);
      return { ok: false, error: e.message };
    }
  }

  async function pullWarehouse(rerender = true, force = false) {
    if (syncInFlight) return syncInFlight;
    const minGapMs = 60 * 1000;
    if (!force && state.lastSyncAt && Date.now() - state.lastSyncAt < minGapMs) {
      return { ok: true, cached: true };
    }
    syncInFlight = (async () => {
      try {
        const res = await fetch(`${state.execUrl}?key=${encodeURIComponent(state.syncKey)}&_t=${Date.now()}`, {
          cache: "no-store",
          redirect: "follow"
        });
        const data = JSON.parse(await res.text());
        if (!data.ok) throw new Error(data.error || "unauthorized");
        if (data.todayKey) state.todayKey = data.todayKey;
        if (data.context) Object.assign(state.context, data.context);
        if (Array.isArray(data.goals) && data.goals.length) state.goals = data.goals;
        if (data.habitDays) {
          Object.keys(data.habitDays).forEach((dk) => {
            if (!state.dirtyHabitDays[dk]) state.habitDays[dk] = data.habitDays[dk];
          });
        }
        if (data.stepsByDay) Object.assign(state.stepsByDay, data.stepsByDay);
        if (data.sleepByDay) Object.assign(state.sleepByDay, data.sleepByDay);
        if (data.sleepMetrics) Object.assign(state.sleepMetrics, data.sleepMetrics);
        if (data.fitnessByDay) Object.assign(state.fitnessByDay, data.fitnessByDay);
        if (data.activityLogsByDay) Object.assign(state.activityLogsByDay, data.activityLogsByDay);
        if (data.calendarSlots) Object.assign(state.adhocByDay, data.calendarSlots);
        if (Array.isArray(data.cookLog) && data.cookLog.length) state.cookLog = data.cookLog;
        if (Array.isArray(data.mealInventory) && data.mealInventory.length) state.mealInventory = data.mealInventory;
        if (Array.isArray(data.learningMemory)) state.learningMemory = data.learningMemory;
        if (Array.isArray(data.journalEntries)) state.journalEntries = data.journalEntries;
        if (Array.isArray(data.newsFeed)) state.newsFeed = data.newsFeed;
        if (Array.isArray(data.savedNews)) state.savedNews = data.savedNews;
        if (Array.isArray(data.calendarEvents)) state.calendarEvents = data.calendarEvents;
        if (Array.isArray(data.syncedTasks)) state.syncedTasks = data.syncedTasks.slice(0, TASK_LIMIT);
        if (data.syncMeta) Object.assign(state.syncMeta, data.syncMeta);
        state.lastSyncAt = Date.now();
        saveLocal();
        if (rerender && typeof global.onBiomeRender === "function") global.onBiomeRender();
        return data;
      } catch (e) {
        return { ok: false, error: e.message };
      } finally {
        syncInFlight = null;
      }
    })();
    return syncInFlight;
  }

  function startAutoSync() {
    pullWarehouse(true, false);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") pullWarehouse(true, false);
    });
    global.setInterval(() => {
      if (document.visibilityState === "visible") pullWarehouse(true, false);
    }, 15 * 60 * 1000);
  }

  function renderCircadianDial(svgId, dk, modeFilter = "all") {
    const svg = document.getElementById(svgId);
    if (!svg) return;

    const sl = state.sleepByDay[dk] || DEFAULT_SLEEP;
    const cx = 220, cy = 220;
    const rIn = 84, rOut = 166, rCore = 56, rWave = 75;

    const rad = (h) => ((h / 24) * 360 - 90) * (Math.PI / 180);
    const pt = (h, r) => [cx + r * Math.cos(rad(h)), cy + r * Math.sin(rad(h))];

    const slices = [
      { id: "sleep", h1: sl.startHour, h2: sl.endHour > sl.startHour ? sl.endHour : sl.endHour + 24, kind: "fixed", icon: "🌙", line1: "SLEEP", line2: "9.0h", line3: "[Fixed]", fill: "#282a6b", stroke: "#818cf8" },
      { id: "morn",  h1: 6.0, h2: 8.5,  kind: "fixed", icon: "☀️", line1: "MORNING", line2: "1.5h", line3: "Cortisol", fill: "#b45309", stroke: "#fbbf24" },
      { id: "focus", h1: 8.5, h2: 12.0, kind: "fixed", icon: "💻", line1: "DEEP WORK", line2: "4.0h", line3: "Peak", fill: "#0369a1", stroke: "#38bdf8" },
      { id: "lunch", h1: 12.0, h2: 13.5, kind: "flex", icon: "🥗", line1: "LUNCH", line2: "1.0h", line3: "Flex", fill: "#a16207", stroke: "#fde047" },
      { id: "flexw", h1: 13.5, h2: 16.8, kind: "flex", icon: "🗓", line1: "FLEX WORK", line2: "3.5h", line3: "Meetings", fill: "#0f766e", stroke: "#2dd4bf" },
      { id: "move",  h1: 16.8, h2: 18.5, kind: "fixed", icon: "🏋️", line1: "VITALITY", line2: "1.5h", line3: "Swings", fill: "#c2410c", stroke: "#fb923c" },
      { id: "fam",   h1: 18.5, h2: 20.8, kind: "flex",  icon: "🍽", line1: "DINNER", line2: "2.5h", line3: "Family", fill: "#9d174d", stroke: "#f472b6" },
      { id: "wind",  h1: 20.8, h2: 22.0, kind: "flex",  icon: "🕯", line1: "WIND-DOWN", line2: "2.0h", line3: "Melatonin", fill: "#5b21b6", stroke: "#c4b5fd" }
    ];

    const wedgeSvg = slices.map((s) => {
      const span = ((s.h2 - s.h1) % 24 + 24) % 24 || 24;
      const steps = Math.max(1, Math.ceil(span / 12));
      const dimmed = modeFilter !== "all" && modeFilter !== s.kind;
      const opacity = dimmed ? 0.22 : 0.92;
      const dash = s.kind === "flex" ? 'stroke-dasharray="6 3"' : "";
      const paths = [];
      for (let i = 0; i < steps; i++) {
        const a = s.h1 + (span * i) / steps;
        const b = s.h1 + (span * (i + 1)) / steps;
        const lg = (b - a) > 12 ? 1 : 0;
        const [x1, y1] = pt(a, rOut), [x2, y2] = pt(b, rOut);
        const [x3, y3] = pt(b, rIn), [x4, y4] = pt(a, rIn);
        paths.push(
          `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut} ${rOut} 0 ${lg} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rIn} ${rIn} 0 ${lg} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z" fill="${s.fill}" fill-opacity="${opacity}" stroke="${s.stroke}" stroke-width="1.5" ${dash}/>`
        );
      }

      const midH = s.h1 + span / 2;
      const [ix, iy] = pt(midH, rOut - 22);
      const [t1x, t1y] = pt(midH, rOut - 44);
      const [t2x, t2y] = pt(midH, rOut - 58);
      const [t3x, t3y] = pt(midH, rOut - 70);

      return [
        paths.join(""),
        `<g opacity="${dimmed ? 0.35 : 1}">`,
        `  <text x="${ix.toFixed(1)}" y="${iy.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="14">${s.icon}</text>`,
        `  <text x="${t1x.toFixed(1)}" y="${t1y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#f8fafc" font-size="7.6" font-weight="800">${s.line1}</text>`,
        `  <text x="${t2x.toFixed(1)}" y="${t2y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#e0f2fe" font-size="7" font-weight="700">${s.line2}</text>`,
        `  <text x="${t3x.toFixed(1)}" y="${t3y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#cbd5e1" font-size="6.3" font-weight="600">${s.line3}</text>`,
        `</g>`
      ].join("");
    }).join("");

    const ticks = Array.from({ length: 24 }, (_, h) => {
      const [x1, y1] = pt(h, rOut + 3);
      const [x2, y2] = pt(h, rOut + (h % 3 === 0 ? 11 : 6));
      const [lx, ly] = pt(h, rOut + 22);
      const lbl = h % 2 === 0 ? String(h).padStart(2, "0") : "";
      return [
        `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(186,230,253,0.45)" stroke-width="${h % 6 === 0 ? 2 : 1}"/>`,
        lbl ? `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#cbd5e1" font-size="9.5" font-weight="700">${lbl}</text>` : ""
      ].join("");
    }).join("");

    const cardinals = [
      { h: 0, text: "☾ NIGHT", r: 204, fill: "#93c5fd" },
      { h: 6, text: "DAWN ☀", r: 206, fill: "#fde68a" },
      { h: 12, text: "SOLAR NOON", r: 204, fill: "#fbbf24" },
      { h: 18, text: "SUNSET", r: 205, fill: "#fdba74" }
    ].map(({ h, text, r, fill }) => {
      const [x, y] = pt(h, r);
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="${fill}" font-size="8.5" font-weight="800">${text}</text>`;
    }).join("");

    const wavePts = [];
    for (let i = 0; i <= 96; i++) {
      const h = (i / 96) * 24;
      const alert = 0.55 * Math.exp(-Math.pow((h - 10.5) / 3.0, 2)) + 0.35 * Math.exp(-Math.pow((h - 17.5) / 2.0, 2));
      const [x, y] = pt(h, rCore + 4 + (rWave - rCore - 4) * Math.min(1, 0.25 + alert));
      wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    const now = new Date();
    const clockStr = dk === state.todayKey
      ? `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
      : new Date(dk + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });

    svg.innerHTML = [
      `<circle cx="${cx}" cy="${cy}" r="${rOut + 12}" fill="none" stroke="rgba(125,211,252,0.18)" stroke-width="1.5"/>`,
      wedgeSvg,
      ticks,
      cardinals,
      `<polyline fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.92" points="${wavePts.join(" ")}"/>`,
      `<circle cx="${cx}" cy="${cy}" r="${rCore}" fill="#050e1f" stroke="rgba(56,189,248,0.75)" stroke-width="2"/>`,
      `<text x="${cx}" y="${cy - 13}" text-anchor="middle" fill="#f8fafc" font-size="16.5" font-weight="800">${clockStr}</text>`,
      `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-weight="700">${modeFilter === "all" ? "FLEXIBLE WORK" : modeFilter.toUpperCase()}</text>`,
      `<text x="${cx}" y="${cy + 17}" text-anchor="middle" fill="#99f6e4" font-size="6.8">Alertness: Steady</text>`
    ].join("");
  }

  function renderEnergyCurve(svgId) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    const curve = (fn, stroke, dash) => {
      const pts = [];
      for (let h = 0; h <= 24; h++) {
        const x = 22 + (h / 24) * 316;
        const y = 162 - fn(h) * 134;
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return `<polyline fill="none" stroke="${stroke}" stroke-width="2.5" ${dash ? `stroke-dasharray="${dash}"` : ""} points="${pts.join(" ")}"/>`;
    };
    const now = new Date();
    const nowX = 22 + ((now.getHours() + now.getMinutes() / 60) / 24) * 316;
    svg.innerHTML = [
      `<rect x="22" y="138" width="66" height="28" fill="rgba(79,70,229,0.25)"/>`,
      `<rect x="135" y="138" width="52" height="28" fill="rgba(56,189,248,0.18)"/>`,
      `<rect x="242" y="138" width="38" height="28" fill="rgba(251,146,60,0.2)"/>`,
      curve((h) => 0.14 + 0.84 * Math.exp(-Math.pow((h - 10.5) / 3.4, 2)) + 0.48 * Math.exp(-Math.pow((h - 17.5) / 2.1, 2)), "#38bdf8", ""),
      curve((h) => 0.08 + 0.78 * Math.exp(-Math.pow((h - 8) / 2.2, 2)), "#fbbf24", "5 3"),
      curve((h) => 0.08 + 0.72 * Math.exp(-Math.pow(((h + 2) % 24 - 2) / 3.2, 2)), "#818cf8", ""),
      `<line x1="${nowX.toFixed(1)}" y1="16" x2="${nowX.toFixed(1)}" y2="166" stroke="#fb7185" stroke-width="1.5" stroke-dasharray="3 2"/>`,
      `<text x="24" y="182" fill="#94a3b8" font-size="9">00:00</text><text x="172" y="182" fill="#94a3b8" font-size="9">12:00</text><text x="315" y="182" fill="#94a3b8" font-size="9">24:00</text>`
    ].join("");
  }

  function renderAnalyticsBars(svgId, dk) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const bars = days.map((lbl, i) => {
      const shift = [-12, 5, 8, -4, 15, 22, -8][i];
      const x = 24 + i * 46;
      const h = Math.abs(shift) * 2.2;
      const y = shift >= 0 ? 84 - h : 84;
      const fill = shift >= 0 ? "#38bdf8" : "#fb923c";
      return `<rect x="${x}" y="${y.toFixed(1)}" width="24" height="${h.toFixed(1)}" rx="4" fill="${fill}"/><text x="${x + 12}" y="138" text-anchor="middle" fill="#94a3b8" font-size="9">${lbl}</text>`;
    }).join("");
    const stepSum = [0, 1, 2, 3, 4, 5, 6].reduce((acc, idx) => {
      const d = new Date(dk + "T12:00:00");
      d.setDate(d.getDate() - (6 - idx));
      return acc + Number(state.stepsByDay[d.toISOString().slice(0, 10)] || 0);
    }, 0);
    svg.innerHTML = [
      `<line x1="16" y1="84" x2="344" y2="84" stroke="rgba(125,211,252,0.35)" stroke-width="1"/>`,
      bars,
      `<text x="20" y="20" fill="#bae6fd" font-size="10" font-weight="700">7d Reconciled Steps: ${stepSum.toLocaleString()}</text>`
    ].join("");
  }

  function renderLunarRings(svgId, dk) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    const cx = 180, cy = 165;
    const radii = [56, 76, 96, 116];
    const rings = radii.map((r, i) => {
      const alpha = 0.25 + i * 0.14;
      return [
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="12"/>`,
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fb7185" stroke-width="12" stroke-dasharray="42 400" stroke-dashoffset="-10" opacity="${alpha}"/>`,
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2dd4bf" stroke-width="12" stroke-dasharray="90 400" stroke-dashoffset="-56" opacity="${alpha}"/>`,
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fbbf24" stroke-width="12" stroke-dasharray="68 400" stroke-dashoffset="-152" opacity="${alpha}"/>`,
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#818cf8" stroke-width="12" stroke-dasharray="110 400" stroke-dashoffset="-226" opacity="${alpha}"/>`
      ].join("");
    }).join("");
    const diff = Math.floor((new Date(dk + "T12:00:00") - new Date((state.cycleStartDate || "2026-12-14") + "T12:00:00")) / 86400000);
    const len = Math.max(21, Number(state.cycleLength || 28));
    const cDay = ((diff % len) + len) % len + 1;
    svg.innerHTML = [
      rings,
      `<text x="${cx}" y="22" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="800">NEW MOON</text>`,
      `<text x="${cx}" y="318" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">FULL MOON</text>`,
      `<circle cx="${cx}" cy="${cy}" r="38" fill="#061124" stroke="rgba(251,191,36,0.5)" stroke-width="1.5"/>`,
      `<text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">DAY ${cDay}</text>`,
      `<text x="${cx}" y="${cy + 12}" text-anchor="middle" fill="#99f6e4" font-size="9">${state.context.moonName || "Lunar"}</text>`
    ].join("");
  }

  function renderHabitCards(containerId, bannerId, dk, opts) {
    const wrap = document.getElementById(containerId);
    const bannerWrap = document.getElementById(bannerId);
    if (!wrap) return;

    const hDay = ensureHabitDay(dk);
    const hiddenMap = state.hiddenSectionsByDay[dk] || {};
    const hiddenSecs = Object.keys(hiddenMap).filter((s) => hiddenMap[s]);

    if (bannerWrap) {
      bannerWrap.innerHTML = hiddenSecs.map((sec) =>
        `<div class="biome-hidden-banner"><span>✓ <strong>${sec.toUpperCase()}</strong> saved &amp; hidden for ${fmtDate(dk)}</span><button class="biome-btn ok" data-unhide="${sec}">Show</button></div>`
      ).join("");
      bannerWrap.querySelectorAll("[data-unhide]").forEach((b) => {
        b.onclick = () => {
          delete state.hiddenSectionsByDay[dk][b.dataset.unhide];
          saveLocal();
          if (typeof global.onBiomeRender === "function") global.onBiomeRender();
        };
      });
    }

    const secMeta = [
      { key: "morning", title: "Morning Routine", window: "07:00 – 08:30", accent: "accent-amber" },
      { key: "strength", title: "Strength & Step Pool", window: "17:00 – 18:30", accent: "accent-orange" },
      { key: "night", title: "Night Wind-Down", window: "21:00 – 23:00", accent: "accent-indigo" }
    ];

    wrap.innerHTML = "";
    secMeta.forEach((meta) => {
      if (hiddenMap[meta.key] && !state.showHiddenSections) return;
      const items = state.goals.filter((g) => g.section === meta.key);
      const isDoneSec = items.length > 0 && items.every((g) =>
        g.target > 1 ? Number(hDay.reps[g.id] || 0) >= g.target : !!hDay.checked[g.id]
      );

      const card = document.createElement("div");
      card.className = `biome-card ${meta.accent}`;
      card.innerHTML = `<div class="biome-card-head"><div><div class="biome-card-title">${meta.title}</div><div class="biome-row-meta">${meta.window}</div></div><button class="biome-btn primary" data-save-sec="${meta.key}">Save ${meta.key}</button></div>`;

      if (meta.key === "strength") {
        const steps = Number(state.stepsByDay[dk] || 0);
        const pool = Number(state.stepGoal || 11000) * 7;
        const sRow = document.createElement("div");
        sRow.className = "biome-row";
        sRow.style.flexDirection = "column";
        sRow.style.alignItems = "stretch";
        sRow.innerHTML = `<div class="biome-card-head" style="margin:0;"><strong>7-Day Step Pool · Today ${steps.toLocaleString()}</strong><button class="biome-btn ok" id="biomeSaveSteps">Save Steps</button></div><div class="biome-meter" style="margin-top:6px;"><span style="width:${Math.min(100, (steps / state.stepGoal) * 100)}%"></span></div><div class="biome-row-meta">Weekly target: ${pool.toLocaleString()} steps (Health Data Export compatible)</div><input class="biome-input" id="biomeStepsInput" type="number" value="${steps}" style="margin-top:6px;"/>`;
        sRow.querySelector("#biomeSaveSteps").onclick = () => {
          const val = Math.max(0, Number(sRow.querySelector("#biomeStepsInput").value || 0));
          state.stepsByDay[dk] = val;
          postBox("healthLog", { payload: { dateKey: dk, steps: val, source: "pwa_manual" } }, `${val.toLocaleString()} steps`, `biome_rec_${meta.key}`);
        };
        card.appendChild(sRow);
      }

      items.forEach((g) => {
        const row = document.createElement("div");
        row.className = "biome-row";
        row.style.flexDirection = "column";
        row.style.alignItems = "stretch";

        if (g.target > 1) {
          const reps = Number(hDay.reps[g.id] || 0);
          const done = reps >= g.target;
          if (done) row.classList.add("is-done");
          row.innerHTML = `<div class="biome-card-head" style="margin:0;"><span class="biome-row-title">${g.label}</span><div style="display:flex;gap:6px;align-items:center;"><span class="biome-pill ${done ? "ok" : ""}">Today: ${reps}/${g.target}</span><button class="biome-btn ok" data-save-item="${g.id}">Save</button></div></div><div class="biome-rep-grid"><button class="biome-btn" data-d="-10">-10</button><button class="biome-btn" data-d="10">+10</button><button class="biome-btn" data-d="20">+20</button><button class="biome-btn" data-d="50">+50</button><button class="biome-btn danger" data-d="0">Reset</button></div>`;
          row.querySelectorAll("[data-d]").forEach((btn) => {
            btn.onclick = () => {
              const d = btn.dataset.d;
              const next = d === "0" ? 0 : Math.max(0, reps + Number(d));
              hDay.reps[g.id] = next;
              hDay.checked[g.id] = next >= g.target;
              state.dirtyHabitDays[dk] = true;
              saveLocal();
              if (typeof global.onBiomeRender === "function") global.onBiomeRender();
            };
          });
          row.querySelector(`[data-save-item="${g.id}"]`).onclick = () => {
            state.dirtyHabitDays[dk] = true;
            postBox("saveHabits", { habitDays: { [dk]: hDay } }, `${g.label} (${hDay.reps[g.id] || 0})`, `biome_rec_${meta.key}`);
          };
        } else {
          const checked = !!hDay.checked[g.id];
          if (checked) row.classList.add("is-done");
          const timerHtml = g.timerSeconds
            ? `<button class="biome-btn" data-timer="${g.id}">${fmtSec(hDay.timers?.[g.id] ?? g.timerSeconds)} ${activeTimers[`${dk}:${g.id}`] ? "Pause" : "Timer"}</button>`
            : "";
          row.innerHTML = `<div class="biome-card-head" style="margin:0;"><label style="display:flex;gap:8px;align-items:center;cursor:pointer;"><input type="checkbox" ${checked ? "checked" : ""}/><span class="biome-row-title">${g.label}</span></label><div style="display:flex;gap:6px;">${timerHtml}<button class="biome-btn" data-save-item="${g.id}">Save</button></div></div>`;
          row.querySelector("input").onchange = (e) => {
            hDay.checked[g.id] = e.target.checked;
            state.dirtyHabitDays[dk] = true;
            saveLocal();
            if (typeof global.onBiomeRender === "function") global.onBiomeRender();
          };
          row.querySelector(`[data-save-item="${g.id}"]`).onclick = () => {
            state.dirtyHabitDays[dk] = true;
            postBox("saveHabits", { habitDays: { [dk]: hDay } }, g.label, `biome_rec_${meta.key}`);
          };
          const tBtn = row.querySelector("[data-timer]");
          if (tBtn) {
            tBtn.onclick = () => {
              const tKey = `${dk}:${g.id}`;
              if (activeTimers[tKey]) { clearInterval(activeTimers[tKey]); delete activeTimers[tKey]; if (typeof global.onBiomeRender === "function") global.onBiomeRender(); return; }
              hDay.timers = hDay.timers || {};
              if (hDay.timers[g.id] == null) hDay.timers[g.id] = g.timerSeconds;
              activeTimers[tKey] = setInterval(() => {
                const cur = hDay.timers[g.id];
                if (cur <= 1) { clearInterval(activeTimers[tKey]); delete activeTimers[tKey]; hDay.timers[g.id] = 0; hDay.checked[g.id] = true; state.dirtyHabitDays[dk] = true; saveLocal(); }
                else { hDay.timers[g.id] = cur - 1; }
                if (typeof global.onBiomeRender === "function") global.onBiomeRender();
              }, 1000);
            };
          }
        }
        card.appendChild(row);
      });

      const rec = document.createElement("div");
      rec.className = "biome-receipt is-hidden";
      rec.id = `biome_rec_${meta.key}`;
      card.appendChild(rec);

      card.querySelector(`[data-save-sec="${meta.key}"]`).onclick = async () => {
        state.dirtyHabitDays[dk] = true;
        await postBox("saveHabits", { habitDays: { [dk]: hDay } }, `${meta.title}`, `biome_rec_${meta.key}`);
        if (isDoneSec || (opts && opts.hideOnSave)) {
          state.hiddenSectionsByDay[dk] = state.hiddenSectionsByDay[dk] || {};
          state.hiddenSectionsByDay[dk][meta.key] = true;
          saveLocal();
          if (typeof global.onBiomeRender === "function") global.onBiomeRender();
        }
      };

      wrap.appendChild(card);
    });
  }

  global.BiomeEngine = {
    state,
    DEFAULT_MEALS,
    SEED_CUES,
    STAPLES_CART,
    activeKey,
    fmtDate,
    fmtMins,
    saveLocal,
    ensureHabitDay,
    setReceipt,
    postBox,
    pullWarehouse,
    startAutoSync,
    renderCircadianDial,
    renderEnergyCurve,
    renderAnalyticsBars,
    renderLunarRings,
    renderHabitCards
  };
})(window);
