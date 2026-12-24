(function (global) {
  "use strict";

  const STORAGE_KEY = "jenny_hub_biome_engine_v2";
  const DEFAULT_EXEC_URL =
    "https://script.google.com/macros/s/AKfycbzNp6D5bpDmY0UAfOzxZUxezIq_ZLM-m_iaKJHvWPfKhPYqv2OaKtcu_Lunkwk5Xa9Z/exec";
  const DEFAULT_SYNC_KEY = "smuland2026";
  const DEFAULT_SLEEP = { startHour: 22, endHour: 5 };
  const TASK_LIMIT = 500;

  const DEFAULT_DIAL_CATEGORIES = [
    { id: "sleep",    label: "Sleep",       icon: "🌙", color: "#282a6b", stroke: "#818cf8", mode: "fixed", hours: 9.0, h1: 22,   h2: 5,    keywords: ["sleep", "rest", "bed"] },
    { id: "exercise", label: "Exercising",  icon: "🏋️", color: "#c2410c", stroke: "#fb923c", mode: "fixed", hours: 1.5, h1: 17.0, h2: 18.5, keywords: ["walk", "pad", "kettle", "swim", "karate", "ballet", "gym", "workout", "swing", "squat", "exercise"] },
    { id: "working",  label: "Working",     icon: "💻", color: "#0369a1", stroke: "#38bdf8", mode: "fixed", hours: 4.0, h1: 8.5,  h2: 12.5, keywords: ["work", "office", "meeting", "call", "focus"] },
    { id: "cooking",  label: "Cooking",     icon: "🍳", color: "#a16207", stroke: "#fde047", mode: "flex",  hours: 1.0, h1: 12.5, h2: 13.5, keywords: ["cook", "meal", "chili", "pasta", "steak", "tortellini", "shrimp", "lunch", "prep"] },
    { id: "commute",  label: "Commute",     icon: "🚗", color: "#b45309", stroke: "#fbbf24", mode: "fixed", hours: 1.5, h1: 6.5,  h2: 8.5,  keywords: ["commute", "drive", "morning"] },
    { id: "bus",      label: "Bus Time",    icon: "🚌", color: "#0f766e", stroke: "#2dd4bf", mode: "flex",  hours: 3.5, h1: 13.5, h2: 17.0, keywords: ["bus", "pickup", "flex"] },
    { id: "family",   label: "Family Time", icon: "🍽", color: "#9d174d", stroke: "#f472b6", mode: "flex",  hours: 2.5, h1: 18.5, h2: 21.0, keywords: ["family", "dinner", "kids", "school"] },
    { id: "downtime", label: "Downtime",    icon: "🕯", color: "#5b21b6", stroke: "#c4b5fd", mode: "flex",  hours: 2.0, h1: 21.0, h2: 22.0, keywords: ["wind", "read", "tea", "down"] }
  ];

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
    { id: "m_walk", label: "15m Morning Sunlight & Walking Pad", section: "morning", points: 12, target: 1, timerSeconds: 900 },
    { id: "m_brush", label: "Brush teeth", section: "morning", points: 3, target: 1, timerSeconds: 0 },
    { id: "m_bed", label: "Make bed", section: "morning", points: 3, target: 1, timerSeconds: 0 },
    { id: "m_face", label: "Wash face", section: "morning", points: 3, target: 1, timerSeconds: 0 },
    { id: "m_changed", label: "Get changed", section: "morning", points: 3, target: 1, timerSeconds: 0 },
    { id: "m_hydrate", label: "Wake & Hydrate (500ml water + electrolytes)", section: "morning", points: 4, target: 1, timerSeconds: 300 },
    { id: "s_swings", label: "100 Kettlebell Swings (16kg)", section: "strength", points: 18, target: 100, timerSeconds: 0 },
    { id: "s_squats", label: "50 Bodyweight Squats", section: "strength", points: 14, target: 50, timerSeconds: 600 },
    { id: "n_vibe", label: "Sit on vibration plate", section: "night", points: 6, target: 1, timerSeconds: 0 },
    { id: "n_tea", label: "Drink tea", section: "night", points: 3, target: 1, timerSeconds: 0 },
    { id: "n_meds", label: "Take Night Medicine & Use Hair Serum", section: "night", points: 5, target: 1, timerSeconds: 0 },
    { id: "n_face", label: "Wash face", section: "night", points: 3, target: 1, timerSeconds: 0 },
    { id: "n_brush", label: "Brush teeth", section: "night", points: 3, target: 1, timerSeconds: 0 },
    { id: "n_screen", label: "Screen-Off & Dim Ambient Light (21:30)", section: "night", points: 4, target: 1, timerSeconds: 1800 },
    { id: "n_read", label: "Read for 10m (instead of TV)", section: "night", points: 8, target: 1, timerSeconds: 600 },
    { id: "n_gratitude", label: "Celestial Journal & Daily Gratitude (saves to journal)", section: "night", points: 5, target: 1, timerSeconds: 0 },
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
    stepGoal: 10000,
    targetDays7d: 5,
    pointsPerFullDay: 25,
    splurgeSpent: 6,
    allowanceEnabled: true,
    allowanceRate: 0.25,
    kbWeightKg: 16,
    kbStrokeMode: 2,
    cycleStartDate: "2026-12-14",
    cycleLength: 28,
    showHiddenSections: false,
    hiddenSectionsByDay: {},
    dialCategories: DEFAULT_DIAL_CATEGORIES,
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

  function resolveCategory(text, explicitId) {
    const cats = Array.isArray(state.dialCategories) && state.dialCategories.length
      ? state.dialCategories
      : DEFAULT_DIAL_CATEGORIES;
    if (explicitId) {
      const hit = cats.find((c) => c.id === explicitId);
      if (hit) return hit;
    }
    const hay = String(text || "").toLowerCase();
    for (let i = 0; i < cats.length; i++) {
      const kw = cats[i].keywords || [];
      if (kw.some((k) => hay.includes(String(k).toLowerCase()))) return cats[i];
    }
    return cats.find((c) => c.id === "downtime") || cats[0];
  }

  function dedupeHealthDays(rawStepsByDay) {
    const out = {};
    Object.keys(rawStepsByDay || {}).forEach((dk) => {
      const v = Number(rawStepsByDay[dk]);
      if (!isNaN(v) && v >= 0) out[dk] = v;
    });
    return out;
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
    if (!force && state.lastSyncAt && Date.now() - state.lastSyncAt < 60000) {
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
        if (Array.isArray(data.dialCategories) && data.dialCategories.length) state.dialCategories = data.dialCategories;
        if (Array.isArray(data.goals) && data.goals.length) state.goals = data.goals;
        if (data.habitDays) {
          Object.keys(data.habitDays).forEach((dk) => {
            if (!state.dirtyHabitDays[dk]) state.habitDays[dk] = data.habitDays[dk];
          });
        }
        if (data.stepsByDay) Object.assign(state.stepsByDay, dedupeHealthDays(data.stepsByDay));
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
    const cats = Array.isArray(state.dialCategories) && state.dialCategories.length
      ? state.dialCategories
      : DEFAULT_DIAL_CATEGORIES;
    const cx = 220, cy = 220, rIn = 84, rOut = 166, rCore = 54, rWave = 74;
    const rad = (h) => ((h / 24) * 360 - 90) * (Math.PI / 180);
    const pt = (h, r) => [cx + r * Math.cos(rad(h)), cy + r * Math.sin(rad(h))];

    const wedgeSvg = cats.map((cat) => {
      const h1 = cat.id === "sleep" ? sl.startHour : Number(cat.h1 ?? 12);
      const rawH2 = cat.id === "sleep" ? sl.endHour : Number(cat.h2 ?? (h1 + 1));
      const h2 = rawH2 > h1 ? rawH2 : rawH2 + 24;
      const span = ((h2 - h1) % 24 + 24) % 24 || 24;
      const dimmed = modeFilter !== "all" && modeFilter !== cat.mode;
      const dash = cat.mode === "flex" ? 'stroke-dasharray="5 3"' : "";
      const steps = Math.max(1, Math.ceil(span / 12));
      const paths = [];
      for (let i = 0; i < steps; i++) {
        const a = h1 + (span * i) / steps;
        const b = h1 + (span * (i + 1)) / steps;
        const lg = (b - a) > 12 ? 1 : 0;
        const [x1, y1] = pt(a, rOut), [x2, y2] = pt(b, rOut), [x3, y3] = pt(b, rIn), [x4, y4] = pt(a, rIn);
        paths.push(
          `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut} ${rOut} 0 ${lg} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rIn} ${rIn} 0 ${lg} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z" fill="${cat.color}" fill-opacity="${dimmed ? 0.22 : 0.92}" stroke="${cat.stroke}" stroke-width="1.4" ${dash}/>`
        );
      }
      const midH = h1 + span / 2;
      const [ix, iy] = pt(midH, rOut - 22);
      const [t1x, t1y] = pt(midH, rOut - 43);
      const [t2x, t2y] = pt(midH, rOut - 58);
      return [
        paths.join(""),
        `<g opacity="${dimmed ? 0.35 : 1}">`,
        `  <text x="${ix.toFixed(1)}" y="${iy.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="13">${cat.icon}</text>`,
        `  <text x="${t1x.toFixed(1)}" y="${t1y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#f8fafc" font-size="7.2" font-weight="800">${cat.label}</text>`,
        `  <text x="${t2x.toFixed(1)}" y="${t2y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#cbd5e1" font-size="6.2">${cat.hours}h · ${cat.mode}</text>`,
        `</g>`
      ].join("");
    }).join("");

    const ticks = Array.from({ length: 24 }, (_, h) => {
      const [x1, y1] = pt(h, rOut + 3), [x2, y2] = pt(h, rOut + (h % 3 === 0 ? 11 : 6)), [lx, ly] = pt(h, rOut + 22);
      return (
        `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(186,230,253,0.45)" stroke-width="${h % 6 === 0 ? 2 : 1}"/>` +
        (h % 2 === 0 ? `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#cbd5e1" font-size="9">${String(h).padStart(2, "0")}</text>` : "")
      );
    }).join("");

    const wavePts = Array.from({ length: 97 }, (_, i) => {
      const h = (i / 96) * 24;
      const alert = 0.55 * Math.exp(-Math.pow((h - 10.5) / 3.0, 2)) + 0.35 * Math.exp(-Math.pow((h - 17.5) / 2.0, 2));
      const [x, y] = pt(h, rCore + 4 + (rWave - rCore - 4) * Math.min(1, 0.25 + alert));
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");

    const now = new Date();
    const clockStr = dk === state.todayKey
      ? `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
      : fmtDate(dk).replace(", 2026", "");

    svg.innerHTML = [
      `<circle cx="${cx}" cy="${cy}" r="${rOut + 12}" fill="none" stroke="rgba(125,211,252,0.18)" stroke-width="1.5"/>`,
      wedgeSvg,
      ticks,
      `<polyline fill="none" stroke="#38bdf8" stroke-width="2" points="${wavePts}"/>`,
      `<circle cx="${cx}" cy="${cy}" r="${rCore}" fill="#050e1f" stroke="rgba(56,189,248,0.75)" stroke-width="2"/>`,
      `<text x="${cx}" y="${cy - 11}" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="800">${clockStr}</text>`,
      `<text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#7dd3fc" font-size="7" font-weight="700">${modeFilter === "all" ? "WAREHOUSE DIAL" : modeFilter.toUpperCase()}</text>`,
      `<text x="${cx}" y="${cy + 18}" text-anchor="middle" fill="#99f6e4" font-size="6.4">${cats.length} categories</text>`
    ].join("");
  }

  function renderEnergyCurve(svgId) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    const line = (fn, stroke, dash) =>
      `<polyline fill="none" stroke="${stroke}" stroke-width="2.2" ${dash ? `stroke-dasharray="${dash}"` : ""} points="${Array.from({ length: 25 }, (_, h) => `${(20 + (h / 24) * 320).toFixed(1)},${(156 - fn(h) * 126).toFixed(1)}`).join(" ")}"/>`;
    svg.innerHTML =
      line((h) => 0.14 + 0.84 * Math.exp(-Math.pow((h - 10.5) / 3.4, 2)) + 0.48 * Math.exp(-Math.pow((h - 17.5) / 2.1, 2)), "#38bdf8", "") +
      line((h) => 0.08 + 0.78 * Math.exp(-Math.pow((h - 8) / 2.2, 2)), "#fbbf24", "5 3") +
      line((h) => 0.08 + 0.72 * Math.exp(-Math.pow(((h + 2) % 24 - 2) / 3.2, 2)), "#818cf8", "");
  }

  function renderAnalyticsBars(svgId, dk) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const shifts = [-12, 5, 8, -4, 15, 22, -8];
    const stepSum = [0, 1, 2, 3, 4, 5, 6].reduce((acc, idx) => {
      const d = new Date(dk + "T12:00:00");
      d.setDate(d.getDate() - (6 - idx));
      return acc + Number(state.stepsByDay[d.toISOString().slice(0, 10)] || 0);
    }, 0);
    svg.innerHTML =
      `<line x1="16" y1="78" x2="344" y2="78" stroke="rgba(125,211,252,0.35)"/>` +
      days.map((lbl, i) => {
        const s = shifts[i], h = Math.abs(s) * 2, y = s >= 0 ? 78 - h : 78, x = 22 + i * 46;
        return `<rect x="${x}" y="${y}" width="24" height="${h}" rx="3" fill="${s >= 0 ? "#38bdf8" : "#fb923c"}"/><text x="${x + 12}" y="132" text-anchor="middle" fill="#94a3b8" font-size="8.5">${lbl}</text>`;
      }).join("") +
      `<text x="20" y="18" fill="#bae6fd" font-size="9.5" font-weight="700">7d Steps: ${stepSum.toLocaleString()}</text>`;
  }

  function renderLunarRings(svgId, dk) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    const cx = 180, cy = 155, radii = [54, 74, 94, 114];
    const rings = radii.map((r, i) =>
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#38bdf8" stroke-width="10" stroke-dasharray="110 260" opacity="${0.28 + i * 0.16}"/>`
    ).join("");
    const diff = Math.floor((new Date(dk + "T12:00:00") - new Date((state.cycleStartDate || "2026-12-14") + "T12:00:00")) / 86400000);
    const len = Math.max(21, Number(state.cycleLength || 28));
    const cDay = ((diff % len) + len) % len + 1;
    svg.innerHTML =
      `${rings}<circle cx="${cx}" cy="${cy}" r="36" fill="#061124" stroke="#fbbf24" stroke-width="1.5"/>` +
      `<text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">DAY ${cDay}</text>` +
      `<text x="${cx}" y="${cy + 11}" text-anchor="middle" fill="#99f6e4" font-size="8.5">${state.context.moonName || "Lunar"}</text>`;
  }

  function renderStepPoolCard(dk) {
    const base = new Date(dk + "T12:00:00");
    const dow = base.getDay();
    const mondayOffset = dow === 0 ? -6 : 1 - dow;
    const dayLabels = ["M", "T", "W", "Th", "F", "S", "Su"];
    const goal = Math.max(1000, Number(state.stepGoal || 10000));
    const poolTarget = goal * 7;
    let total = 0;

    const cols = dayLabels.map((lbl, i) => {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + mondayOffset + i);
      const key = d.toISOString().slice(0, 10);
      const steps = Number(state.stepsByDay[key] || 0);
      total += steps;
      const pct = Math.min(100, Math.round((steps / goal) * 72));
      const isCurrent = key === dk;
      const valText = steps > 0 ? `${(steps / 1000).toFixed(1)}k` : "---";
      return `<div class="biome-step-col ${isCurrent ? "is-current" : ""}"><div class="biome-step-val">${valText}</div><div class="biome-step-bar" style="height:${Math.max(8, pct)}px;"></div><div class="biome-step-day">${lbl}</div></div>`;
    }).join("");

    const poolPct = Math.min(100, Math.round((total / poolTarget) * 100));
    const benchmark = Math.round(poolTarget * 0.45);
    const delta = benchmark - total;
    const nudge = delta > 0
      ? `+${delta.toLocaleString()} steps needed today to meet mid-week pool benchmark · Source: Health Data Export`
      : `Mid-week pool benchmark met · Source: Health Data Export`;

    return [
      `<div class="biome-card accent-cyan">`,
      `  <div class="biome-card-head">`,
      `    <div><div class="biome-card-title">7-Day Step Pool</div><div style="font-size:1.05rem;font-weight:800;color:#7dd3fc;">${total.toLocaleString()} / ${poolTarget.toLocaleString()} <span style="font-size:0.72rem;color:var(--muted);">STEPS</span></div></div>`,
      `    <div style="text-align:right;"><div class="biome-row-meta" style="color:#99f6e4;font-weight:700;">SYNCED WITH HEALTH EXPORT</div><div style="font-size:0.8rem;font-weight:800;color:#5eead4;">${poolPct}% Pool Complete</div></div>`,
      `  </div>`,
      `  <div class="biome-meter"><span style="width:${poolPct}%"></span></div>`,
      `  <div class="biome-step-bars"><div class="biome-step-target-line"></div>${cols}</div>`,
      `  <div class="biome-card-footer-meta"><span>Pool Target: ${goal.toLocaleString()}/day</span><span>${nudge}</span></div>`,
      `</div>`
    ].join("");
  }

  function renderHabitCards(containerId, bannerId, dk) {
    const wrap = document.getElementById(containerId);
    const bannerWrap = document.getElementById(bannerId);
    if (!wrap) return;
    const hDay = ensureHabitDay(dk);
    const hiddenMap = state.hiddenSectionsByDay[dk] || {};
    const hiddenSecs = Object.keys(hiddenMap).filter((s) => hiddenMap[s]);

    if (bannerWrap) {
      bannerWrap.innerHTML = hiddenSecs.map((sec) =>
        `<div class="biome-hidden-banner"><span>✓ <strong>${sec.toUpperCase()}</strong> saved &amp; hidden</span><button class="biome-btn ok" data-unhide="${sec}">Show</button></div>`
      ).join("");
      bannerWrap.querySelectorAll("[data-unhide]").forEach((b) => {
        b.onclick = () => {
          delete state.hiddenSectionsByDay[dk][b.dataset.unhide];
          saveLocal();
          if (typeof global.onBiomeRender === "function") global.onBiomeRender();
        };
      });
    }

    const swingsItem = state.goals.find((g) => g.id === "s_swings");
    const swingsReps = Number(hDay.reps.s_swings || 0);
    const swingsRem = Math.max(0, Number(swingsItem?.target || 100) - swingsReps);
    const walkDone = !!hDay.checked.m_walk;
    const gratDone = !!hDay.checked.n_gratitude;

    const priorityCard = [
      `<div class="biome-card accent-amber">`,
      `  <div class="biome-card-head"><div class="biome-card-title">Priority Action Cues</div><span class="biome-pill warn">Rolling 5/7 Target</span></div>`,
      `  <div class="biome-priority-alert">⚠ CURRENT PRIORITY: 100 Kettlebell Swings (Strength Block) · ${swingsRem}/${Number(swingsItem?.target || 100)} remaining</div>`,
      `  <div class="biome-row-meta">⚡ Morning Sunlight &amp; Walking Pad · ${walkDone ? "Completed" : "Pending"}</div>`,
      `  <div class="biome-row-meta">☾ Celestial Journal &amp; Gratitude · ${gratDone ? "1/1 complete" : "0/1 complete"}</div>`,
      `</div>`
    ].join("");

    const secs = [
      { key: "morning",  title: "Morning Routine",  window: "07:00 – 08:30", accent: "accent-amber",  badge: "" },
      { key: "strength", title: "Strength Training", window: "17:00 – 18:30", accent: "accent-orange", badge: "★ KEY TARGET: 100 KETTLEBELL SWINGS" },
      { key: "night",    title: "Night Wind-Down",  window: "21:00 – 23:00", accent: "accent-indigo", badge: "" }
    ];

    const sectionsHtml = secs.map((meta) => {
      if (hiddenMap[meta.key] && !state.showHiddenSections) return "";
      const items = state.goals.filter((g) => g.section === meta.key);
      const doneItems = items.filter((g) => g.target > 1 ? Number(hDay.reps[g.id] || 0) >= g.target : !!hDay.checked[g.id]);
      const ptsDone = doneItems.reduce((sum, g) => sum + Number(g.points || 0), 0);
      const ptsPot = items.reduce((sum, g) => sum + Number(g.points || 0), 0);
      const pct = items.length ? Math.round((doneItems.length / items.length) * 100) : 0;

      const rowsHtml = items.map((g) => {
        if (g.target > 1) {
          const reps = Number(hDay.reps[g.id] || 0);
          const done = reps >= g.target;
          const timerChip = g.timerSeconds
            ? `<button class="biome-mini-btn ${activeTimers[`${dk}:${g.id}`] ? "ok" : ""}" data-timer="${g.id}">${fmtSec(hDay.timers?.[g.id] ?? g.timerSeconds)} ${activeTimers[`${dk}:${g.id}`] ? "Pause" : "Start"}</button>`
            : "";
          return [
            `<div class="biome-habit-item ${done ? "is-done" : ""}">`,
            `  <div class="biome-habit-left"><input type="checkbox" ${done ? "checked" : ""} data-check="${g.id}"/><span class="biome-habit-label">${g.label}</span></div>`,
            `  <div class="biome-habit-right">`,
            `    <span class="biome-pill ${done ? "ok" : ""}">${reps}/${g.target}</span>`,
            `    <button class="biome-mini-btn" data-rep="${g.id}:-20">-20</button>`,
            `    <button class="biome-mini-btn" data-rep="${g.id}:20">+20</button>`,
            `    <button class="biome-mini-btn" data-rep="${g.id}:0">Reset</button>`,
            `    ${timerChip}`,
            `  </div>`,
            `</div>`
          ].join("");
        }
        const checked = !!hDay.checked[g.id];
        const timerChip = g.timerSeconds
          ? `<button class="biome-mini-btn ${activeTimers[`${dk}:${g.id}`] ? "ok" : ""}" data-timer="${g.id}">${fmtSec(hDay.timers?.[g.id] ?? g.timerSeconds)} ${activeTimers[`${dk}:${g.id}`] ? "Pause" : "Start"}</button>`
          : "";
        return [
          `<div class="biome-habit-item ${checked ? "is-done" : ""}">`,
          `  <div class="biome-habit-left"><input type="checkbox" ${checked ? "checked" : ""} data-check="${g.id}"/><span class="biome-habit-label">${g.label}</span></div>`,
          `  <div class="biome-habit-right">${timerChip}</div>`,
          `</div>`
        ].join("");
      }).join("");

      return [
        `<div class="biome-card ${meta.accent}" data-sec-card="${meta.key}">`,
        `  <div class="biome-card-head">`,
        `    <div><div class="biome-card-title">${meta.title} · ${meta.window}</div></div>`,
        `    <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">`,
        meta.badge ? `<span class="biome-pill warn">${meta.badge}</span>` : "",
        `      <button class="biome-btn primary" data-save-sec="${meta.key}">Save ${meta.key}</button>`,
        `    </div>`,
        `  </div>`,
        rowsHtml,
        `  <div class="biome-card-footer-meta"><span>${pct}% Complete · ${doneItems.length}/${items.length} tasks done (+${ptsDone} pts / ${ptsPot} pot)</span><span>Per-box save</span></div>`,
        `  <div class="biome-receipt is-hidden" id="biome_rec_${meta.key}"></div>`,
        `</div>`
      ].join("");
    }).join("");

    const fullDays = [0, 1, 2, 3, 4, 5, 6].reduce((acc, idx) => {
      const d = new Date(dk + "T12:00:00");
      d.setDate(d.getDate() - idx);
      const k = d.toISOString().slice(0, 10);
      const hd = state.habitDays[k];
      if (!hd) return acc;
      const c = state.goals.filter((g) => g.target > 1 ? Number(hd.reps?.[g.id] || 0) >= g.target : !!hd.checked?.[g.id]).length;
      return acc + (c >= Math.min(16, state.goals.length) ? 1 : 0);
    }, 0);
    const earned = fullDays * Number(state.pointsPerFullDay || 25);
    const spent = Number(state.splurgeSpent || 0);
    const balance = Math.max(0, earned - spent);
    const allowanceText = state.allowanceEnabled ? ` · $${(balance * Number(state.allowanceRate || 0.25)).toFixed(2)} allowance value` : "";

    const splurgeCard = [
      `<div class="biome-splurge-card">`,
      `  <div class="biome-card-head"><div class="biome-card-title" style="color:#fde68a;">Splurge Points (Rolling 5-of-7 Target)</div><span class="biome-pill warn">★ Balance: ${balance} pts${allowanceText}</span></div>`,
      `  <div style="font-size:1.05rem;font-weight:800;color:#fff;">${balance} / ${Math.max(20, Number(state.targetDays7d || 5) * 5)} PTS AVAILABLE</div>`,
      `  <div class="biome-meter" style="margin-top:6px;"><span style="width:${Math.min(100, Math.round((balance / Math.max(20, Number(state.targetDays7d || 5) * 5)) * 100))}%"></span></div>`,
      `  <div class="biome-card-footer-meta"><span>Rolling 7d full days: ${fullDays}/${Number(state.targetDays7d || 5)} complete · Spent: ${spent} pts</span></div>`,
      `</div>`
    ].join("");

    wrap.innerHTML = priorityCard + renderStepPoolCard(dk) + sectionsHtml + splurgeCard;

    wrap.querySelectorAll("[data-check]").forEach((inp) => {
      inp.onchange = () => {
        const id = inp.dataset.check;
        const g = state.goals.find((x) => x.id === id);
        if (g && g.target > 1) {
          hDay.reps[id] = inp.checked ? g.target : 0;
          hDay.checked[id] = inp.checked;
        } else {
          hDay.checked[id] = inp.checked;
        }
        state.dirtyHabitDays[dk] = true;
        saveLocal();
        if (typeof global.onBiomeRender === "function") global.onBiomeRender();
      };
    });

    wrap.querySelectorAll("[data-rep]").forEach((btn) => {
      btn.onclick = () => {
        const [id, rawDelta] = btn.dataset.rep.split(":");
        const g = state.goals.find((x) => x.id === id);
        const cur = Number(hDay.reps[id] || 0);
        const next = rawDelta === "0" ? 0 : Math.max(0, cur + Number(rawDelta));
        hDay.reps[id] = next;
        hDay.checked[id] = next >= Number(g?.target || 100);
        state.dirtyHabitDays[dk] = true;
        saveLocal();
        if (typeof global.onBiomeRender === "function") global.onBiomeRender();
      };
    });

    wrap.querySelectorAll("[data-timer]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.timer;
        const g = state.goals.find((x) => x.id === id);
        const tKey = `${dk}:${id}`;
        if (activeTimers[tKey]) {
          clearInterval(activeTimers[tKey]);
          delete activeTimers[tKey];
          if (typeof global.onBiomeRender === "function") global.onBiomeRender();
          return;
        }
        if (hDay.timers[id] == null) hDay.timers[id] = Number(g?.timerSeconds || 600);
        activeTimers[tKey] = setInterval(() => {
          const cur = hDay.timers[id];
          if (cur <= 1) {
            clearInterval(activeTimers[tKey]);
            delete activeTimers[tKey];
            hDay.timers[id] = 0;
            hDay.checked[id] = true;
            state.dirtyHabitDays[dk] = true;
            saveLocal();
          } else {
            hDay.timers[id] = cur - 1;
          }
          if (typeof global.onBiomeRender === "function") global.onBiomeRender();
        }, 1000);
        if (typeof global.onBiomeRender === "function") global.onBiomeRender();
      };
    });

    wrap.querySelectorAll("[data-save-sec]").forEach((btn) => {
      btn.onclick = async () => {
        const sec = btn.dataset.saveSec;
        const items = state.goals.filter((g) => g.section === sec);
        const isDoneSec = items.length > 0 && items.every((g) => g.target > 1 ? Number(hDay.reps[g.id] || 0) >= g.target : !!hDay.checked[g.id]);
        state.dirtyHabitDays[dk] = true;
        await postBox("saveHabits", { habitDays: { [dk]: hDay } }, `${sec} routine`, `biome_rec_${sec}`);
        if (isDoneSec) {
          state.hiddenSectionsByDay[dk] = state.hiddenSectionsByDay[dk] || {};
          state.hiddenSectionsByDay[dk][sec] = true;
          saveLocal();
          if (typeof global.onBiomeRender === "function") global.onBiomeRender();
        }
      };
    });
  }

  global.BiomeEngine = {
    state, DEFAULT_DIAL_CATEGORIES, DEFAULT_MEALS, SEED_CUES, STAPLES_CART,
    activeKey, fmtDate, fmtMins, saveLocal, ensureHabitDay, setReceipt,
    resolveCategory, postBox, pullWarehouse, startAutoSync,
    renderCircadianDial, renderEnergyCurve, renderAnalyticsBars, renderLunarRings, renderHabitCards
  };
})(window);
