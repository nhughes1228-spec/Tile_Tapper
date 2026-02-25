/*
  BALANCE CONSTANTS
  Tweak these first when tuning game feel.
*/
const BALANCE = {
  HEX_SIZE: 34,
  RENDER_RADIUS: 11,
  BASE_HP: 28,
  DISTANCE_HP_GROWTH: 1.085,
  PROGRESSION_HP_GROWTH: 1.02,
  BASE_TAP_DAMAGE: 1,
  BASE_ROUND_TIME: 10,
  REWARD_EXPONENT: 0.55,
  REWARD_BASE_MULT: 1.2,
  COMBO_BONUS_BASE: 65,
  RECENT_TILE_LIMIT: 5,
  DRAG_THRESHOLD: 8,
  FLOATER_LIFETIME: 0.95,
  HIGHLIGHT_LIFETIME: 2.2,
  MAX_TIMER_SECONDS: 180,
};

const SAVE_KEY = "tileTapperMetaV5";
const LEGACY_SAVE_KEYS = [];
const ALL_SAVE_KEYS = ["tileTapperMetaV1", "tileTapperMetaV2", "tileTapperMetaV3", "tileTapperMetaV4", "tileTapperMetaV5"];
const SQRT3 = Math.sqrt(3);
const SKILL_GRAPH_W = 1680;
const SKILL_GRAPH_H = 760;

const HEX_DIRECTIONS = [
  { q: 1, r: 0 },
  { q: 1, r: -1 },
  { q: 0, r: -1 },
  { q: -1, r: 0 },
  { q: -1, r: 1 },
  { q: 0, r: 1 },
];

const PRESET_SWATCHES = ["#35c66b", "#2cb5e8", "#f39b3d", "#eb5d74", "#d5bf45", "#8f6be6", "#45d7b2", "#f0f0f0"];

const SKILL_NODES = [
  {
    id: "m1",
    title: "Pulse Hand",
    desc: "+25% tap",
    lane: "manual",
    x: 180,
    y: 180,
    costCredits: 75,
    costCores: 0,
    requires: [],
    effects: { tapPct: 0.25 },
  },
  {
    id: "m2",
    title: "Edge Strikes",
    desc: "+35% tap",
    lane: "manual",
    x: 300,
    y: 130,
    costCredits: 140,
    costCores: 0,
    requires: ["m1"],
    effects: { tapPct: 0.35 },
  },
  {
    id: "m3",
    title: "Fracture Tap",
    desc: "+20% tap, +1 flat",
    lane: "manual",
    x: 420,
    y: 110,
    costCredits: 220,
    costCores: 0,
    requires: ["m2"],
    effects: { tapPct: 0.2, tapFlat: 1 },
  },
  {
    id: "m4",
    title: "Overdrive Palm",
    desc: "+40% tap",
    lane: "manual",
    x: 540,
    y: 140,
    costCredits: 300,
    costCores: 0,
    requires: ["m3"],
    effects: { tapPct: 0.4 },
  },
  {
    id: "m5",
    title: "Rift Knuckles",
    desc: "+25% tap, +1 flat",
    lane: "manual",
    x: 660,
    y: 180,
    costCredits: 390,
    costCores: 0,
    requires: ["m4"],
    effects: { tapPct: 0.25, tapFlat: 1 },
  },
  {
    id: "m6",
    title: "Phase Hammer",
    desc: "+45% tap",
    lane: "manual",
    x: 780,
    y: 220,
    costCredits: 520,
    costCores: 0,
    requires: ["m5"],
    effects: { tapPct: 0.45 },
  },
  {
    id: "m7",
    title: "Tempo Burst",
    desc: "+15% tap, +8% points",
    lane: "manual",
    x: 500,
    y: 240,
    costCredits: 280,
    costCores: 0,
    requires: ["m3"],
    effects: { tapPct: 0.15, pointsPct: 0.08 },
  },
  {
    id: "m8",
    title: "Critical Rhythm",
    desc: "+30% tap",
    lane: "manual",
    x: 640,
    y: 280,
    costCredits: 420,
    costCores: 0,
    requires: ["m7"],
    effects: { tapPct: 0.3 },
  },
  {
    id: "m9",
    title: "Manual Apex",
    desc: "+2 flat tap, +20% points",
    lane: "manual",
    x: 820,
    y: 300,
    costCredits: 700,
    costCores: 0,
    requires: ["m8", "m6"],
    effects: { tapFlat: 2, pointsPct: 0.2 },
  },
  {
    id: "i1",
    title: "Spark Drone",
    desc: "+0.4 idle/s",
    lane: "idle",
    x: 180,
    y: 520,
    costCredits: 80,
    costCores: 0,
    requires: [],
    effects: { idleDps: 0.4 },
  },
  {
    id: "i2",
    title: "Auto Lattice",
    desc: "+0.7 idle/s",
    lane: "idle",
    x: 300,
    y: 560,
    costCredits: 150,
    costCores: 0,
    requires: ["i1"],
    effects: { idleDps: 0.7 },
  },
  {
    id: "i3",
    title: "Thread Cluster",
    desc: "+1.0 idle/s",
    lane: "idle",
    x: 420,
    y: 590,
    costCredits: 230,
    costCores: 0,
    requires: ["i2"],
    effects: { idleDps: 1 },
  },
  {
    id: "i4",
    title: "Relentless Loop",
    desc: "+1.2 idle/s",
    lane: "idle",
    x: 540,
    y: 560,
    costCredits: 320,
    costCores: 0,
    requires: ["i3"],
    effects: { idleDps: 1.2 },
  },
  {
    id: "i5",
    title: "Nanite Rain",
    desc: "+1.6 idle/s, +8% points",
    lane: "idle",
    x: 660,
    y: 520,
    costCredits: 420,
    costCores: 0,
    requires: ["i4"],
    effects: { idleDps: 1.6, pointsPct: 0.08 },
  },
  {
    id: "i6",
    title: "Orbit Engine",
    desc: "+2.0 idle/s",
    lane: "idle",
    x: 780,
    y: 480,
    costCredits: 560,
    costCores: 0,
    requires: ["i5"],
    effects: { idleDps: 2 },
  },
  {
    id: "i7",
    title: "Quiet Surge",
    desc: "+0.9 idle/s, +10% timer",
    lane: "idle",
    x: 500,
    y: 470,
    costCredits: 300,
    costCores: 0,
    requires: ["i3"],
    effects: { idleDps: 0.9, timePct: 0.1 },
  },
  {
    id: "i8",
    title: "Dormant Furnace",
    desc: "+1.4 idle/s",
    lane: "idle",
    x: 640,
    y: 430,
    costCredits: 450,
    costCores: 0,
    requires: ["i7"],
    effects: { idleDps: 1.4 },
  },
  {
    id: "i9",
    title: "Idle Apex",
    desc: "+3.0 idle/s, +15% points",
    lane: "idle",
    x: 820,
    y: 410,
    costCredits: 730,
    costCores: 0,
    requires: ["i8", "i6"],
    effects: { idleDps: 3, pointsPct: 0.15 },
  },
  {
    id: "u1",
    title: "Chrono Seed",
    desc: "+8% timer",
    lane: "utility",
    x: 260,
    y: 350,
    costCredits: 120,
    costCores: 0,
    requires: ["m1", "i1"],
    effects: { timePct: 0.08 },
  },
  {
    id: "u2",
    title: "Credit Pulse",
    desc: "+12% points",
    lane: "utility",
    x: 380,
    y: 350,
    costCredits: 190,
    costCores: 0,
    requires: ["u1"],
    effects: { pointsPct: 0.12 },
  },
  {
    id: "u3",
    title: "Cycle Sync",
    desc: "+10% timer, +10% points",
    lane: "utility",
    x: 500,
    y: 350,
    costCredits: 280,
    costCores: 0,
    requires: ["u2"],
    effects: { timePct: 0.1, pointsPct: 0.1 },
  },
  {
    id: "u4",
    title: "Neon Relay",
    desc: "+15% points",
    lane: "utility",
    x: 620,
    y: 350,
    costCredits: 370,
    costCores: 0,
    requires: ["u3"],
    effects: { pointsPct: 0.15 },
  },
  {
    id: "u5",
    title: "Pulse Equilibrium",
    desc: "+12% timer",
    lane: "utility",
    x: 740,
    y: 350,
    costCredits: 470,
    costCores: 0,
    requires: ["u4"],
    effects: { timePct: 0.12 },
  },
  {
    id: "u6",
    title: "Convergence",
    desc: "+18% tap, +1.2 idle/s",
    lane: "utility",
    x: 860,
    y: 350,
    costCredits: 620,
    costCores: 0,
    requires: ["u5", "m9", "i9"],
    effects: { tapPct: 0.18, idleDps: 1.2 },
  },
  {
    id: "u7",
    title: "Manual Echo",
    desc: "+1 flat tap",
    lane: "manual",
    x: 940,
    y: 250,
    costCredits: 520,
    costCores: 0,
    requires: ["m9"],
    effects: { tapFlat: 1 },
  },
  {
    id: "u8",
    title: "Idle Echo",
    desc: "+1.2 idle/s",
    lane: "idle",
    x: 940,
    y: 450,
    costCredits: 520,
    costCores: 0,
    requires: ["i9"],
    effects: { idleDps: 1.2 },
  },
  {
    id: "u9",
    title: "Starforged Core",
    desc: "+30% tap, +2.5 idle/s, +25% points",
    lane: "utility",
    x: 1060,
    y: 350,
    costCredits: 980,
    costCores: 0,
    requires: ["u6", "u7", "u8"],
    effects: { tapPct: 0.3, idleDps: 2.5, pointsPct: 0.25 },
  },
];

const dom = {
  screens: {
    start: document.getElementById("startScreen"),
    game: document.getElementById("gameScreen"),
    recap: document.getElementById("recapScreen"),
  },
  colorSwatches: document.getElementById("colorSwatches"),
  customColorInput: document.getElementById("customColorInput"),
  startRunBtn: document.getElementById("startRunBtn"),
  hardResetBtn: document.getElementById("hardResetBtn"),
  gameCanvas: document.getElementById("gameCanvas"),
  canvasWrap: document.getElementById("canvasWrap"),
  pauseOverlay: document.getElementById("pauseOverlay"),
  pauseBtn: document.getElementById("pauseBtn"),
  resumeBtn: document.getElementById("resumeBtn"),
  pauseResetRunBtn: document.getElementById("pauseResetRunBtn"),
  pauseHardResetBtn: document.getElementById("pauseHardResetBtn"),
  pauseToStartBtn: document.getElementById("pauseToStartBtn"),
  tutorialTip: document.getElementById("tutorialTip"),
  closeTutorialBtn: document.getElementById("closeTutorialBtn"),
  hudRunPoints: document.getElementById("hudRunPoints"),
  hudBankPoints: document.getElementById("hudBankPoints"),
  hudMacroCores: document.getElementById("hudMacroCores"),
  hudTapPower: document.getElementById("hudTapPower"),
  hudIdleDps: document.getElementById("hudIdleDps"),
  hudTimer: document.getElementById("hudTimer"),
  hudTileHp: document.getElementById("hudTileHp"),
  recapStats: document.getElementById("recapStats"),
  skillBankPointsLabel: document.getElementById("skillBankPointsLabel"),
  skillMacroCoresLabel: document.getElementById("skillMacroCoresLabel"),
  skillTreeBoard: document.getElementById("skillTreeBoard"),
  skillLinks: document.getElementById("skillLinks"),
  skillTreeNodes: document.getElementById("skillTreeNodes"),
  newRunBtn: document.getElementById("newRunBtn"),
  backToStartBtn: document.getElementById("backToStartBtn"),
};

const ctx = dom.gameCanvas.getContext("2d");

const state = {
  screen: "start",
  paused: false,
  selectedColor: PRESET_SWATCHES[0],
  lastRunSummary: null,
  meta: {
    bankPoints: 0,
    macroCores: 0,
    skillNodes: [],
    tutorialSeen: false,
  },
  run: null,
  canvas: {
    width: 0,
    height: 0,
    dpr: 1,
  },
  input: {
    pointerDown: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    dragging: false,
  },
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getDefaultMeta() {
  return {
    bankPoints: 0,
    macroCores: 0,
    skillNodes: [],
    tutorialSeen: false,
    selectedColor: PRESET_SWATCHES[0],
  };
}

function loadMeta() {
  const fallback = getDefaultMeta();
  try {
    const raw = localStorage.getItem(SAVE_KEY) || LEGACY_SAVE_KEYS.map((key) => localStorage.getItem(key)).find(Boolean);
    if (!raw) {
      state.meta = fallback;
      state.selectedColor = fallback.selectedColor;
      return;
    }

    const parsed = JSON.parse(raw);
    state.meta = {
      ...fallback,
      ...parsed,
      bankPoints: Number.isFinite(parsed.bankPoints) ? parsed.bankPoints : fallback.bankPoints,
      macroCores: Number.isFinite(parsed.macroCores) ? parsed.macroCores : fallback.macroCores,
      skillNodes: Array.isArray(parsed.skillNodes) ? parsed.skillNodes : [],
    };

    state.selectedColor = state.meta.selectedColor || PRESET_SWATCHES[0];
  } catch (_error) {
    state.meta = fallback;
    state.selectedColor = fallback.selectedColor;
  }
}

function saveMeta() {
  state.meta.selectedColor = state.selectedColor;
  localStorage.setItem(SAVE_KEY, JSON.stringify(state.meta));
}

function clearAllSaves() {
  for (const key of ALL_SAVE_KEYS) {
    localStorage.removeItem(key);
  }
}

function performHardReset() {
  const confirmed = window.confirm("This will delete all Tile Tapper progress. Continue?");
  if (!confirmed) {
    return;
  }
  clearAllSaves();
  window.location.reload();
}

function setPaused(nextPaused) {
  state.paused = Boolean(nextPaused && state.screen === "game");
  dom.pauseOverlay.classList.toggle("hidden", !state.paused);
  dom.pauseBtn.textContent = state.paused ? "Resume" : "Pause";
}

function showScreen(name) {
  state.screen = name;
  dom.screens.start.classList.toggle("active", name === "start");
  dom.screens.game.classList.toggle("active", name === "game");
  dom.screens.recap.classList.toggle("active", name === "recap");
  if (name !== "game") {
    setPaused(false);
  }

  if (name === "game") {
    window.requestAnimationFrame(() => {
      resizeCanvas();
      renderGame();
    });
  }
}

function createRunState() {
  return {
    tiles: new Map(),
    current: { q: 0, r: 0 },
    camera: { x: 0, y: 0 },
    points: 0,
    tilesConquered: 0,
    farthestDistance: 0,
    macroCoresGained: 0,
    recentTiles: [],
    roundTimeTotal: 0,
    roundTimeLeft: 0,
    timerRunning: false,
    completedCombos: new Set(),
    floatingTexts: [],
    comboPulse: [],
    macroHighlights: [],
    idleFloatProgress: 0,
    conqueredOrder: [],
    macroGroupsAwarded: 0,
  };
}

function tileKey(q, r) {
  return `${q},${r}`;
}

function parseTileKey(key) {
  const [q, r] = key.split(",").map(Number);
  return { q, r };
}

function axialDistance(a, b) {
  return (Math.abs(a.q - b.q) + Math.abs(a.r - b.r) + Math.abs((a.q + a.r) - (b.q + b.r))) / 2;
}

function getTileLevel(q, r) {
  return Math.round(axialDistance({ q, r }, { q: 0, r: 0 }));
}

function getBossTypeForTile(q, r) {
  const level = getTileLevel(q, r);
  if (level === 0) {
    return null;
  }
  if (level === 50 || level === 100) {
    return "mega";
  }
  if (level % 10 === 0) {
    return "boss";
  }
  return null;
}

function getBossVisualColor(bossType) {
  if (bossType === "mega") {
    return "#ff4bd6";
  }
  if (bossType === "boss") {
    return "#ff9f5a";
  }
  return null;
}

function computeTileMaxHP(q, r, conqueredCount, bossType = null) {
  const dist = axialDistance({ q, r }, { q: 0, r: 0 });
  const hp = BALANCE.BASE_HP * Math.pow(BALANCE.DISTANCE_HP_GROWTH, dist) * Math.pow(BALANCE.PROGRESSION_HP_GROWTH, conqueredCount);
  const bossMultiplier = bossType === "mega" ? 5.2 : bossType === "boss" ? 2.7 : 1;
  return Math.max(6, Math.round(hp * bossMultiplier));
}

function getTile(q, r) {
  if (!state.run) {
    return null;
  }
  return state.run.tiles.get(tileKey(q, r)) || null;
}

function ensureTile(q, r) {
  const run = state.run;
  if (!run) {
    return null;
  }

  const key = tileKey(q, r);
  const existing = run.tiles.get(key);
  if (existing) {
    return existing;
  }

  const bossType = getBossTypeForTile(q, r);
  const maxHP = computeTileMaxHP(q, r, run.tilesConquered, bossType);
  const tile = {
    id: key,
    q,
    r,
    level: getTileLevel(q, r),
    bossType,
    bossColor: getBossVisualColor(bossType),
    maxHP,
    hp: maxHP,
    ownedByPlayer: false,
    ownedColor: null,
  };
  run.tiles.set(key, tile);
  return tile;
}

function getSkillBonuses() {
  const purchased = new Set(state.meta.skillNodes);
  const totals = {
    tapPct: 0,
    tapFlat: 0,
    idleDps: 0,
    timePct: 0,
    pointsPct: 0,
  };

  for (const node of SKILL_NODES) {
    if (!purchased.has(node.id)) {
      continue;
    }
    const fx = node.effects || {};
    totals.tapPct += fx.tapPct || 0;
    totals.tapFlat += fx.tapFlat || 0;
    totals.idleDps += fx.idleDps || 0;
    totals.timePct += fx.timePct || 0;
    totals.pointsPct += fx.pointsPct || 0;
  }

  return totals;
}

function getTapPower() {
  const bonus = getSkillBonuses();
  const scaled = BALANCE.BASE_TAP_DAMAGE * (1 + bonus.tapPct) + bonus.tapFlat;
  return Math.max(1, Math.round(scaled));
}

function getIdleDps() {
  return Math.max(0, getSkillBonuses().idleDps);
}

function getRoundTimeSeconds() {
  const bonus = getSkillBonuses();
  const seconds = Math.round(BALANCE.BASE_ROUND_TIME * (1 + bonus.timePct));
  return Math.min(BALANCE.MAX_TIMER_SECONDS, Math.max(6, seconds));
}

function getPointsMultiplier() {
  return 1 + getSkillBonuses().pointsPct;
}

function computeTileReward(tile) {
  const runProgress = state.run ? Math.sqrt(Math.max(1, state.run.tilesConquered + 1)) : 1;
  const hpInfluence = Math.pow(tile.maxHP, BALANCE.REWARD_EXPONENT) * BALANCE.REWARD_BASE_MULT;
  const levelInfluence = tile.level * 0.8 + runProgress * 2.1;
  const base = 3 + hpInfluence + levelInfluence;
  const bossMultiplier = tile.bossType === "mega" ? 4.8 : tile.bossType === "boss" ? 2.3 : 1;
  return Math.max(2, Math.floor(base * bossMultiplier * getPointsMultiplier()));
}

function awardPoints(amount) {
  if (!state.run) {
    return;
  }
  state.run.points += amount;
  state.meta.bankPoints += amount;
}

function rgbToHex(r, g, b) {
  const h = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

function hexToRgb(hex) {
  const raw = hex.replace("#", "");
  const full = raw.length === 3 ? raw.split("").map((char) => char + char).join("") : raw;
  const int = Number.parseInt(full, 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

function shadeHex(hex, factor = 1, offset = 0) {
  const rgb = hexToRgb(hex);
  return rgbToHex(rgb.r * factor + offset, rgb.g * factor + offset, rgb.b * factor + offset);
}

function complementHex(hex) {
  const rgb = hexToRgb(hex);
  return rgbToHex(255 - rgb.r, 255 - rgb.g, 255 - rgb.b);
}

function colorWithAlpha(hex, alpha) {
  const rgb = hexToRgb(hex);
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

function addFloatingText(q, r, text, color = "#d8f7ff") {
  if (!state.run) {
    return;
  }

  const pixel = axialToPixel(q, r);
  state.run.floatingTexts.push({
    x: pixel.x,
    y: pixel.y,
    text,
    color,
    life: BALANCE.FLOATER_LIFETIME,
    maxLife: BALANCE.FLOATER_LIFETIME,
  });
}

function startRoundForCurrentTile() {
  const run = state.run;
  if (!run) {
    return;
  }

  const current = ensureTile(run.current.q, run.current.r);
  run.roundTimeTotal = getRoundTimeSeconds();
  run.roundTimeLeft = run.roundTimeTotal;
  run.timerRunning = !current.ownedByPlayer;
  run.idleFloatProgress = 0;
}

function startRun() {
  state.run = createRunState();
  setPaused(false);
  ensureTile(0, 0);
  startRoundForCurrentTile();
  showScreen("game");
  resizeCanvas();

  if (!state.meta.tutorialSeen) {
    dom.tutorialTip.classList.remove("hidden");
  } else {
    dom.tutorialTip.classList.add("hidden");
  }

  updateHUD();
}

function endRun() {
  if (!state.run) {
    return;
  }

  const run = state.run;
  state.lastRunSummary = {
    tilesConquered: run.tilesConquered,
    pointsGained: run.points,
    macroCoresGained: run.macroCoresGained,
    farthestDistance: run.farthestDistance,
    recentTiles: deepClone(run.recentTiles.slice(-BALANCE.RECENT_TILE_LIMIT)),
    combosCompleted: run.completedCombos.size,
  };

  renderRecapSummary();
  renderSkillTree();
  setPaused(false);
  showScreen("recap");
  saveMeta();
}

function getNeighbors(q, r) {
  return HEX_DIRECTIONS.map((dir) => ({ q: q + dir.q, r: r + dir.r }));
}

function isOwned(q, r) {
  const tile = getTile(q, r);
  return Boolean(tile && tile.ownedByPlayer);
}

function addMacroHighlight(groupKeys, gain, level) {
  const run = state.run;
  if (!run || groupKeys.length === 0) {
    return;
  }

  const color = complementHex(state.selectedColor);
  run.macroHighlights.push({
    keys: groupKeys,
    color,
    gain,
    level,
    life: BALANCE.HIGHLIGHT_LIFETIME,
    maxLife: BALANCE.HIGHLIGHT_LIFETIME,
  });
}

function evaluateMacroCurrency(anchorTile) {
  const run = state.run;
  if (!run) {
    return;
  }

  const before = run.macroGroupsAwarded;
  const targetGroups = Math.floor(run.conqueredOrder.length / 7);
  while (run.macroGroupsAwarded < targetGroups) {
    run.macroGroupsAwarded += 1;
    state.meta.macroCores += 1;
    run.macroCoresGained += 1;

    const groupStart = (run.macroGroupsAwarded - 1) * 7;
    const groupKeys = run.conqueredOrder.slice(groupStart, groupStart + 7);
    addMacroHighlight(groupKeys, 1, run.macroGroupsAwarded);
    addFloatingText(anchorTile.q, anchorTile.r, "+1 core", complementHex(state.selectedColor));
  }

  if (targetGroups > 0) {
    // Allow a larger macro stage milestone callout at 21, 28, 35...
    if (run.conqueredOrder.length % 21 === 0) {
      addFloatingText(anchorTile.q, anchorTile.r, `Macro Stage ${Math.floor(run.conqueredOrder.length / 7)}`, "#ffd88a");
    }
  }

  if (run.macroGroupsAwarded > before) {
    saveMeta();
  }
}

function checkMiniHexCombos(anchorTile) {
  const run = state.run;
  if (!run) {
    return;
  }

  const candidates = [{ q: anchorTile.q, r: anchorTile.r }, ...getNeighbors(anchorTile.q, anchorTile.r)];

  for (const center of candidates) {
    const comboKey = tileKey(center.q, center.r);
    if (run.completedCombos.has(comboKey)) {
      continue;
    }

    if (!isOwned(center.q, center.r)) {
      continue;
    }

    const complete = getNeighbors(center.q, center.r).every((neighbor) => isOwned(neighbor.q, neighbor.r));
    if (!complete) {
      continue;
    }

    run.completedCombos.add(comboKey);
    const bonus = Math.round(BALANCE.COMBO_BONUS_BASE * getPointsMultiplier());
    awardPoints(bonus);
    addFloatingText(center.q, center.r, `Mini-hex +${bonus}`, "#ffdf7c");
    run.comboPulse.push({ q: center.q, r: center.r, life: 1, maxLife: 1 });
  }
}

function conquerTile(tile) {
  const run = state.run;
  if (!run || tile.ownedByPlayer) {
    return;
  }

  tile.ownedByPlayer = true;
  tile.ownedColor = state.selectedColor;
  tile.hp = 0;

  run.tilesConquered += 1;
  run.farthestDistance = Math.max(run.farthestDistance, axialDistance({ q: 0, r: 0 }, { q: tile.q, r: tile.r }));
  run.conqueredOrder.push(tile.id);

  const reward = computeTileReward(tile);
  awardPoints(reward);

  run.recentTiles.push({
    id: tile.id,
    reward,
    maxHP: tile.maxHP,
  });
  if (run.recentTiles.length > BALANCE.RECENT_TILE_LIMIT) {
    run.recentTiles.shift();
  }

  const rewardText = tile.bossType ? `+${reward} cr (${tile.bossType.toUpperCase()})` : `+${reward} cr`;
  addFloatingText(tile.q, tile.r, rewardText, tile.bossType ? tile.bossColor : "#9cfec2");
  run.timerRunning = false;

  checkMiniHexCombos(tile);
  evaluateMacroCurrency(tile);
  saveMeta();
}

function damageCurrentTile(amount, fromIdle = false) {
  const run = state.run;
  if (!run || amount <= 0) {
    return;
  }

  const tile = ensureTile(run.current.q, run.current.r);
  if (tile.ownedByPlayer) {
    return;
  }

  tile.hp = Math.max(0, tile.hp - amount);
  if (!fromIdle) {
    addFloatingText(tile.q, tile.r, `+${Math.round(amount)}`, "#f4fbff");
  }

  if (tile.hp <= 0) {
    conquerTile(tile);
  }
}

function handleTapOnCurrentTile() {
  damageCurrentTile(getTapPower(), false);
}

function canMoveTo(target) {
  const run = state.run;
  if (!run) {
    return false;
  }

  const currentTile = ensureTile(run.current.q, run.current.r);
  if (!currentTile.ownedByPlayer) {
    return false;
  }

  return axialDistance(run.current, target) === 1;
}

function moveToTile(target) {
  if (!state.run || !canMoveTo(target)) {
    return;
  }

  state.run.current = { q: target.q, r: target.r };
  ensureTile(target.q, target.r);
  startRoundForCurrentTile();
}

function updateRun(deltaSeconds) {
  const run = state.run;
  if (!run) {
    return;
  }
  if (state.paused) {
    return;
  }

  if (run.timerRunning) {
    const idleDps = getIdleDps();
    if (idleDps > 0) {
      const idleDamage = idleDps * deltaSeconds;
      run.idleFloatProgress += idleDamage;
      damageCurrentTile(idleDamage, true);

      if (run.idleFloatProgress >= 0.6 && run.timerRunning) {
        const current = ensureTile(run.current.q, run.current.r);
        addFloatingText(current.q, current.r, `+${run.idleFloatProgress.toFixed(1)}`, "#83e8ff");
        run.idleFloatProgress = 0;
      }
    }

    if (run.timerRunning) {
      run.roundTimeLeft -= deltaSeconds;
      if (run.roundTimeLeft <= 0) {
        run.roundTimeLeft = 0;
        run.timerRunning = false;
        endRun();
        return;
      }
    }
  }

  run.floatingTexts = run.floatingTexts.filter((floater) => {
    floater.life -= deltaSeconds;
    floater.y -= 32 * deltaSeconds;
    return floater.life > 0;
  });

  run.comboPulse = run.comboPulse.filter((pulse) => {
    pulse.life -= deltaSeconds;
    return pulse.life > 0;
  });

  run.macroHighlights = run.macroHighlights.filter((highlight) => {
    highlight.life -= deltaSeconds;
    return highlight.life > 0;
  });
}

function worldToScreen(x, y) {
  const run = state.run;
  const centerX = state.canvas.width / 2;
  const centerY = state.canvas.height / 2;

  if (!run) {
    return { x: centerX + x, y: centerY + y };
  }

  return {
    x: centerX + (x - run.camera.x),
    y: centerY + (y - run.camera.y),
  };
}

function screenToWorld(x, y) {
  const run = state.run;
  const centerX = state.canvas.width / 2;
  const centerY = state.canvas.height / 2;

  if (!run) {
    return { x: x - centerX, y: y - centerY };
  }

  return {
    x: x + run.camera.x - centerX,
    y: y + run.camera.y - centerY,
  };
}

// Pointy-top axial coordinate conversion.
function axialToPixel(q, r) {
  return {
    x: BALANCE.HEX_SIZE * SQRT3 * (q + r / 2),
    y: BALANCE.HEX_SIZE * 1.5 * r,
  };
}

function pixelToAxial(x, y) {
  return {
    q: (SQRT3 / 3 * x - (1 / 3) * y) / BALANCE.HEX_SIZE,
    r: ((2 / 3) * y) / BALANCE.HEX_SIZE,
  };
}

// Cube rounding keeps click-to-hex selection stable near edges.
function roundAxial(q, r) {
  let x = q;
  let z = r;
  let y = -x - z;

  let rx = Math.round(x);
  let ry = Math.round(y);
  let rz = Math.round(z);

  const xDiff = Math.abs(rx - x);
  const yDiff = Math.abs(ry - y);
  const zDiff = Math.abs(rz - z);

  if (xDiff > yDiff && xDiff > zDiff) {
    rx = -ry - rz;
  } else if (yDiff > zDiff) {
    ry = -rx - rz;
  } else {
    rz = -rx - ry;
  }

  return { q: rx, r: rz };
}

function getHexCorners(centerX, centerY, size) {
  const corners = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = ((60 * i - 30) * Math.PI) / 180;
    corners.push({
      x: centerX + size * Math.cos(angle),
      y: centerY + size * Math.sin(angle),
    });
  }
  return corners;
}

function drawPathFromCorners(corners) {
  ctx.beginPath();
  ctx.moveTo(corners[0].x, corners[0].y);
  for (let i = 1; i < corners.length; i += 1) {
    ctx.lineTo(corners[i].x, corners[i].y);
  }
  ctx.closePath();
}

function drawFlatHex(corners, baseHex, strokeStyle, lineWidth = 1.2, glow = false) {
  drawPathFromCorners(corners);
  const grad = ctx.createLinearGradient(corners[5].x, corners[5].y, corners[2].x, corners[2].y);
  grad.addColorStop(0, shadeHex(baseHex, 1.08, 6));
  grad.addColorStop(0.58, shadeHex(baseHex, 0.96));
  grad.addColorStop(1, shadeHex(baseHex, 0.82));

  if (glow) {
    ctx.save();
    ctx.shadowColor = colorWithAlpha(baseHex, 0.9);
    ctx.shadowBlur = 10;
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = grad;
    ctx.fill();
  }

  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(corners[5].x, corners[5].y);
  ctx.lineTo(corners[0].x, corners[0].y);
  ctx.lineTo(corners[1].x, corners[1].y);
  ctx.strokeStyle = "rgba(210, 247, 255, 0.34)";
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawTile(q, r) {
  const run = state.run;
  if (!run) {
    return;
  }

  const world = axialToPixel(q, r);
  const screen = worldToScreen(world.x, world.y);

  const margin = BALANCE.HEX_SIZE * 2.6;
  if (screen.x < -margin || screen.y < -margin || screen.x > state.canvas.width + margin || screen.y > state.canvas.height + margin) {
    return;
  }

  const tile = getTile(q, r);
  const isCurrent = run.current.q === q && run.current.r === r;
  const isMoveCandidate = canMoveTo({ q, r });
  const corners = getHexCorners(screen.x, screen.y, BALANCE.HEX_SIZE - 1);

  let baseHex = "#1a2342";
  let stroke = "rgba(83, 148, 197, 0.23)";
  let lineWidth = 1.1;
  let glow = false;

  if (tile && tile.ownedByPlayer) {
    baseHex = tile.ownedColor;
    stroke = "rgba(235, 249, 255, 0.54)";
    lineWidth = 1.8;
    glow = true;
  } else if (tile) {
    baseHex = "#243a67";
    stroke = "rgba(140, 194, 244, 0.32)";
    if (tile.bossType) {
      baseHex = tile.bossType === "mega" ? "#422045" : "#433029";
      stroke = colorWithAlpha(tile.bossColor, 0.82);
      lineWidth = 2.1;
      glow = true;
    }
  }

  drawFlatHex(corners, baseHex, stroke, lineWidth, glow);

  if (isMoveCandidate && !isCurrent) {
    drawPathFromCorners(corners);
    ctx.strokeStyle = "rgba(110, 232, 255, 0.58)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  if (isCurrent) {
    const bossPulse = tile && tile.bossType ? 0.6 + 0.4 * Math.sin(performance.now() / 180) : 0;
    drawPathFromCorners(corners);
    ctx.strokeStyle = tile && tile.bossType ? colorWithAlpha(tile.bossColor, 0.78 + bossPulse * 0.18) : "rgba(255, 247, 164, 0.95)";
    ctx.lineWidth = tile && tile.bossType ? 3.4 + bossPulse * 1.2 : 3;
    ctx.stroke();
  }

  if (tile && !tile.ownedByPlayer) {
    ctx.fillStyle = "rgba(228, 246, 255, 0.92)";
    ctx.font = "11px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${Math.ceil(tile.hp)}/${tile.maxHP}`, screen.x, screen.y + 3);

    if (tile.bossType) {
      ctx.fillStyle = colorWithAlpha(tile.bossColor, 0.95);
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.fillText(tile.bossType === "mega" ? "MEGA" : "BOSS", screen.x, screen.y - 12);
    }
  }
}

function drawMacroHighlights() {
  const run = state.run;
  if (!run) {
    return;
  }

  for (const highlight of run.macroHighlights) {
    const alpha = highlight.life / highlight.maxLife;
    let centerX = 0;
    let centerY = 0;

    for (const key of highlight.keys) {
      const pos = parseTileKey(key);
      const world = axialToPixel(pos.q, pos.r);
      const screen = worldToScreen(world.x, world.y);
      centerX += screen.x;
      centerY += screen.y;

      const corners = getHexCorners(screen.x, screen.y, BALANCE.HEX_SIZE + 1.8);
      drawPathFromCorners(corners);
      ctx.fillStyle = colorWithAlpha(highlight.color, 0.08 * alpha);
      ctx.fill();
      ctx.strokeStyle = colorWithAlpha(highlight.color, 0.46 * alpha);
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    centerX /= highlight.keys.length;
    centerY /= highlight.keys.length;
    ctx.fillStyle = colorWithAlpha(highlight.color, 0.92 * alpha);
    ctx.font = "bold 12px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Macro L${highlight.level} +${highlight.gain}`, centerX, centerY);
  }
}

function drawMiniHexOutlines() {
  const run = state.run;
  if (!run) {
    return;
  }

  for (const comboKey of run.completedCombos) {
    const center = parseTileKey(comboKey);
    const world = axialToPixel(center.q, center.r);
    const screen = worldToScreen(world.x, world.y);
    const corners = getHexCorners(screen.x, screen.y, BALANCE.HEX_SIZE * 2.08);

    drawPathFromCorners(corners);
    ctx.fillStyle = colorWithAlpha(state.selectedColor, 0.12);
    ctx.fill();
    ctx.strokeStyle = colorWithAlpha(shadeHex(state.selectedColor, 1.12, 20), 0.78);
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  for (const pulse of run.comboPulse) {
    const world = axialToPixel(pulse.q, pulse.r);
    const screen = worldToScreen(world.x, world.y);
    const size = BALANCE.HEX_SIZE * (2.18 + (1 - pulse.life) * 0.48);
    const alpha = pulse.life / pulse.maxLife;
    const corners = getHexCorners(screen.x, screen.y, size);

    drawPathFromCorners(corners);
    ctx.strokeStyle = `rgba(255, 226, 134, ${0.8 * alpha})`;
    ctx.lineWidth = 2.6;
    ctx.stroke();
  }
}

function drawCurrentTileHpBar() {
  const run = state.run;
  if (!run) {
    return;
  }

  const tile = ensureTile(run.current.q, run.current.r);
  if (tile.ownedByPlayer) {
    return;
  }

  const world = axialToPixel(tile.q, tile.r);
  const screen = worldToScreen(world.x, world.y);
  const width = 80;
  const ratio = tile.maxHP === 0 ? 0 : tile.hp / tile.maxHP;
  const x = screen.x - width / 2;
  const y = screen.y - 34;

  ctx.fillStyle = "rgba(2, 13, 22, 0.82)";
  ctx.fillRect(x, y, width, 8);

  const gradient = ctx.createLinearGradient(x, y, x + width, y);
  if (tile.bossType) {
    gradient.addColorStop(0, tile.bossColor);
    gradient.addColorStop(1, shadeHex(tile.bossColor, 1.25, 26));
  } else {
    gradient.addColorStop(0, "#47f3ff");
    gradient.addColorStop(1, "#77ffc6");
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(x + 1, y + 1, (width - 2) * ratio, 6);

  ctx.strokeStyle = "rgba(188, 241, 255, 0.7)";
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, width, 8);
}

function drawFloatingTexts() {
  const run = state.run;
  if (!run) {
    return;
  }

  for (const floater of run.floatingTexts) {
    const alpha = Math.max(0, floater.life / floater.maxLife);
    const screen = worldToScreen(floater.x, floater.y);
    const rgb = hexToRgb(floater.color);
    ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
    ctx.font = "bold 14px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(floater.text, screen.x, screen.y - 14);
  }
}

function renderGame() {
  if (!state.run) {
    return;
  }

  ctx.clearRect(0, 0, state.canvas.width, state.canvas.height);

  const centerRaw = pixelToAxial(state.run.camera.x, state.run.camera.y);
  const center = roundAxial(centerRaw.q, centerRaw.r);

  for (let dq = -BALANCE.RENDER_RADIUS; dq <= BALANCE.RENDER_RADIUS; dq += 1) {
    const minDr = Math.max(-BALANCE.RENDER_RADIUS, -dq - BALANCE.RENDER_RADIUS);
    const maxDr = Math.min(BALANCE.RENDER_RADIUS, -dq + BALANCE.RENDER_RADIUS);

    for (let dr = minDr; dr <= maxDr; dr += 1) {
      const q = center.q + dq;
      const r = center.r + dr;
      drawTile(q, r);
    }
  }

  drawMacroHighlights();
  drawMiniHexOutlines();
  drawCurrentTileHpBar();
  drawFloatingTexts();
}

function formatTime(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mm = Math.floor(clamped / 60)
    .toString()
    .padStart(2, "0");
  const ss = (clamped % 60).toString().padStart(2, "0");
  return `${mm}:${ss}`;
}

function updateHUD() {
  const run = state.run;
  if (!run || state.screen !== "game") {
    return;
  }

  const current = ensureTile(run.current.q, run.current.r);
  dom.hudRunPoints.textContent = run.points.toString();
  dom.hudBankPoints.textContent = state.meta.bankPoints.toString();
  dom.hudMacroCores.textContent = state.meta.macroCores.toString();
  dom.hudTapPower.textContent = getTapPower().toString();
  dom.hudIdleDps.textContent = getIdleDps().toFixed(1);
  dom.hudTimer.textContent = formatTime(run.roundTimeLeft);
  dom.hudTileHp.textContent = current.ownedByPlayer ? "Owned" : `${Math.ceil(current.hp)}/${current.maxHP}`;
}

function renderRecapSummary() {
  if (!state.lastRunSummary) {
    return;
  }

  const summary = state.lastRunSummary;
  const recent = summary.recentTiles
    .map((tile) => `${tile.id} | HP ${tile.maxHP} | +${tile.reward} cr`)
    .reverse()
    .join("<br>");

  dom.recapStats.innerHTML = `
    <div class="stat-card">Tiles Conquered <span class="value">${summary.tilesConquered}</span></div>
    <div class="stat-card">Credits Gained <span class="value">${summary.pointsGained}</span></div>
    <div class="stat-card">Macro Cores Gained <span class="value">${summary.macroCoresGained}</span></div>
    <div class="stat-card">Farthest Distance <span class="value">${summary.farthestDistance}</span></div>
    <div class="stat-card">Mini-Hex Combos <span class="value">${summary.combosCompleted}</span></div>
    <div class="stat-card">Recent Tiles <span class="value">${recent || "None"}</span></div>
  `;
}

function isSkillPurchased(skillId) {
  return state.meta.skillNodes.includes(skillId);
}

function arePrereqsMet(node) {
  return node.requires.every((id) => isSkillPurchased(id));
}

function getSkillCreditCost(node) {
  const level = Number.parseInt(node.id.slice(1), 10) || 1;
  const laneFactor = node.lane === "utility" ? 1.16 : 1;
  let cost = 26 + Math.pow(level, 1.45) * 14 * laneFactor;
  if (level >= 9) {
    cost += 45;
  }
  return Math.round(cost);
}

function getSkillNodePosition(node) {
  const level = Number.parseInt(node.id.slice(1), 10) || 1;
  if (node.lane === "manual") {
    return {
      x: 150 + (level - 1) * 165,
      y: 180 + Math.sin(level * 0.9) * 55,
    };
  }
  if (node.lane === "idle") {
    return {
      x: 150 + (level - 1) * 165,
      y: 560 + Math.sin(level * 0.95 + 1.35) * 50,
    };
  }
  return {
    x: 240 + (level - 1) * 150,
    y: 370 + Math.sin(level * 0.8) * 28,
  };
}

function canPurchaseSkill(node) {
  if (isSkillPurchased(node.id)) {
    return false;
  }

  if (!arePrereqsMet(node)) {
    return false;
  }

  return state.meta.bankPoints >= getSkillCreditCost(node);
}

function purchaseSkill(nodeId) {
  const node = SKILL_NODES.find((entry) => entry.id === nodeId);
  if (!node || !canPurchaseSkill(node)) {
    return;
  }

  state.meta.bankPoints -= getSkillCreditCost(node);
  state.meta.skillNodes.push(node.id);
  saveMeta();
  renderSkillTree();
  updateHUD();
}

function makeSvg(type, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", type);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, String(value));
  }
  return el;
}

function renderSkillTree() {
  dom.skillBankPointsLabel.textContent = state.meta.bankPoints.toString();
  dom.skillMacroCoresLabel.textContent = state.meta.macroCores.toString();
  dom.skillLinks.setAttribute("viewBox", `0 0 ${SKILL_GRAPH_W} ${SKILL_GRAPH_H}`);

  dom.skillTreeNodes.innerHTML = "";
  dom.skillLinks.innerHTML = "";

  const nodeById = new Map(SKILL_NODES.map((node) => [node.id, node]));

  for (const node of SKILL_NODES) {
    for (const prereqId of node.requires) {
      const prereq = nodeById.get(prereqId);
      if (!prereq) {
        continue;
      }

      const fromPos = getSkillNodePosition(prereq);
      const toPos = getSkillNodePosition(node);
      const purchasedPath = isSkillPurchased(prereq.id) && isSkillPurchased(node.id);
      const line = makeSvg("line", {
        x1: fromPos.x,
        y1: fromPos.y,
        x2: toPos.x,
        y2: toPos.y,
        class: purchasedPath ? "skill-link purchased" : "skill-link",
      });
      dom.skillLinks.appendChild(line);
    }
  }

  for (const node of SKILL_NODES) {
    const purchased = isSkillPurchased(node.id);
    const prereqsMet = arePrereqsMet(node);
    const affordable = state.meta.bankPoints >= getSkillCreditCost(node);
    const pos = getSkillNodePosition(node);

    const button = document.createElement("button");
    button.className = `skill-node lane-${node.lane}`;
    button.style.left = `${(pos.x / SKILL_GRAPH_W) * 100}%`;
    button.style.top = `${(pos.y / SKILL_GRAPH_H) * 100}%`;
    button.type = "button";

    if (purchased) {
      button.classList.add("purchased");
    } else if (!prereqsMet) {
      button.classList.add("locked");
    } else if (!affordable) {
      button.classList.add("expensive");
    } else {
      button.classList.add("available");
    }

    const creditCost = getSkillCreditCost(node);
    button.innerHTML = `
      <span class="orb"></span>
      <span class="skill-title">${node.title}</span>
      <span class="skill-desc">${node.desc}</span>
      <span class="skill-cost">${creditCost} cr</span>
    `;

    if (!purchased && prereqsMet && affordable) {
      button.addEventListener("click", () => purchaseSkill(node.id));
    } else {
      button.disabled = true;
    }

    dom.skillTreeNodes.appendChild(button);
  }
}

function buildColorSwatches() {
  dom.colorSwatches.innerHTML = "";

  for (const color of PRESET_SWATCHES) {
    const swatch = document.createElement("button");
    swatch.className = "swatch";
    swatch.style.backgroundColor = color;
    swatch.type = "button";
    swatch.setAttribute("aria-label", `Pick ${color}`);

    if (color.toLowerCase() === state.selectedColor.toLowerCase()) {
      swatch.classList.add("selected");
    }

    swatch.addEventListener("click", () => {
      state.selectedColor = color;
      dom.customColorInput.value = color;
      saveMeta();
      buildColorSwatches();
    });

    dom.colorSwatches.appendChild(swatch);
  }

  dom.customColorInput.value = state.selectedColor;
}

function resizeCanvas() {
  const rect = dom.canvasWrap.getBoundingClientRect();
  state.canvas.dpr = window.devicePixelRatio || 1;
  state.canvas.width = Math.max(1, Math.floor(rect.width));
  state.canvas.height = Math.max(1, Math.floor(rect.height));

  dom.gameCanvas.width = Math.floor(state.canvas.width * state.canvas.dpr);
  dom.gameCanvas.height = Math.floor(state.canvas.height * state.canvas.dpr);
  ctx.setTransform(state.canvas.dpr, 0, 0, state.canvas.dpr, 0, 0);
}

function clientToCanvas(clientX, clientY) {
  const rect = dom.gameCanvas.getBoundingClientRect();
  return {
    x: clientX - rect.left,
    y: clientY - rect.top,
  };
}

function handleMapTap(clientX, clientY) {
  const run = state.run;
  if (!run || state.screen !== "game" || state.paused) {
    return;
  }

  const local = clientToCanvas(clientX, clientY);
  const world = screenToWorld(local.x, local.y);
  const rawAxial = pixelToAxial(world.x, world.y);
  const tapped = roundAxial(rawAxial.q, rawAxial.r);

  if (tapped.q === run.current.q && tapped.r === run.current.r) {
    handleTapOnCurrentTile();
    return;
  }

  moveToTile(tapped);
}

function onPointerDown(event) {
  if (state.screen !== "game" || !state.run || state.paused) {
    return;
  }

  state.input.pointerDown = true;
  state.input.pointerId = event.pointerId;
  state.input.startX = event.clientX;
  state.input.startY = event.clientY;
  state.input.lastX = event.clientX;
  state.input.lastY = event.clientY;
  state.input.dragging = false;

  dom.gameCanvas.setPointerCapture(event.pointerId);
  event.preventDefault();
}

function onPointerMove(event) {
  if (!state.input.pointerDown || event.pointerId !== state.input.pointerId || !state.run) {
    return;
  }

  const deltaX = event.clientX - state.input.lastX;
  const deltaY = event.clientY - state.input.lastY;

  if (!state.input.dragging) {
    const moved = Math.hypot(event.clientX - state.input.startX, event.clientY - state.input.startY);
    if (moved > BALANCE.DRAG_THRESHOLD) {
      state.input.dragging = true;
    }
  }

  if (state.input.dragging) {
    state.run.camera.x -= deltaX;
    state.run.camera.y -= deltaY;
  }

  state.input.lastX = event.clientX;
  state.input.lastY = event.clientY;
  event.preventDefault();
}

function resetPointerState() {
  state.input.pointerDown = false;
  state.input.pointerId = null;
  state.input.dragging = false;
}

function onPointerUp(event) {
  if (event.pointerId !== state.input.pointerId) {
    return;
  }

  const wasDrag = state.input.dragging;
  const clickX = event.clientX;
  const clickY = event.clientY;
  resetPointerState();

  if (!wasDrag) {
    handleMapTap(clickX, clickY);
  }
}

function setupEvents() {
  dom.startRunBtn.addEventListener("click", () => {
    saveMeta();
    startRun();
  });

  dom.hardResetBtn.addEventListener("click", performHardReset);

  dom.customColorInput.addEventListener("input", (event) => {
    state.selectedColor = event.target.value;
    saveMeta();
    buildColorSwatches();
  });

  dom.closeTutorialBtn.addEventListener("click", () => {
    dom.tutorialTip.classList.add("hidden");
    state.meta.tutorialSeen = true;
    saveMeta();
  });

  dom.newRunBtn.addEventListener("click", () => {
    startRun();
  });

  dom.backToStartBtn.addEventListener("click", () => {
    showScreen("start");
    renderSkillTree();
  });

  dom.pauseBtn.addEventListener("click", () => {
    if (!state.run || state.screen !== "game") {
      return;
    }
    setPaused(!state.paused);
  });

  dom.resumeBtn.addEventListener("click", () => setPaused(false));

  dom.pauseResetRunBtn.addEventListener("click", () => {
    startRun();
  });

  dom.pauseHardResetBtn.addEventListener("click", performHardReset);

  dom.pauseToStartBtn.addEventListener("click", () => {
    setPaused(false);
    showScreen("start");
  });

  dom.gameCanvas.addEventListener("pointerdown", onPointerDown, { passive: false });
  dom.gameCanvas.addEventListener("pointermove", onPointerMove, { passive: false });
  dom.gameCanvas.addEventListener("pointerup", onPointerUp, { passive: false });
  dom.gameCanvas.addEventListener("pointercancel", resetPointerState, { passive: true });

  window.addEventListener("resize", resizeCanvas);

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(() => {
      if (state.screen === "game") {
        resizeCanvas();
      }
    });
    observer.observe(dom.canvasWrap);
  }

  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || state.screen !== "game" || !state.run) {
      return;
    }
    setPaused(!state.paused);
  });
}

function update(deltaSeconds) {
  if (state.screen !== "game" || !state.run) {
    return;
  }

  updateRun(deltaSeconds);
  updateHUD();
}

function draw() {
  if (state.screen !== "game" || !state.run) {
    return;
  }
  renderGame();
}

function gameLoop(now) {
  const delta = (now - gameLoop.lastFrame) / 1000;
  gameLoop.lastFrame = now;
  update(delta);
  draw();
  window.requestAnimationFrame(gameLoop);
}

gameLoop.lastFrame = performance.now();

function init() {
  loadMeta();
  buildColorSwatches();
  renderSkillTree();
  setupEvents();
  showScreen("start");

  window.requestAnimationFrame(() => {
    resizeCanvas();
    window.requestAnimationFrame(gameLoop);
  });
}

init();
