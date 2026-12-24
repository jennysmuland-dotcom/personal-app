(function (global) {
  "use strict";

  const STORAGE_KEY = "jenny_hub_biome_engine_v3";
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
    { id: "m_hydrate", label: "Wake & Hydrate (500ml water + electrolytes)", section: "morning", points: 4, target: 1, timerSeconds: 0 },
    { id: "m_walk", label: "15m Morning Sunlight & Walking Pad", section: "morning", points: 12, target: 1, timerSeconds: 900 },
    { id: "m_meds", label: "Take Morning Medicine & Wash Face", section: "morning", points: 5, target: 1, timerSeconds: 0 },
    { id: "m_brush", label: "Morning Mindset Prep & Brush Teeth", section: "morning", points: 3, target: 1, timerSeconds: 300 },
    { id: "s_warmup", label: "Warm-up & Joint Mobility Prep", section: "strength", points: 6, target: 1, timerSeconds: 0 },
    { id: "s_swings", label: "100 Kettlebell Swings (16kg)", section: "strength", points: 18, target: 100, timerSeconds: 0 },
    { id: "s_squats", label: "50 Bodyweight Squats", section: "strength", points: 14, target: 50, timerSeconds: 0 },
    { id: "s_stretch", label: "Post-Workout Cool Down & Stretch", section: "strength", points: 6, target: 1, timerSeconds: 600 },
    { id: "n_screen", label: "Screen-Off & Dim Ambient Light (21:30)", section: "night", points: 6, target: 1, timerSeconds: 1800 },
    { id: "n_meds", label: "Take Night Medicine & Use Hair Serum", section: "night", points: 5, target: 1, timerSeconds: 0 },
    { id: "n_read", label: "Read for 10m (instead of TV)", section: "night", points: 8, target: 1, timerSeconds: 600 },
    { id: "n_gratitude", label: "Celestial Journal & Daily Gratitude (saves to journal)", section: "night", points: 9, target: 1, timerSeconds: 0 }
  ];

  const SEED_CUES = [
    { id: "cue_gk_dec28", title: "GK Mechanical: Arrival window (12201 Galesville Dr)", sender: "deliveries@payzer.com", dueDate: "2026-12-28", dueLabel: "Dec 28 · 12–2pm", cue: "VIP / Critical", nextStep: "Confirm access & prep utility area by Dec 28.", bodyPreview: "Arrival window Mon, Dec 28, 2026 between 12:00 PM and 2:00 PM.", source: "cue" },
    { id: "cue_qosa_meet", title: "QOSA: PVS January Open Meet sign-ups", sender: "no-reply@qoswim.captynmail.com", dueDate: "2027-01-03", dueLabel: "Due Jan 3 · 11:59pm", cue: "Action", nextStep: "Submit event entries and fees by Jan 3.", bodyPreview: "No regular competitive practices Dec 24–Jan 2; Open Meet is Jan 16–17.", source: "cue" },
    { id: "cue_nazzaro_winter", title: "Pamela Nazzaro (ParentSquare): TMES Winter Reading Challenge", sender: "donotreply@parentsquare.com", dueDate: "2026-12-21", dueLabel: "Dec 21–Break", cue: "School", nextStep: "Track reading logs over break.", bodyPreview: "Winter Reading Challenge across Thurgood Marshall Elementary.", source: "cue" },
    { id: "cue_joffrey_jan9", title: "Joffrey Workshop: Bella Ballet registration", sender: "info@joffreyworkshop.enrollioapp6.com", dueDate: "2027-01-09", dueLabel: "Jan 9–10", cue: "Family", nextStep: "Confirm Sat 1–5:30pm / Sun 10am–2:30pm.", bodyPreview: "Workshop registration confirmed for Jan 9–10, 2027.", source: "cue" }
  ];

  const DEFAULT_MEALS = [
    { id: "meal_chicken_broc", title: "Chicken with Broccoli & Pasta", prepMin: 35, notes: "Boil pasta & steam broccoli together.", items: [{ name: "Chicken breasts (1.5 lbs)", qty: 1.5, alloc: "planned", aisle: "Wegmans: Meat Case" }, { name: "Broccoli (2 heads)", qty: 2, alloc: "planned", aisle: "Wegmans: Fresh Produce" }] },
    { id: "meal_chili", title: "Chili (One-Pot)", prepMin: 30, notes: "Takes ~30m total; cheddar bag is flex.", items: [{ name: "Cheddar cheese (8oz bag)", qty: 8, alloc: "free", aisle: "Instacart: 1 unit" }] },
    { id: "meal_steak_peppers", title: "Steak with Peppers & Rice", prepMin: 35, notes: "Sear steak while peppers & rice finish.", items: [{ name: "Bell peppers", qty: 3, alloc: "planned", aisle: "Wegmans: Fresh Produce" }] },
    { id: "meal_tortellini", title: "Tortellini Night", prepMin: 15, notes: "Fastest weeknight option; 5m boil.", items: [{ name: "Short pasta (16oz)", qty: 1, alloc: "planned", aisle: "Wegmans: Aisle 7" }] },
    { id: "meal_shrimp_linguine", title: "Shrimp Linguine with Peas", prepMin: 20, notes: "Toss peas & shrimp in savory sauce.", items: [] }
  ];

  const DEFAULT_NEWS = [
    { id: "rss_1", source: "The Atlantic · 2h ago", title: "How Circadian Clocks Govern Human Vitality & Performance", url: "https://www.theatlantic.com" },
    { id: "rss_2", source: "Nature Science · 5h ago", title: "Lunar Cycles & Sleep Disruption: New Findings in Chronobiology", url: "https://www.nature.com" },
    { id: "rss_3", source: "The Atlantic · Today", title: "The Mechanics of Daily Habits: Why Consistency Trumps Intensity", url: "https://www.theatlantic.com" }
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
    encryptBiometric: true,
    shareAnonAggregates: false,
    autoSyncEnabled: true,
    cycleStartDate: "2026-12-14",
    cycleLength: 28,
    showHiddenSections: false,
    showCompletedHabits: false,
    hiddenSectionsByDay: {},
    clearedHabitIdsByDay: {},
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
    mealInventory: [
      { id: "inv_1", name: "Cheddar cheese (8oz bag)", qty: 8, unit: "oz", allocation: "planned", status: "ok" },
      { id: "inv_2", name: "Chicken breasts", qty: 1.5, unit: "lbs", allocation: "planned", status: "ok" },
      { id: "inv_3", name: "Short pasta (box)", qty: 1, unit: "unit", allocation: "free", status: "ok" },
      { id: "inv_4", name: "Sirloin Steak", qty: 1, unit: "lb", allocation: "planned", status: "low" }
    ],
    cookLog: [
      { id: "c1", dateKey: "2026-12-22", mealId: "meal_tortellini", title: "Tortellini Night", source: "Plan" },
      { id: "c2", dateKey: "2026-12-20", mealId: "meal_chili", title: "Chili", source: "Plan" },
      { id: "c3", dateKey: "2026-12-19", mealId: "takeout", title: "Takeout", source: "Takeout" }
    ],
    cartChecked: { "Olive oil": true, "Kosher salt": true },
    selfTasks: [{ id: "man_passport", title: "Get passport renewed along with Mike", dueDate: "2026-12-28", dueLabel: "Due Dec 28", cue: "Action", source: "self_note" }],
    completedTaskIds: [],
    clearedTaskIds: [],
    expandedTaskIds: ["cue_gk_dec28"],
    allDayDeadlines: [
      { id: "dl_1", title: "Passport Renewal (Dec 28)", dateKey: "2026-12-28" },
      { id: "dl_2", title: "Early Dismissal Bus (Jan 5)", dateKey: "2027-01-05" }
    ],
    domainRules: { block: DEFAULT_BLOCK, prioritize: DEFAULT_PRIO },
    syncedTasks: [],
    calendarEvents: [],
    journalCategories: ["Physiology & Health", "Stress & Load", "Family Logistics", "Sleep & Rest", "Gratitude"],
    journalFeelings: ["Grounded", "Stretched", "Tired", "Calm", "Inspired"],
    journalEntries: [
      { id: "je_1", dateKey: "2026-12-22", theme: "Physiology & Health", feeling: "Grounded", score: 3, text: "Restful night, gentle wind-down." },
      { id: "je_2", dateKey: "2026-12-21", theme: "Family Logistics", feeling: "Stretched", score: 4, text: "Busy MCPS logistics, held boundary." }
    ],
    gratitudeByDay: { "2026-12-23": "Grateful for the quiet evening walk with Braden, hot herbal tea before 9 PM, and hitting the kettlebell set." },
    learningMemory: [],
    newsFeed: DEFAULT_NEWS,
    savedNews: [
      { id: "sv_1", source: "NYT Wellness · Saved 2d ago", title: "Why 100 Daily Kettlebell Swings Build Long-Term Stamina", url: "" },
      { id: "sv_2", source: "New Yorker · Saved 4d ago", title: "The Natural History of the 24-Hour Day & Sleep Architecture", url: "" }
    ],
    syncMeta: { health_export_status: "FITBIT & GOOGLE HEALTH ✓" },
    lastSyncAt: 0,
    context: { moonName: "Waning Gibbous", illumination: 97, weather: "Forecast pending" }
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved) Object.assign(state, saved);
  } catch (_) {}

  const activeTimers = {};
  let syncInFlight = null;

  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function activeKey() { const d = new Date(state.todayKey + "T12:00:00"); d.setDate(d.getDate() + state.dayOffset); return d.toISOString().slice(0, 10); }
  function fmtDate(dk) { const d = new Date(dk + "T12:00:00"); return isNaN(d.getTime()) ? dk : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
  function fmtMins(m) { const n = ((m % 1440) + 1440) % 1440; return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`; }
  function fmtSec(s) { const v = Math.max(0, Number(s || 0)); return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; }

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
    const cats = Array.isArray(state.dialCategories) && state.dialCategories.length ? state.dialCategories : DEFAULT_DIAL_CATEGORIES;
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
      if (action === "saveHabits" && payload?.habitDays) Object.keys(payload.habitDays).forEach((k) => delete state.dirtyHabitDays[k]);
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
    if (!force && state.lastSyncAt && Date.now() - state.lastSyncAt < 60000) return { ok: true, cached: true };
    syncInFlight = (async () => {
      try {
        const res = await fetch(`${state.execUrl}?key=${encodeURIComponent(state.syncKey)}&_t=${Date.now()}`, { cache: "no-store", redirect: "follow" });
        const data = JSON.parse(await res.text());
        if (!data.ok) throw new Error(data.error || "unauthorized");
        if (data.todayKey) state.todayKey = data.todayKey;
        if (data.context) Object.assign(state.context, data.context);
        if (Array.isArray(data.dialCategories) && data.dialCategories.length) state.dialCategories = data.dialCategories;
        if (Array.isArray(data.goals) && data.goals.length) state.goals = data.goals;
        if (data.habitDays) Object.keys(data.habitDays).forEach((dk) => { if (!state.dirtyHabitDays[dk]) state.habitDays[dk] = data.habitDays[dk]; });
        if (data.stepsByDay) Object.assign(state.stepsByDay, dedupeHealthDays(data.stepsByDay));
        if (data.sleepByDay) Object.assign(state.sleepByDay, data.sleepByDay);
        if (data.sleepMetrics) Object.assign(state.sleepMetrics, data.sleepMetrics);
        if (data.fitnessByDay) Object.assign(state.fitnessByDay, data.fitnessByDay);
        if (data.calendarSlots) Object.assign(state.adhocByDay, data.calendarSlots);
        if (Array.isArray(data.cookLog) && data.cookLog.length) state.cookLog = data.cookLog;
        if (Array.isArray(data.mealInventory) && data.mealInventory.length) state.mealInventory = data.mealInventory;
        if (Array.isArray(data.learningMemory)) state.learningMemory = data.learningMemory;
        if (Array.isArray(data.journalEntries)) state.journalEntries = data.journalEntries;
        if (Array.isArray(data.newsFeed) && data.newsFeed.length) state.newsFeed = data.newsFeed;
        if (Array.isArray(data.savedNews) && data.savedNews.length) state.savedNews = data.savedNews;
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
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && state.autoSyncEnabled) pullWarehouse(true, false); });
    global.setInterval(() => { if (document.visibilityState === "visible" && state.autoSyncEnabled) pullWarehouse(true, false); }, 15 * 60 * 1000);
  }

  function renderCircadianDial(svgId, dk, modeFilter = "all") {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    const sl = state.sleepByDay[dk] || DEFAULT_SLEEP;
    const cats = Array.isArray(state.dialCategories) && state.dialCategories.length ? state.dialCategories : DEFAULT_DIAL_CATEGORIES;
    const cx = 220, cy = 220, rIn = 84, rOut = 166, rCore = 54, rWave = 74;
    const rad = (h) => ((h / 24) * 360 - 90) * (Math.PI / 180);
    const pt = (h, r) => [cx + r * Math.cos(rad(h)), cy + r * Math.sin(rad(h))];

    const wedgeSvg = cats.map((cat) => {
      const h1 = cat.id === "sleep" ? sl.startHour : Number(cat.h1 ?? 12);
      const rawH2 = cat.id === "sleep" ? sl.endHour : Number(cat.h2 ?? (h1 + 1));
      const h2 = rawH2 > h1 ? rawH2 : rawH2 + 24;
      const span = ((h2 - h1) % 24 + 24) % 24 || 24;
      const steps = Math.max(1, Math.ceil(span / 12));
      const dimmed = modeFilter !== "all" && modeFilter !== cat.mode;
      const dash = cat.mode === "flex" ? 'stroke-dasharray="5 3"' : "";
      const paths = [];
      for (let i = 0; i < steps; i++) {
        const a = h1 + (span * i) / steps, b = h1 + (span * (i + 1)) / steps, lg = (b - a) > 12 ? 1 : 0;
        const [x1, y1] = pt(a, rOut), [x2, y2] = pt(b, rOut), [x3, y3] = pt(b, rIn), [x4, y4] = pt(a, rIn);
        paths.push(`<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut} ${rOut} 0 ${lg} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rIn} ${rIn} 0 ${lg} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z" fill="${cat.color}" fill-opacity="${dimmed ? 0.22 : 0.92}" stroke="${cat.stroke}" stroke-width="1.4" ${dash}/>`);
      }
      const midH = h1 + span / 2;
      const [ix, iy] = pt(midH, rOut - 22), [t1x, t1y] = pt(midH, rOut - 43), [t2x, t2y] = pt(midH, rOut - 58);
      return [paths.join(""), `<g opacity="${dimmed ? 0.35 : 1}"><text x="${ix.toFixed(1)}" y="${iy.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="13">${cat.icon}</text><text x="${t1x.toFixed(1)}" y="${t1y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#f8fafc" font-size="7.2" font-weight="800">${cat.label}</text><text x="${t2x.toFixed(1)}" y="${t2y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#cbd5e1" font-size="6.2">${cat.hours}h · ${cat.mode}</text></g>`].join("");
    }).join("");

    const ticks = Array.from({ length: 24 }, (_, h) => {
      const [x1, y1] = pt(h, rOut + 3), [x2, y2] = pt(h, rOut + (h % 3 === 0 ? 11 : 6)), [lx, ly] = pt(h, rOut + 22);
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(186,230,253,0.45)" stroke-width="${h % 6 === 0 ? 2 : 1}"/>` + (h % 2 === 0 ? `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#cbd5e1" font-size="9">${String(h).padStart(2, "0")}</text>` : "");
    }).join("");

    const wavePts = Array.from({ length: 97 }, (_, i) => {
      const h = (i / 96) * 24;
      const alert = 0.55 * Math.exp(-Math.pow((h - 10.5) / 3.0, 2)) + 0.35 * Math.exp(-Math.pow((h - 17.5) / 2.0, 2));
      const [x, y] = pt(h, rCore + 4 + (rWave - rCore - 4) * Math.min(1, 0.25 + alert));
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");

    const now = new Date();
    const clockStr = dk === state.todayKey ? `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}` : fmtDate(dk).replace(", 2026", "");
    svg.innerHTML = `<circle cx="${cx}" cy="${cy}" r="${rOut + 12}" fill="none" stroke="rgba(125,211,252,0.18)" stroke-width="1.5"/>${wedgeSvg}${ticks}<polyline fill="none" stroke="#38bdf8" stroke-width="2" points="${wavePts}"/><circle cx="${cx}" cy="${cy}" r="${rCore}" fill="#050e1f" stroke="rgba(56,189,248,0.75)" stroke-width="2"/><text x="${cx}" y="${cy - 11}" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="800">${clockStr}</text><text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#7dd3fc" font-size="7" font-weight="700">${modeFilter === "all" ? "WAREHOUSE DIAL" : modeFilter.toUpperCase()}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" fill="#99f6e4" font-size="6.4">${cats.length} categories</text>`;
  }

  function renderEnergyCurve(svgId) {
    const svg = document.getElementById(svgId); if (!svg) return;
    const line = (fn, stroke, dash) => `<polyline fill="none" stroke="${stroke}" stroke-width="2.4" ${dash ? `stroke-dasharray="${dash}"` : ""} points="${Array.from({ length: 25 }, (_, h) => `${(24 + (h / 24) * 336).toFixed(1)},${(166 - fn(h) * 136).toFixed(1)}`).join(" ")}"/>`;
    const bands = [
      [24, 70, "rgba(79,70,229,0.22)"], [94, 44, "rgba(251,191,36,0.16)"], [138, 66, "rgba(56,189,248,0.18)"],
      [204, 34, "rgba(148,163,184,0.14)"], [238, 42, "rgba(45,212,191,0.16)"], [280, 38, "rgba(251,146,60,0.18)"]
    ].map(([x, w, fill]) => `<rect x="${x}" y="18" width="${w}" height="154" fill="${fill}"/>`).join("");
    svg.innerHTML = `${bands}<line x1="24" y1="172" x2="360" y2="172" stroke="rgba(125,211,252,0.3)"/>` +
      line((h) => 0.14 + 0.84 * Math.exp(-Math.pow((h - 10.5) / 3.2, 2)) + 0.46 * Math.exp(-Math.pow((h - 17.2) / 2.0, 2)), "#38bdf8", "") +
      line((h) => 0.08 + 0.78 * Math.exp(-Math.pow((h - 7.8) / 2.1, 2)), "#fbbf24", "") +
      line((h) => 0.08 + 0.74 * Math.exp(-Math.pow(((h + 2) % 24 - 2) / 3.2, 2)), "#818cf8", "4 2") +
      `<text x="24" y="188" fill="#94a3b8" font-size="8.5">00:00</text><text x="188" y="188" fill="#94a3b8" font-size="8.5">12:00</text><text x="336" y="188" fill="#94a3b8" font-size="8.5">24:00</text>`;
  }

  function renderAnalyticsBars(svgId, dk) {
    const svg = document.getElementById(svgId); if (!svg) return;
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], shifts = [-12, 5, 8, -4, 15, 22, -8];
    const bars = days.map((lbl, i) => {
      const s = shifts[i], h = Math.abs(s) * 2, y = s >= 0 ? 78 - h : 78, x = 22 + i * 48;
      return `<rect x="${x}" y="${y}" width="26" height="${h}" rx="3" fill="${s >= 0 ? "#38bdf8" : "#fb923c"}"/><text x="${x + 13}" y="134" text-anchor="middle" fill="#94a3b8" font-size="8.5">${lbl}</text>`;
    }).join("");
    const eff = [88, 91, 86, 92, 89, 94, 90].map((v, i) => `${22 + i * 48 + 13},${122 - (v - 75) * 2.1}`).join(" ");
    const foc = [3.1, 3.8, 3.5, 4.0, 3.7, 3.9, 4.2].map((v, i) => `${22 + i * 48 + 13},${122 - (v - 2) * 18}`).join(" ");
    svg.innerHTML = `<line x1="16" y1="78" x2="360" y2="78" stroke="rgba(125,211,252,0.35)"/>${bars}<polyline fill="none" stroke="#a78bfa" stroke-width="2" points="${eff}"/><polyline fill="none" stroke="#2dd4bf" stroke-width="2" points="${foc}"/>`;
  }

  function renderLunarRings(svgId, dk) {
    const svg = document.getElementById(svgId); if (!svg) return;
    const cx = 180, cy = 152, radii = [52, 72, 92, 112];
    const rings = radii.map((r, i) =>
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fb7185" stroke-width="10" stroke-dasharray="36 360" stroke-dashoffset="-8" opacity="${0.3 + i * 0.14}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2dd4bf" stroke-width="10" stroke-dasharray="84 360" stroke-dashoffset="-48" opacity="${0.3 + i * 0.14}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fbbf24" stroke-width="10" stroke-dasharray="60 360" stroke-dashoffset="-136" opacity="${0.3 + i * 0.14}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#818cf8" stroke-width="10" stroke-dasharray="104 360" stroke-dashoffset="-202" opacity="${0.3 + i * 0.14}"/>`
    ).join("");
    const diff = Math.floor((new Date(dk + "T12:00:00") - new Date((state.cycleStartDate || "2026-12-14") + "T12:00:00")) / 86400000);
    const cDay = ((diff % Math.max(21, Number(state.cycleLength || 28))) + Math.max(21, Number(state.cycleLength || 28))) % Math.max(21, Number(state.cycleLength || 28)) + 1;
    svg.innerHTML = `${rings}<text x="${cx}" y="20" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="800">NEW MOON · 0%</text><text x="${cx}" y="286" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800">FULL MOON · 100%</text><circle cx="${cx}" cy="${cy}" r="36" fill="#061124" stroke="#fbbf24" stroke-width="1.5"/><text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">DAY ${cDay}</text><text x="${cx}" y="${cy + 11}" text-anchor="middle" fill="#99f6e4" font-size="8">${state.context.moonName || "Lunar"}</text>`;
  }

  function buildStepPoolMarkup(dk) {
    const base = new Date(dk + "T12:00:00"), dow = base.getDay(), mondayOffset = dow === 0 ? -6 : 1 - dow;
    const dayLabels = ["M", "T", "W", "Th", "F", "S", "Su"], goal = Math.max(1000, Number(state.stepGoal || 10000)), poolTarget = goal * 7;
    let total = 0;
    const cols = dayLabels.map((lbl, i) => {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + mondayOffset + i), key = d.toISOString().slice(0, 10);
      const steps = Number(state.stepsByDay[key] || 0); total += steps;
      const pct = Math.min(100, Math.round((steps / goal) * 76)), isCurrent = key === dk;
      return `<div class="biome-step-col ${isCurrent ? "is-current" : ""}"><div class="biome-step-val">${steps > 0 ? `${(steps / 1000).toFixed(1)}k` : "---"}</div><div class="biome-step-bar" style="height:${Math.max(8, pct)}px;"></div>${isCurrent ? `<span class="biome-step-chip">Current</span>` : ""}<div class="biome-step-day">${lbl}</div></div>`;
    }).join("");
    const pct = Math.min(100, Math.round((total / poolTarget) * 100)), delta = Math.round(poolTarget * 0.45) - total;
    return `<div class="biome-step-pool-box"><div class="biome-step-pool-top"><div><div class="biome-card-title">7-Day Step Pool</div><div class="biome-step-pool-total">${total.toLocaleString()} / ${poolTarget.toLocaleString()} <span style="font-size:0.7rem;color:var(--muted);">STEPS</span></div></div><div style="text-align:right;"><div class="biome-step-pool-sub" style="color:#99f6e4;">SYNCED WITH HEALTH EXPORT</div><div style="font-size:0.8rem;font-weight:800;color:#5eead4;">${pct}% Pool Complete</div></div></div><div class="biome-meter"><span style="width:${pct}%"></span></div><div class="biome-step-chart"><div class="biome-step-target-rule"></div><span class="biome-step-target-tag">Pool Target</span>${cols}</div><div class="biome-card-footer-meta"><span>${delta > 0 ? `+${delta.toLocaleString()} steps needed today to meet mid-week benchmark` : `Mid-week pool benchmark met`} · Source: Health Data Export</span></div></div>`;
  }

  function renderHabitCards(containerId, bannerId, dk) {
    const wrap = document.getElementById(containerId), bannerWrap = document.getElementById(bannerId);
    if (!wrap) return;
    const hDay = ensureHabitDay(dk);
    const hiddenMap = state.hiddenSectionsByDay[dk] || {};
    const clearedMap = state.clearedHabitIdsByDay[dk] || {};
    const hiddenSecs = Object.keys(hiddenMap).filter((s) => hiddenMap[s]);

    if (bannerWrap) {
      bannerWrap.innerHTML = hiddenSecs.map((sec) => `<div class="biome-hidden-banner"><span>✓ <strong>${sec.toUpperCase()}</strong> saved &amp; cleared for today</span><button class="biome-btn ok" data-unhide="${sec}">Show</button></div>`).join("");
      bannerWrap.querySelectorAll("[data-unhide]").forEach((b) => b.onclick = () => { delete state.hiddenSectionsByDay[dk][b.dataset.unhide]; saveLocal(); if (typeof global.onBiomeRender === "function") global.onBiomeRender(); });
    }

    const swingsGoal = state.goals.find((g) => g.id === "s_swings");
    const swingsTarget = Number(swingsGoal?.target || 100), swingsReps = Number(hDay.reps.s_swings || 0), swingsRem = Math.max(0, swingsTarget - swingsReps);
    const fullDays7d = [0, 1, 2, 3, 4, 5, 6].reduce((acc, idx) => {
      const d = new Date(dk + "T12:00:00"); d.setDate(d.getDate() - idx);
      const hd = state.habitDays[d.toISOString().slice(0, 10)];
      if (!hd) return acc;
      return acc + (state.goals.filter((g) => g.target > 1 ? Number(hd.reps?.[g.id] || 0) >= g.target : !!hd.checked?.[g.id]).length >= Math.max(1, state.goals.length - 2) ? 1 : 0);
    }, 0);

    const priorityBox = `<div class="biome-priority-box"><div class="biome-card-head"><div class="biome-card-title">Priority Action Cues</div></div><div class="biome-priority-banner">⚠ CURRENT PRIORITY: 100 Kettlebell Swings (Strength Block) · ${swingsRem}/${swingsTarget} remaining</div><div class="biome-row-meta">⚡ Morning Sunlight &amp; Walking Pad · ${hDay.checked.m_walk ? "Completed" : "Pending"}</div><div class="biome-row-meta">☾ Night Journal &amp; Gratitude (Scheduled 21:30) · ${hDay.checked.n_gratitude ? "1/1 complete" : "0/1 complete"}</div><div class="biome-card-footer-meta"><span>Rolling 7d target: ${Number(state.targetDays7d || 5)}/7 full days (Current: ${fullDays7d}/7)</span></div></div>`;

    const routines = [
      { key: "morning",  title: "Morning Routine · 07:00 – 08:30",  badge: "" },
      { key: "strength", title: "Strength Training · 17:00 – 18:30", badge: "★ KEY TARGET: 100 KETTLEBELL SWINGS" },
      { key: "night",    title: "Night Wind-Down · 21:00 – 23:00",   badge: "" }
    ];

    const routineBoxesHtml = routines.map((meta) => {
      if (hiddenMap[meta.key] && !state.showHiddenSections) return "";
      const allItems = state.goals.filter((g) => g.section === meta.key);
      const doneItems = allItems.filter((g) => g.target > 1 ? Number(hDay.reps[g.id] || 0) >= g.target : !!hDay.checked[g.id]);
      const visibleItems = allItems.filter((g) => state.showCompletedHabits || !clearedMap[g.id]);
      const earnedPts = doneItems.reduce((s, g) => s + Number(g.points || 0), 0);
      const potentialPts = Math.max(0, allItems.reduce((s, g) => s + Number(g.points || 0), 0) - earnedPts);
      const pct = allItems.length ? Math.round((doneItems.length / allItems.length) * 100) : 0;

      const rows = visibleItems.map((g) => {
        const isRep = g.target > 1, reps = Number(hDay.reps[g.id] || 0), checked = isRep ? reps >= g.target : !!hDay.checked[g.id];
        const timerSec = g.timerSeconds ? Number(hDay.timers?.[g.id] ?? g.timerSeconds) : 0, timerRunning = !!activeTimers[`${dk}:${g.id}`];
        const timerBtn = g.timerSeconds ? `<button class="biome-mini-btn ${timerRunning ? "ok" : ""}" data-timer="${g.id}">${fmtSec(timerSec)} ${timerRunning ? "Pause" : "Start"}</button>` : "";
        const repControls = isRep ? `<span class="biome-pill ${checked ? "ok" : ""}">${reps} / ${g.target}</span><button class="biome-mini-btn" data-rep="${g.id}:-20">-20</button><button class="biome-mini-btn" data-rep="${g.id}:20">+20</button><button class="biome-mini-btn" data-rep="${g.id}:0">Reset</button>` : "";
        return `<div class="biome-habit-row ${checked ? "is-done" : ""}"><div class="biome-habit-main"><input type="checkbox" ${checked ? "checked" : ""} data-check="${g.id}"/><span class="biome-habit-text">${g.label}</span></div><div class="biome-habit-actions">${repControls}${timerBtn}</div></div>`;
      }).join("") || `<div class="biome-row-meta">All ${meta.title.split(" · ")[0]} items cleared for ${fmtDate(dk)}.</div>`;

      return `<div class="biome-routine-box ${meta.key}"><div class="biome-card-head"><div class="biome-card-title">${meta.title}</div><div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">${meta.badge ? `<span class="biome-pill warn">${meta.badge}</span>` : ""}<button class="biome-btn primary" data-save-sec="${meta.key}">Save ${meta.key}</button></div></div>${rows}<div class="biome-card-footer-meta"><span>${pct}% Complete · ${doneItems.length}/${allItems.length} tasks done (+${earnedPts} pts / +${potentialPts} potential pts)</span></div><div class="biome-receipt is-hidden" id="biome_rec_${meta.key}"></div></div>`;
    }).join("");

    const earnedTotal = fullDays7d * Number(state.pointsPerFullDay || 25), spent = Number(state.splurgeSpent || 0), balance = Math.max(0, earnedTotal - spent), cap = Math.max(20, Number(state.targetDays7d || 5) * 4);
    const splurgeBox = `<div class="biome-splurge-box"><div class="biome-card-head"><div class="biome-card-title" style="color:#fde68a;">Splurge Points (Rolling 5-of-7 Target)</div><span class="biome-pill warn">★ Balance: ${balance} pts${state.allowanceEnabled ? ` · $${(balance * Number(state.allowanceRate || 0.25)).toFixed(2)} allowance value` : ""}</span></div><div style="font-size:1.1rem;font-weight:900;color:#fff;">${balance} / ${cap} <span style="font-size:0.72rem;color:var(--muted);">PTS AVAILABLE</span></div><div class="biome-meter" style="margin-top:6px;"><span style="width:${Math.min(100, Math.round((balance / cap) * 100))}%"></span></div><div class="biome-card-footer-meta"><span>Rolling 7d full days: ${fullDays7d}/${Number(state.targetDays7d || 5)} complete · Spent: ${spent} pts</span></div></div>`;

    wrap.innerHTML = priorityBox + buildStepPoolMarkup(dk) + routineBoxesHtml + splurgeBox;

    wrap.querySelectorAll("[data-check]").forEach((inp) => inp.onchange = () => {
      const id = inp.dataset.check, g = state.goals.find((x) => x.id === id);
      if (g && g.target > 1) { hDay.reps[id] = inp.checked ? g.target : 0; hDay.checked[id] = inp.checked; } else { hDay.checked[id] = inp.checked; }
      state.dirtyHabitDays[dk] = true; saveLocal(); if (typeof global.onBiomeRender === "function") global.onBiomeRender();
    });
    wrap.querySelectorAll("[data-rep]").forEach((btn) => btn.onclick = () => {
      const [id, rawDelta] = btn.dataset.rep.split(":"), g = state.goals.find((x) => x.id === id), cur = Number(hDay.reps[id] || 0);
      const next = rawDelta === "0" ? 0 : Math.max(0, cur + Number(rawDelta));
      hDay.reps[id] = next; hDay.checked[id] = next >= Number(g?.target || 100);
      state.dirtyHabitDays[dk] = true; saveLocal(); if (typeof global.onBiomeRender === "function") global.onBiomeRender();
    });
    wrap.querySelectorAll("[data-timer]").forEach((btn) => btn.onclick = () => {
      const id = btn.dataset.timer, g = state.goals.find((x) => x.id === id), tKey = `${dk}:${id}`;
      if (activeTimers[tKey]) { clearInterval(activeTimers[tKey]); delete activeTimers[tKey]; if (typeof global.onBiomeRender === "function") global.onBiomeRender(); return; }
      if (hDay.timers[id] == null) hDay.timers[id] = Number(g?.timerSeconds || 600);
      activeTimers[tKey] = setInterval(() => {
        const cur = hDay.timers[id];
        if (cur <= 1) { clearInterval(activeTimers[tKey]); delete activeTimers[tKey]; hDay.timers[id] = 0; hDay.checked[id] = true; state.dirtyHabitDays[dk] = true; saveLocal(); }
        else { hDay.timers[id] = cur - 1; }
        if (typeof global.onBiomeRender === "function") global.onBiomeRender();
      }, 1000);
      if (typeof global.onBiomeRender === "function") global.onBiomeRender();
    });
    wrap.querySelectorAll("[data-save-sec]").forEach((btn) => btn.onclick = async () => {
      const sec = btn.dataset.saveSec, items = state.goals.filter((g) => g.section === sec);
      state.dirtyHabitDays[dk] = true;
      await postBox("saveHabits", { habitDays: { [dk]: hDay } }, `${sec} routine`, `biome_rec_${sec}`);
      state.clearedHabitIdsByDay[dk] = state.clearedHabitIdsByDay[dk] || {};
      items.forEach((g) => {
        const done = g.target > 1 ? Number(hDay.reps[g.id] || 0) >= g.target : !!hDay.checked[g.id];
        if (done) state.clearedHabitIdsByDay[dk][g.id] = true;
      });
      if (items.every((g) => !!state.clearedHabitIdsByDay[dk][g.id])) {
        state.hiddenSectionsByDay[dk] = state.hiddenSectionsByDay[dk] || {};
        state.hiddenSectionsByDay[dk][sec] = true;
      }
      saveLocal(); if (typeof global.onBiomeRender === "function") global.onBiomeRender();
    });
  }

  global.BiomeEngine = {
    state, DEFAULT_DIAL_CATEGORIES, DEFAULT_MEALS, SEED_CUES, STAPLES_CART,
    activeKey, fmtDate, fmtMins, saveLocal, ensureHabitDay, setReceipt,
    resolveCategory, postBox, pullWarehouse, startAutoSync,
    renderCircadianDial, renderEnergyCurve, renderAnalyticsBars, renderLunarRings, renderHabitCards
  };
})(window);
