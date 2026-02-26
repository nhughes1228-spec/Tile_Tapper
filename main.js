/*
  BALANCE CONSTANTS
  Tweak these first when tuning game feel.
*/
const BALANCE = {
  HEX_SIZE: 34,
  RENDER_RADIUS: 11,
  BASE_HP: 28,
  DISTANCE_HP_GROWTH: 1.105,
  PROGRESSION_HP_GROWTH: 1.032,
  BASE_TAP_DAMAGE: 1,
  BASE_ROUND_TIME: 10,
  REWARD_EXPONENT: 0.55,
  REWARD_BASE_MULT: 1.2,
  COMBO_BONUS_BASE: 0,
  RECENT_TILE_LIMIT: 5,
  DRAG_THRESHOLD: 8,
  FLOATER_LIFETIME: 0.95,
  HIGHLIGHT_LIFETIME: 2.2,
  MAX_TIMER_SECONDS: 180,
  ZONE_PLOT_COST_GROWTH: 1.15,
  PULSE_BASE_MIN_PCT: 0.1,
  PULSE_BASE_MAX_PCT: 0.25,
  PULSE_BASE_CHARGE_HEXES: 4,
  PULSE_BASE_MAX_CHARGES: 1,
  PULSE_BASE_START_CHARGES: 1,
  PULSE_BASE_RADIUS: 1,
};

const SAVE_KEY = "tileTapperMetaV20";
const LEGACY_SAVE_KEYS = [];
const ALL_SAVE_KEYS = [
  "tileTapperMetaV1",
  "tileTapperMetaV2",
  "tileTapperMetaV3",
  "tileTapperMetaV4",
  "tileTapperMetaV5",
  "tileTapperMetaV6",
  "tileTapperMetaV7",
  "tileTapperMetaV8",
  "tileTapperMetaV9",
  "tileTapperMetaV10",
  "tileTapperMetaV11",
  "tileTapperMetaV12",
  "tileTapperMetaV13",
  "tileTapperMetaV14",
  "tileTapperMetaV15",
  "tileTapperMetaV16",
  "tileTapperMetaV17",
  "tileTapperMetaV18",
  "tileTapperMetaV19",
  "tileTapperMetaV20",
];
const SQRT3 = Math.sqrt(3);
const SKILL_GRAPH_W = 4200;
const SKILL_GRAPH_H = 2000;
const ZONE_UNLOCK_CORES = 100;
const ZONE_PLOT_BUILD_COST = 5;
const ZONE_SHAPE_COST = 1;
const ZONE_ELEVATION_STEP = 14;
const ZONE_MAX_HEIGHT = 8;
const ZONE_MIN_HEIGHT = -4;
const ZONE_HEX_SIZE = BALANCE.HEX_SIZE * 2;
const ZONE_RENDER_RADIUS = 8;
const ZONE_MATERIALS = {
  basalt: { top: 0.92, side: 0.66, edge: 1.14 },
  oxide: { top: 1.02, side: 0.72, edge: 1.2 },
  alloy: { top: 1.1, side: 0.8, edge: 1.28 },
};

const HEX_DIRECTIONS = [
  { q: 1, r: 0 },
  { q: 1, r: -1 },
  { q: 0, r: -1 },
  { q: -1, r: 0 },
  { q: -1, r: 1 },
  { q: 0, r: 1 },
];
// Direction index -> edge index mapping for pointy-top corners from getHexCorners().
// corners: 0(-30),1(30),2(90),3(150),4(210),5(270)
const DIRECTION_TO_EDGE = [0, 5, 4, 3, 2, 1];

const PRESET_SWATCHES = ["#35c66b", "#2cb5e8", "#f39b3d", "#eb5d74", "#d5bf45", "#8f6be6", "#45d7b2", "#f0f0f0"];

function makeChainCosts(start, count, growth) {
  const costs = [];
  let value = start;
  for (let i = 0; i < count; i += 1) {
    costs.push(Math.max(1, Math.round(value)));
    value *= growth;
  }
  return costs;
}

function formatSkillDesc(effects) {
  const parts = [];
  if (effects.tapFlat) {
    parts.push(`+${effects.tapFlat} tap`);
  }
  if (effects.tapPct) {
    parts.push(`+${Math.round(effects.tapPct * 100)}% tap`);
  }
  if (effects.idleDps) {
    parts.push(`+${effects.idleDps.toFixed(2)} idle/s`);
  }
  if (effects.timePct) {
    parts.push(`+${Math.round(effects.timePct * 100)}% timer`);
  }
  if (effects.pointsPct) {
    parts.push(`+${Math.round(effects.pointsPct * 100)}% points`);
  }
  if (effects.pulseUnlock) {
    parts.push("Unlock Pulse Nova");
  }
  if (effects.pulseMinPctAdd) {
    parts.push(`+${Math.round(effects.pulseMinPctAdd * 100)}% nova min`);
  }
  if (effects.pulseMaxPctAdd) {
    parts.push(`+${Math.round(effects.pulseMaxPctAdd * 100)}% nova max`);
  }
  if (effects.pulseChargeHexesDelta) {
    const delta = effects.pulseChargeHexesDelta;
    if (delta < 0) {
      parts.push(`${Math.abs(delta)} fewer hex/charge`);
    } else {
      parts.push(`+${delta} hex/charge`);
    }
  }
  if (effects.pulseMaxChargesAdd) {
    parts.push(`+${effects.pulseMaxChargesAdd} max charges`);
  }
  if (effects.pulseStartChargesAdd) {
    parts.push(`+${effects.pulseStartChargesAdd} start charges`);
  }
  if (effects.pulseRadiusAdd) {
    parts.push(`+${effects.pulseRadiusAdd} nova radius`);
  }
  return parts.join(", ");
}

function buildSkillNode(id, title, lane, x, y, costCredits, requires, effects) {
  return {
    id,
    title,
    desc: formatSkillDesc(effects),
    lane,
    x,
    y,
    costCredits,
    costCores: 0,
    requires,
    effects,
  };
}

const manualMainTitles = [
  "Pulse Hand",
  "Snap Grip",
  "Vector Knuckles",
  "Fracture Tap",
  "Impact Rhythm",
  "Crush Palm",
  "Anvil Pulse",
  "Rift Fist",
  "Breaker Stance",
  "Shock Driver",
  "Titan Knuckle",
  "Apex Hammer",
  "Seismic Wrist",
  "Core Striker",
  "Monolith Form",
  "Final Contact",
];
const manualMainFlat = [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 6];
const manualMainPct = [0, 0, 0.02, 0, 0, 0.02, 0, 0.03, 0, 0.03, 0, 0.04, 0, 0.04, 0, 0.05];
const manualMainCosts = makeChainCosts(18, manualMainTitles.length, 1.14);
const manualMainNodes = manualMainTitles.map((title, index) => {
  const effects = { tapFlat: manualMainFlat[index] };
  if (manualMainPct[index] > 0) {
    effects.tapPct = manualMainPct[index];
  }
  return buildSkillNode(
    `m${index + 1}`,
    title,
    "manual",
    220 + index * 220,
    240 + Math.sin(index * 0.5) * 22,
    manualMainCosts[index],
    index === 0 ? [] : [`m${index}`],
    effects,
  );
});

const manualBranchDefs = [
  { id: "mx1", title: "Finger Memory", req: "m2", x: 700, y: 430, cost: 38, effects: { tapFlat: 1 } },
  { id: "mx2", title: "Quick Strike", req: "m4", x: 1140, y: 440, cost: 54, effects: { tapFlat: 1, timePct: 0.02 } },
  { id: "mx3", title: "Hard Contact", req: "m6", x: 1580, y: 430, cost: 72, effects: { tapFlat: 2 } },
  { id: "mx4", title: "Resonant Palm", req: "m8", x: 2020, y: 440, cost: 96, effects: { tapFlat: 2, pointsPct: 0.03 } },
  { id: "mx5", title: "Momentum Grip", req: "m10", x: 2460, y: 430, cost: 128, effects: { tapFlat: 3 } },
  { id: "mx6", title: "Overbreak", req: "m12", x: 2900, y: 440, cost: 170, effects: { tapFlat: 3, tapPct: 0.05 } },
  { id: "mx7", title: "Rupture Echo", req: "m14", x: 3340, y: 430, cost: 226, effects: { tapFlat: 4 } },
];
const manualBranchNodes = manualBranchDefs.map((def) =>
  buildSkillNode(def.id, def.title, "manual", def.x, def.y, def.cost, [def.req], def.effects),
);

const utilityDefs = [
  { title: "Chrono Seed", effects: { timePct: 0.04 } },
  { title: "Credit Loop", effects: { pointsPct: 0.04 } },
  { title: "Flow Buffer", effects: { tapFlat: 1 } },
  { title: "Auto Relay", effects: { idleDps: 0.2 } },
  { title: "Clock Weave", effects: { timePct: 0.05 } },
  { title: "Dividend Field", effects: { pointsPct: 0.05 } },
  { title: "Dual Channel", effects: { tapFlat: 1, idleDps: 0.25 } },
  { title: "Round Amplifier", effects: { timePct: 0.05, pointsPct: 0.03 } },
  { title: "Pressure Valve", effects: { tapFlat: 1, pointsPct: 0.03 } },
  { title: "Lattice Drift", effects: { idleDps: 0.35, timePct: 0.03 } },
  { title: "Income Prism", effects: { pointsPct: 0.06 } },
  { title: "Tempo Mesh", effects: { timePct: 0.06 } },
  { title: "Pulse Budget", effects: { tapFlat: 2, pointsPct: 0.04 } },
  { title: "Convergence", effects: { tapFlat: 2, idleDps: 0.45, timePct: 0.04 } },
];
const utilityCosts = makeChainCosts(22, utilityDefs.length, 1.145);
const utilityNodes = utilityDefs.map((def, index) =>
  buildSkillNode(
    `u${index + 1}`,
    def.title,
    "utility",
    320 + index * 265,
    990 + Math.sin(index * 0.52 + 0.2) * 28,
    utilityCosts[index],
    index === 0 ? [] : [`u${index}`],
    def.effects,
  ),
);

const idleMainTitles = [
  "Spark Drone",
  "Idle Thread",
  "Auto Cell",
  "Relay Cluster",
  "Swarm Path",
  "Quiet Reactor",
  "Pulse Orbit",
  "Signal Mesh",
  "Nanite Storm",
  "Drift Array",
  "Echo Furnace",
  "Passive Core",
  "Sleeper Matrix",
  "Autowave",
  "Cold Engine",
  "Idle Apex",
];
const idleMainDps = [0.15, 0.18, 0.22, 0.26, 0.32, 0.38, 0.45, 0.53, 0.62, 0.72, 0.84, 0.98, 1.12, 1.28, 1.46, 1.66];
const idleMainCosts = makeChainCosts(20, idleMainTitles.length, 1.14);
const idleMainNodes = idleMainTitles.map((title, index) => {
  const effects = { idleDps: idleMainDps[index] };
  if (index % 5 === 2) {
    effects.timePct = 0.02;
  }
  if (index % 5 === 4) {
    effects.pointsPct = 0.02;
  }
  return buildSkillNode(
    `i${index + 1}`,
    title,
    "idle",
    220 + index * 220,
    1650 + Math.sin(index * 0.47 + 0.5) * 24,
    idleMainCosts[index],
    index === 0 ? [] : [`i${index}`],
    effects,
  );
});

const idleBranchDefs = [
  { id: "ix1", title: "Drone Cache", req: "i2", x: 760, y: 1460, cost: 42, effects: { idleDps: 0.22 } },
  { id: "ix2", title: "Silent Drift", req: "i4", x: 1200, y: 1450, cost: 58, effects: { idleDps: 0.3, timePct: 0.02 } },
  { id: "ix3", title: "Orbit Banks", req: "i6", x: 1640, y: 1460, cost: 76, effects: { idleDps: 0.42 } },
  { id: "ix4", title: "Coolant Rain", req: "i8", x: 2080, y: 1450, cost: 102, effects: { idleDps: 0.56, pointsPct: 0.02 } },
  { id: "ix5", title: "Autoloom", req: "i10", x: 2520, y: 1460, cost: 138, effects: { idleDps: 0.72 } },
  { id: "ix6", title: "Machine Tide", req: "i12", x: 2960, y: 1450, cost: 186, effects: { idleDps: 0.92 } },
  { id: "ix7", title: "Idle Dominion", req: "i14", x: 3400, y: 1460, cost: 246, effects: { idleDps: 1.14, pointsPct: 0.03 } },
];
const idleBranchNodes = idleBranchDefs.map((def) =>
  buildSkillNode(def.id, def.title, "idle", def.x, def.y, def.cost, [def.req], def.effects),
);

const abilityDefs = [
  { title: "Pulse Nova", effects: { pulseUnlock: 1 } },
  { title: "Nova Reach I", effects: { pulseMaxPctAdd: 0.03 } },
  { title: "Nova Focus I", effects: { pulseMinPctAdd: 0.02 } },
  { title: "Charge Loop I", effects: { pulseChargeHexesDelta: -1 } },
  { title: "Battery Rack I", effects: { pulseMaxChargesAdd: 1 } },
  { title: "Nova Reach II", effects: { pulseMaxPctAdd: 0.04 } },
  { title: "Nova Radius", effects: { pulseRadiusAdd: 1 } },
  { title: "Flux Injector", effects: { pulseChargeHexesDelta: -1, pulseMinPctAdd: 0.02 } },
  { title: "Hot Start", effects: { pulseStartChargesAdd: 1 } },
  { title: "Battery Rack II", effects: { pulseMaxChargesAdd: 1 } },
  { title: "Nova Focus II", effects: { pulseMinPctAdd: 0.03, pulseMaxPctAdd: 0.03 } },
  { title: "Cataclysm Node", effects: { pulseMaxPctAdd: 0.05, pulseChargeHexesDelta: -1 } },
];
const abilityCosts = makeChainCosts(26, abilityDefs.length, 1.18);
const abilityNodes = abilityDefs.map((def, index) =>
  buildSkillNode(
    `a${index + 1}`,
    def.title,
    "ability",
    3750 + Math.sin(index * 0.85) * 130,
    260 + index * 150,
    abilityCosts[index],
    index === 0 ? [] : [`a${index}`],
    def.effects,
  ),
);

const SKILL_NODES = [
  ...manualMainNodes,
  ...manualBranchNodes,
  ...utilityNodes,
  ...idleMainNodes,
  ...idleBranchNodes,
  ...abilityNodes,
];

const dom = {
  screens: {
    start: document.getElementById("startScreen"),
    game: document.getElementById("gameScreen"),
    recap: document.getElementById("recapScreen"),
    zone: document.getElementById("zoneScreen"),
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
  abilityBtn: document.getElementById("abilityBtn"),
  hudAbility: document.getElementById("hudAbility"),
  recapStats: document.getElementById("recapStats"),
  recapComboLine: document.getElementById("recapComboLine"),
  skillBankPointsLabel: document.getElementById("skillBankPointsLabel"),
  skillMacroCoresLabel: document.getElementById("skillMacroCoresLabel"),
  skillTreeBoard: document.getElementById("skillTreeBoard"),
  skillLinks: document.getElementById("skillLinks"),
  skillTreeNodes: document.getElementById("skillTreeNodes"),
  newRunBtn: document.getElementById("newRunBtn"),
  backToStartBtn: document.getElementById("backToStartBtn"),
  enterZoneBtn: document.getElementById("enterZoneBtn"),
  zoneCanvas: document.getElementById("zoneCanvas"),
  zoneCanvasWrap: document.getElementById("zoneCanvasWrap"),
  zoneBackBtn: document.getElementById("zoneBackBtn"),
  zoneMacroCoresLabel: document.getElementById("zoneMacroCoresLabel"),
  zoneColorInput: document.getElementById("zoneColorInput"),
  zoneMaterialSelect: document.getElementById("zoneMaterialSelect"),
  zoneToolBuild: document.getElementById("zoneToolBuild"),
  zoneToolRaise: document.getElementById("zoneToolRaise"),
  zoneToolLower: document.getElementById("zoneToolLower"),
  zoneToolPaint: document.getElementById("zoneToolPaint"),
  zoneToolMaterial: document.getElementById("zoneToolMaterial"),
};

const ctx = dom.gameCanvas.getContext("2d");
const zoneCtx = dom.zoneCanvas.getContext("2d");

const state = {
  screen: "start",
  paused: false,
  selectedColor: PRESET_SWATCHES[0],
  lastRunSummary: null,
  meta: {
    bankPoints: 0,
    macroCores: 0,
    zoneUnlocked: false,
    skillNodes: [],
    tutorialSeen: false,
    zone: {
      plots: {},
      camera: { x: 0, y: 0 },
      selectedTool: "build",
      selectedColor: "#7b8e9c",
      selectedMaterial: "basalt",
    },
  },
  run: null,
  canvas: {
    width: 0,
    height: 0,
    dpr: 1,
  },
  zoneCanvas: {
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
  zoneInput: {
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
    zoneUnlocked: false,
    skillNodes: [],
    tutorialSeen: false,
    selectedColor: PRESET_SWATCHES[0],
    zone: {
      plots: {},
      camera: { x: 0, y: 0 },
      selectedTool: "build",
      selectedColor: "#7b8e9c",
      selectedMaterial: "basalt",
    },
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
    const parsedZone = parsed?.zone || {};
    state.meta = {
      ...fallback,
      ...parsed,
      bankPoints: Number.isFinite(parsed.bankPoints) ? parsed.bankPoints : fallback.bankPoints,
      macroCores: Number.isFinite(parsed.macroCores) ? parsed.macroCores : fallback.macroCores,
      zoneUnlocked: Boolean(parsed.zoneUnlocked),
      skillNodes: Array.isArray(parsed.skillNodes) ? parsed.skillNodes : [],
      zone: {
        ...fallback.zone,
        ...parsedZone,
        plots: parsedZone && typeof parsedZone.plots === "object" && parsedZone.plots ? parsedZone.plots : {},
        camera:
          parsedZone && parsedZone.camera && Number.isFinite(parsedZone.camera.x) && Number.isFinite(parsedZone.camera.y)
            ? { x: parsedZone.camera.x, y: parsedZone.camera.y }
            : { ...fallback.zone.camera },
        selectedTool: ["build", "raise", "lower", "paint", "material"].includes(parsedZone.selectedTool)
          ? parsedZone.selectedTool
          : fallback.zone.selectedTool,
        selectedColor:
          typeof parsedZone.selectedColor === "string" && parsedZone.selectedColor.startsWith("#")
            ? parsedZone.selectedColor
            : fallback.zone.selectedColor,
        selectedMaterial: ZONE_MATERIALS[parsedZone.selectedMaterial] ? parsedZone.selectedMaterial : fallback.zone.selectedMaterial,
      },
    };

    state.selectedColor = state.meta.selectedColor || PRESET_SWATCHES[0];
    if (state.meta.macroCores >= ZONE_UNLOCK_CORES) {
      state.meta.zoneUnlocked = true;
    }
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
  dom.screens.zone.classList.toggle("active", name === "zone");
  if (name !== "game") {
    setPaused(false);
  }

  if (name === "game") {
    window.requestAnimationFrame(() => {
      resizeCanvas();
      renderGame();
    });
  }
  if (name === "zone") {
    window.requestAnimationFrame(() => {
      resizeZoneCanvas();
      renderZone();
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
    bossesDefeated: 0,
    farthestDistance: 0,
    macroCoresGained: 0,
    recentTiles: [],
    roundTimeTotal: 0,
    roundTimeLeft: 0,
    timerRunning: false,
    completedMiniHexes: new Set(),
    completedMegaHexes: new Set(),
    completedHex37: new Set(),
    completedHex61: new Set(),
    comboCounts: { 7: 0, 21: 0, 37: 0, 61: 0 },
    mega21Tiles: new Set(),
    floatingTexts: [],
    comboPulse: [],
    macroHighlights: [],
    idleFloatProgress: 0,
    conqueredOrder: [],
    ability: {
      armed: false,
      charges: 0,
      chargeProgress: 0,
    },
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

function computeTileMaxHP(q, r, conqueredCount) {
  const dist = axialDistance({ q, r }, { q: 0, r: 0 });
  const hp = BALANCE.BASE_HP * Math.pow(BALANCE.DISTANCE_HP_GROWTH, dist) * Math.pow(BALANCE.PROGRESSION_HP_GROWTH, conqueredCount);
  return Math.max(6, Math.round(hp));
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

  const maxHP = computeTileMaxHP(q, r, run.tilesConquered);
  const tile = {
    id: key,
    q,
    r,
    level: getTileLevel(q, r),
    isBoss: false,
    bossPrepared: false,
    wasBoss: false,
    bossColor: "#ff9f5a",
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
    pulseUnlock: 0,
    pulseMinPctAdd: 0,
    pulseMaxPctAdd: 0,
    pulseChargeHexesDelta: 0,
    pulseMaxChargesAdd: 0,
    pulseStartChargesAdd: 0,
    pulseRadiusAdd: 0,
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
    totals.pulseUnlock += fx.pulseUnlock || 0;
    totals.pulseMinPctAdd += fx.pulseMinPctAdd || 0;
    totals.pulseMaxPctAdd += fx.pulseMaxPctAdd || 0;
    totals.pulseChargeHexesDelta += fx.pulseChargeHexesDelta || 0;
    totals.pulseMaxChargesAdd += fx.pulseMaxChargesAdd || 0;
    totals.pulseStartChargesAdd += fx.pulseStartChargesAdd || 0;
    totals.pulseRadiusAdd += fx.pulseRadiusAdd || 0;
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

function getPulseSettings() {
  const bonus = getSkillBonuses();
  const unlocked = bonus.pulseUnlock > 0;
  const minPct = Math.max(0.05, BALANCE.PULSE_BASE_MIN_PCT + bonus.pulseMinPctAdd);
  const maxPct = Math.max(minPct + 0.01, BALANCE.PULSE_BASE_MAX_PCT + bonus.pulseMaxPctAdd);
  const chargeHexes = Math.max(1, BALANCE.PULSE_BASE_CHARGE_HEXES + bonus.pulseChargeHexesDelta);
  const maxCharges = Math.max(1, BALANCE.PULSE_BASE_MAX_CHARGES + bonus.pulseMaxChargesAdd);
  const startCharges = Math.min(maxCharges, Math.max(1, BALANCE.PULSE_BASE_START_CHARGES + bonus.pulseStartChargesAdd));
  const radius = Math.max(1, BALANCE.PULSE_BASE_RADIUS + bonus.pulseRadiusAdd);
  return {
    unlocked,
    minPct,
    maxPct,
    chargeHexes,
    maxCharges,
    startCharges,
    radius,
  };
}

function initPulseForRun() {
  const run = state.run;
  if (!run) {
    return;
  }
  const pulse = getPulseSettings();
  if (!pulse.unlocked) {
    run.ability = { armed: false, charges: 0, chargeProgress: 0 };
    return;
  }
  run.ability = {
    armed: false,
    charges: pulse.startCharges,
    chargeProgress: 0,
  };
}

function chargePulseFromConquer(amount = 1) {
  const run = state.run;
  if (!run || amount <= 0) {
    return;
  }
  const pulse = getPulseSettings();
  if (!pulse.unlocked) {
    return;
  }
  if (!run.ability) {
    run.ability = { armed: false, charges: 0, chargeProgress: 0 };
  }

  if (run.ability.charges >= pulse.maxCharges) {
    run.ability.chargeProgress = 0;
    return;
  }

  run.ability.chargeProgress += amount;
  while (run.ability.chargeProgress >= pulse.chargeHexes && run.ability.charges < pulse.maxCharges) {
    run.ability.chargeProgress -= pulse.chargeHexes;
    run.ability.charges += 1;
    addFloatingText(run.current.q, run.current.r, "Pulse +1", "#7eefff");
  }

  if (run.ability.charges >= pulse.maxCharges) {
    run.ability.chargeProgress = 0;
  }
}

function applyDamageToTile(tile, amount, { fromIdle = false, showText = !fromIdle, textColor = "#f4fbff", text = null } = {}) {
  if (!tile || amount <= 0 || tile.ownedByPlayer) {
    return false;
  }

  tile.hp = Math.max(0, tile.hp - amount);
  if (showText) {
    addFloatingText(tile.q, tile.r, text || `+${Math.round(amount)}`, textColor);
  }

  if (tile.hp <= 0) {
    conquerTile(tile);
  }
  return true;
}

function armPulseAbility() {
  const run = state.run;
  if (!run || state.screen !== "game" || state.paused) {
    return;
  }

  const pulse = getPulseSettings();
  if (!pulse.unlocked || !run.ability || run.ability.charges <= 0) {
    return;
  }

  run.ability.armed = !run.ability.armed;
}

function applyPulseNovaFromCurrentTap(baseTapDamage) {
  const run = state.run;
  if (!run || !run.ability || !run.ability.armed) {
    return;
  }

  const pulse = getPulseSettings();
  if (!pulse.unlocked || run.ability.charges <= 0) {
    run.ability.armed = false;
    return;
  }

  run.ability.armed = false;
  run.ability.charges -= 1;

  const center = { q: run.current.q, r: run.current.r };
  const area = getHexAreaTiles(center, pulse.radius);
  let hitCount = 0;

  for (const tilePos of area) {
    if (tilePos.q === center.q && tilePos.r === center.r) {
      continue;
    }
    const tile = ensureTile(tilePos.q, tilePos.r);
    if (!tile || tile.ownedByPlayer) {
      continue;
    }
    const ratio = pulse.minPct + Math.random() * (pulse.maxPct - pulse.minPct);
    const splashDamage = baseTapDamage * ratio;
    if (applyDamageToTile(tile, splashDamage, { fromIdle: true, showText: false })) {
      addFloatingText(tile.q, tile.r, `~${splashDamage.toFixed(1)}`, "#85ebff");
      hitCount += 1;
    }
  }

  addFloatingText(center.q, center.r, hitCount > 0 ? `Pulse Nova x${hitCount}` : "Pulse Nova", "#65ecff");
}

function computeTileReward(tile) {
  const hash = Math.abs(tile.q * 92821 + tile.r * 68917 + tile.level * 2713) % 100;
  const bracketBase = hash < 75 ? 2 : hash < 95 ? 8 : 24;
  const phaseFactor = state.run ? 1 + state.run.bossesDefeated * 0.5 : 1;
  const bracketReward = Math.round(bracketBase * phaseFactor);
  const bossMultiplier = tile.isBoss ? 3 : 1;
  return Math.max(2, Math.floor(bracketReward * bossMultiplier * getPointsMultiplier()));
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
  const shouldBeBoss = !current.ownedByPlayer && (run.tilesConquered + 1) % 10 === 0;
  if (shouldBeBoss && !current.bossPrepared) {
    current.isBoss = true;
    current.bossPrepared = true;
    current.maxHP = Math.round(current.maxHP * 3.2);
    current.hp = current.maxHP;
  }
  run.roundTimeTotal = getRoundTimeSeconds();
  run.roundTimeLeft = run.roundTimeTotal;
  run.timerRunning = !current.ownedByPlayer;
  run.idleFloatProgress = 0;
}

function startRun() {
  state.run = createRunState();
  initPulseForRun();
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
    bossesDefeated: run.bossesDefeated,
    farthestDistance: run.farthestDistance,
    recentTiles: deepClone(run.recentTiles.slice(-BALANCE.RECENT_TILE_LIMIT)),
    comboCounts: {
      7: run.comboCounts[7] || 0,
      21: run.comboCounts[21] || 0,
      37: run.comboCounts[37] || 0,
      61: run.comboCounts[61] || 0,
    },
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

function hasOwnedNeighbor(q, r) {
  return getNeighbors(q, r).some((neighbor) => isOwned(neighbor.q, neighbor.r));
}

function buildEdgeMaskForOwnedNeighbors(q, r) {
  const edgeMask = new Array(6).fill(true);
  for (let dirIndex = 0; dirIndex < HEX_DIRECTIONS.length; dirIndex += 1) {
    const dir = HEX_DIRECTIONS[dirIndex];
    if (isOwned(q + dir.q, r + dir.r)) {
      edgeMask[DIRECTION_TO_EDGE[dirIndex]] = false;
    }
  }
  return edgeMask;
}

function getMiniHexTiles(center) {
  return [{ q: center.q, r: center.r }, ...getNeighbors(center.q, center.r)];
}

function getMiniHexTileKeys(center) {
  return getMiniHexTiles(center).map((tile) => tileKey(tile.q, tile.r));
}

function isMiniHexComplete(center) {
  return getMiniHexTiles(center).every((tile) => isOwned(tile.q, tile.r));
}

function getHexAreaTiles(center, radius) {
  const tiles = [];
  for (let dq = -radius; dq <= radius; dq += 1) {
    const drMin = Math.max(-radius, -dq - radius);
    const drMax = Math.min(radius, -dq + radius);
    for (let dr = drMin; dr <= drMax; dr += 1) {
      tiles.push({ q: center.q + dq, r: center.r + dr });
    }
  }
  return tiles;
}

function getHexAreaTileKeys(center, radius) {
  return getHexAreaTiles(center, radius).map((tile) => tileKey(tile.q, tile.r));
}

function isHexAreaComplete(center, radius) {
  return getHexAreaTiles(center, radius).every((tile) => isOwned(tile.q, tile.r));
}

function formatMacroCoreGain(gain) {
  return gain === 1 ? "(+1 Macro Core)" : `(+${gain} Macro Cores)`;
}

function getComboTierStyle(gain) {
  if (gain >= 25) {
    return {
      color: "#ff57df",
      lineWidth: 3.8,
      fontSize: 18,
      lifetime: BALANCE.HIGHLIGHT_LIFETIME + 1.4,
    };
  }
  if (gain >= 7) {
    return {
      color: "#ffd26a",
      lineWidth: 3.2,
      fontSize: 16,
      lifetime: BALANCE.HIGHLIGHT_LIFETIME + 1.0,
    };
  }
  if (gain >= 3) {
    return {
      color: "#5ff3ff",
      lineWidth: 2.6,
      fontSize: 14,
      lifetime: BALANCE.HIGHLIGHT_LIFETIME + 0.4,
    };
  }
  return {
    color: "#8fff8d",
    lineWidth: 2.2,
    fontSize: 13,
    lifetime: BALANCE.HIGHLIGHT_LIFETIME,
  };
}

function addMacroHighlight(groupKeys, gain) {
  const run = state.run;
  if (!run || groupKeys.length === 0) {
    return;
  }

  const style = getComboTierStyle(gain);
  run.macroHighlights.push({
    keys: groupKeys,
    color: style.color,
    gain,
    text: formatMacroCoreGain(gain),
    lineWidth: style.lineWidth,
    fontSize: style.fontSize,
    life: style.lifetime,
    maxLife: style.lifetime,
  });
}

function maybeAwardMacroCoresForPatterns(anchorTile) {
  const run = state.run;
  if (!run) {
    return;
  }

  let awardedSomething = false;

  const impactedCenters = [{ q: anchorTile.q, r: anchorTile.r }, ...getNeighbors(anchorTile.q, anchorTile.r)];
  const newMiniCenters = [];

  for (const center of impactedCenters) {
    const centerKey = tileKey(center.q, center.r);
    if (run.completedMiniHexes.has(centerKey)) {
      continue;
    }
    if (!isMiniHexComplete(center)) {
      continue;
    }

    run.completedMiniHexes.add(centerKey);
    run.comboCounts[7] = (run.comboCounts[7] || 0) + 1;
    newMiniCenters.push(center);
    state.meta.macroCores += 1;
    run.macroCoresGained += 1;
    addMacroHighlight(getMiniHexTileKeys(center), 1);
    // Macro highlight already displays the core award, so avoid duplicate popup text.
    awardedSomething = true;

    const comboBonus = Math.round(BALANCE.COMBO_BONUS_BASE * getPointsMultiplier());
    if (comboBonus > 0) {
      awardPoints(comboBonus);
      addFloatingText(center.q, center.r, `Mini-hex +${comboBonus}`, "#ffdf7c");
    }
    run.comboPulse.push({ q: center.q, r: center.r, life: 1, maxLife: 1 });
  }

  const megaCandidates = new Set();
  for (const center of newMiniCenters) {
    megaCandidates.add(tileKey(center.q, center.r));
    for (const neighbor of getNeighbors(center.q, center.r)) {
      megaCandidates.add(tileKey(neighbor.q, neighbor.r));
    }
  }

  for (const candidateKey of megaCandidates) {
    if (run.completedMegaHexes.has(candidateKey)) {
      continue;
    }
    const center = parseTileKey(candidateKey);
    const requiredMiniCenters = [center, ...getNeighbors(center.q, center.r)];
    const allMiniComplete = requiredMiniCenters.every((miniCenter) => run.completedMiniHexes.has(tileKey(miniCenter.q, miniCenter.r)));
    if (!allMiniComplete) {
      continue;
    }

    run.completedMegaHexes.add(candidateKey);
    run.comboCounts[21] = (run.comboCounts[21] || 0) + 1;
    state.meta.macroCores += 3;
    run.macroCoresGained += 3;

    const megaTiles = new Set();
    for (const miniCenter of requiredMiniCenters) {
      for (const key of getMiniHexTileKeys(miniCenter)) {
        megaTiles.add(key);
        run.mega21Tiles.add(key);
      }
    }
    addMacroHighlight(Array.from(megaTiles), 3);
    // Macro highlight already displays the core award, so avoid duplicate popup text.
    awardedSomething = true;
  }

  const largeCenters = getHexAreaTiles({ q: anchorTile.q, r: anchorTile.r }, 4);
  for (const center of largeCenters) {
    const centerKey = tileKey(center.q, center.r);

    if (!run.completedHex37.has(centerKey) && isHexAreaComplete(center, 3)) {
      run.completedHex37.add(centerKey);
      run.comboCounts[37] = (run.comboCounts[37] || 0) + 1;
      state.meta.macroCores += 7;
      run.macroCoresGained += 7;
      addMacroHighlight(getHexAreaTileKeys(center, 3), 7);
      run.comboPulse.push({ q: center.q, r: center.r, life: 1, maxLife: 1 });
      awardedSomething = true;
    }

    if (!run.completedHex61.has(centerKey) && isHexAreaComplete(center, 4)) {
      run.completedHex61.add(centerKey);
      run.comboCounts[61] = (run.comboCounts[61] || 0) + 1;
      state.meta.macroCores += 25;
      run.macroCoresGained += 25;
      addMacroHighlight(getHexAreaTileKeys(center, 4), 25);
      run.comboPulse.push({ q: center.q, r: center.r, life: 1, maxLife: 1 });
      awardedSomething = true;
    }
  }

  if (awardedSomething) {
    if (state.meta.macroCores >= ZONE_UNLOCK_CORES) {
      state.meta.zoneUnlocked = true;
    }
    saveMeta();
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

  if (tile.isBoss) {
    tile.wasBoss = true;
    run.bossesDefeated += 1;
  }

  const rewardText = tile.isBoss ? `+${reward} cr (BOSS)` : `+${reward} cr`;
  addFloatingText(tile.q, tile.r, rewardText, tile.isBoss ? tile.bossColor : "#9cfec2");
  run.timerRunning = false;

  maybeAwardMacroCoresForPatterns(tile);
  chargePulseFromConquer(tile.isBoss ? 2 : 1);
  saveMeta();
}

function damageCurrentTile(amount, fromIdle = false) {
  const run = state.run;
  if (!run || amount <= 0) {
    return;
  }

  const tile = ensureTile(run.current.q, run.current.r);
  applyDamageToTile(tile, amount, { fromIdle });
}

function handleTapOnCurrentTile() {
  const tapDamage = getTapPower();
  damageCurrentTile(tapDamage, false);
  applyPulseNovaFromCurrentTap(tapDamage);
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

  if (target.q === run.current.q && target.r === run.current.r) {
    return false;
  }
  if (isOwned(target.q, target.r)) {
    return false;
  }
  return hasOwnedNeighbor(target.q, target.r);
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

function drawPathFromCorners(corners, targetCtx = ctx) {
  targetCtx.beginPath();
  targetCtx.moveTo(corners[0].x, corners[0].y);
  for (let i = 1; i < corners.length; i += 1) {
    targetCtx.lineTo(corners[i].x, corners[i].y);
  }
  targetCtx.closePath();
}

function drawFlatHex(corners, baseHex, strokeStyle, lineWidth = 1.2, glow = false, edgeMask = null, solidFill = false) {
  drawPathFromCorners(corners);
  const grad = ctx.createLinearGradient(corners[5].x, corners[5].y, corners[2].x, corners[2].y);
  grad.addColorStop(0, shadeHex(baseHex, 1.08, 6));
  grad.addColorStop(0.58, shadeHex(baseHex, 0.96));
  grad.addColorStop(1, shadeHex(baseHex, 0.82));
  const fillStyle = solidFill ? shadeHex(baseHex, 0.98, 2) : grad;

  if (glow) {
    ctx.save();
    ctx.shadowColor = colorWithAlpha(baseHex, 0.9);
    ctx.shadowBlur = 10;
    ctx.fillStyle = fillStyle;
    ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }

  if (lineWidth > 0 && strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    if (!edgeMask) {
      ctx.stroke();
    } else {
      for (let i = 0; i < 6; i += 1) {
        if (!edgeMask[i]) {
          continue;
        }
        const next = (i + 1) % 6;
        ctx.beginPath();
        ctx.moveTo(corners[i].x, corners[i].y);
        ctx.lineTo(corners[next].x, corners[next].y);
        ctx.stroke();
      }
    }
  }

  if (!edgeMask && !solidFill && lineWidth > 0 && strokeStyle) {
    ctx.beginPath();
    ctx.moveTo(corners[5].x, corners[5].y);
    ctx.lineTo(corners[0].x, corners[0].y);
    ctx.lineTo(corners[1].x, corners[1].y);
    ctx.strokeStyle = "rgba(210, 247, 255, 0.34)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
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
  let hexRenderSize = BALANCE.HEX_SIZE - 1;

  let baseHex = "#1a2342";
  let stroke = "rgba(83, 148, 197, 0.23)";
  let lineWidth = 1.1;
  let glow = false;
  let solidFill = false;
  let skipBaseDraw = false;
  let edgeMask = null;

  if (tile && tile.ownedByPlayer) {
    baseHex = tile.ownedColor;
    skipBaseDraw = true;
    stroke = null;
    lineWidth = 0;
    glow = false;
    solidFill = false;
    hexRenderSize = BALANCE.HEX_SIZE - 1;
  } else if (tile) {
    baseHex = "#243a67";
    stroke = "rgba(140, 194, 244, 0.32)";
    // Hide unowned-side border where it touches owned territory.
    edgeMask = buildEdgeMaskForOwnedNeighbors(q, r);
    if (tile.isBoss) {
      baseHex = "#433029";
      stroke = colorWithAlpha(tile.bossColor, 0.82);
      lineWidth = 2.1;
      glow = true;
    }
  }

  const corners = getHexCorners(screen.x, screen.y, hexRenderSize);
  if (!skipBaseDraw) {
    drawFlatHex(corners, baseHex, stroke, lineWidth, glow, edgeMask, solidFill);
  }

  if (tile && tile.ownedByPlayer && tile.wasBoss) {
    const inset = getHexCorners(screen.x, screen.y + 2, BALANCE.HEX_SIZE - 5);
    drawPathFromCorners(inset);
    ctx.fillStyle = colorWithAlpha(shadeHex(tile.ownedColor, 0.72, -14), 0.9);
    ctx.fill();
    ctx.strokeStyle = colorWithAlpha(shadeHex(tile.ownedColor, 1.12, 16), 0.78);
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  if (isMoveCandidate && !isCurrent) {
    drawPathFromCorners(corners);
    ctx.strokeStyle = "rgba(110, 232, 255, 0.58)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  if (isCurrent) {
    const bossPulse = tile && tile.isBoss ? 0.6 + 0.4 * Math.sin(performance.now() / 180) : 0;
    drawPathFromCorners(corners);
    ctx.strokeStyle = tile && tile.isBoss ? colorWithAlpha(tile.bossColor, 0.78 + bossPulse * 0.18) : "rgba(255, 247, 164, 0.95)";
    ctx.lineWidth = tile && tile.isBoss ? 3.4 + bossPulse * 1.2 : 3;
    ctx.stroke();
  }

  if (tile && !tile.ownedByPlayer) {
    ctx.fillStyle = "rgba(228, 246, 255, 0.92)";
    ctx.font = "11px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${Math.ceil(tile.hp)}/${tile.maxHP}`, screen.x, screen.y + 3);

    if (tile.isBoss) {
      ctx.fillStyle = colorWithAlpha(tile.bossColor, 0.95);
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.fillText("BOSS", screen.x, screen.y - 12);
    }
  }
}

function drawMacroHighlights() {
  const run = state.run;
  if (!run) {
    return;
  }

  let maxGainOnScreen = 1;
  for (const highlight of run.macroHighlights) {
    maxGainOnScreen = Math.max(maxGainOnScreen, highlight.gain || 1);
  }

  for (const highlight of run.macroHighlights) {
    const alpha = highlight.life / highlight.maxLife;
    const pulse = 0.68 + 0.32 * Math.sin(performance.now() / 150 + highlight.keys.length * 0.17);
    const tierFactor = maxGainOnScreen > (highlight.gain || 1) ? 0.36 : 1.22;
    // Keep highlight geometry locked to tile geometry so adjacent overlay edges align.
    const alignedHexSize = BALANCE.HEX_SIZE - 1;
    let centerX = 0;
    let centerY = 0;

    for (const key of highlight.keys) {
      const pos = parseTileKey(key);
      const world = axialToPixel(pos.q, pos.r);
      const screen = worldToScreen(world.x, world.y);
      centerX += screen.x;
      centerY += screen.y;

      const corners = getHexCorners(screen.x, screen.y, alignedHexSize);
      drawPathFromCorners(corners);
      ctx.fillStyle = colorWithAlpha(highlight.color, (0.12 + pulse * 0.1) * alpha * tierFactor);
      ctx.fill();

      ctx.save();
      ctx.shadowColor = colorWithAlpha(highlight.color, 0.9 * alpha * tierFactor);
      ctx.shadowBlur = (8 + pulse * 8) * Math.max(0.65, tierFactor);
      ctx.strokeStyle = colorWithAlpha(highlight.color, (0.72 + pulse * 0.2) * alpha * tierFactor);
      ctx.lineWidth = highlight.lineWidth * tierFactor;
      ctx.stroke();
      ctx.restore();
    }

    centerX /= highlight.keys.length;
    centerY /= highlight.keys.length;
    ctx.fillStyle = colorWithAlpha(highlight.color, 0.98 * alpha * Math.max(0.45, tierFactor));
    ctx.font = `bold ${Math.round(highlight.fontSize * Math.max(0.72, tierFactor))}px 'Trebuchet MS', sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(highlight.text, centerX, centerY - 4);
  }
}

function drawMiniHexOutlines() {
  const run = state.run;
  if (!run) {
    return;
  }
  const comboHexSize = BALANCE.HEX_SIZE - 1;

  const maxCompletedTier = run.completedHex61.size > 0 ? 61 : run.completedHex37.size > 0 ? 37 : run.completedMegaHexes.size > 0 ? 21 : 7;
  const dimByTier = {
    7: maxCompletedTier > 7 ? 0.18 : 1,
    21: maxCompletedTier > 21 ? 0.26 : 1,
    37: maxCompletedTier > 37 ? 0.42 : 1,
    61: 1,
  };

  for (const comboKey of run.completedMiniHexes) {
    const center = parseTileKey(comboKey);
    const world = axialToPixel(center.q, center.r);
    const screen = worldToScreen(world.x, world.y);
    const corners = getHexCorners(screen.x, screen.y, comboHexSize * 2);

    drawPathFromCorners(corners);
    const dim = dimByTier[7];
    ctx.fillStyle = `rgba(144, 255, 167, ${0.15 * dim})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(154, 255, 180, ${0.95 * dim})`;
    ctx.lineWidth = 3.2 * Math.max(0.7, dim);
    ctx.stroke();
  }

  for (const megaKey of run.completedMegaHexes) {
    const center = parseTileKey(megaKey);
    const world = axialToPixel(center.q, center.r);
    const screen = worldToScreen(world.x, world.y);
    const corners = getHexCorners(screen.x, screen.y, comboHexSize * 3);

    drawPathFromCorners(corners);
    const dim = dimByTier[21];
    ctx.fillStyle = `rgba(97, 244, 255, ${0.13 * dim})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(110, 247, 255, ${0.98 * dim})`;
    ctx.lineWidth = 3.8 * Math.max(0.7, dim);
    ctx.stroke();
  }

  for (const key37 of run.completedHex37) {
    const center = parseTileKey(key37);
    const world = axialToPixel(center.q, center.r);
    const screen = worldToScreen(world.x, world.y);
    const corners = getHexCorners(screen.x, screen.y, comboHexSize * 4);

    drawPathFromCorners(corners);
    const dim = dimByTier[37];
    ctx.fillStyle = `rgba(255, 206, 102, ${0.12 * dim})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(255, 213, 122, ${0.98 * dim})`;
    ctx.lineWidth = 4.3 * Math.max(0.72, dim);
    ctx.stroke();
  }

  for (const key61 of run.completedHex61) {
    const center = parseTileKey(key61);
    const world = axialToPixel(center.q, center.r);
    const screen = worldToScreen(world.x, world.y);
    const corners = getHexCorners(screen.x, screen.y, comboHexSize * 5);

    drawPathFromCorners(corners);
    const dim = dimByTier[61];
    ctx.fillStyle = `rgba(255, 92, 226, ${0.14 * dim})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(255, 123, 234, ${0.99 * dim})`;
    ctx.lineWidth = 4.8 * Math.max(0.76, dim);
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

function drawOwnedOuterContour() {
  const run = state.run;
  if (!run) {
    return;
  }

  const margin = BALANCE.HEX_SIZE * 5;
  const segments = [];

  for (const tile of run.tiles.values()) {
    if (!tile.ownedByPlayer) {
      continue;
    }

    const world = axialToPixel(tile.q, tile.r);
    const screen = worldToScreen(world.x, world.y);
    if (screen.x < -margin || screen.y < -margin || screen.x > state.canvas.width + margin || screen.y > state.canvas.height + margin) {
      continue;
    }

      const corners = getHexCorners(screen.x, screen.y, BALANCE.HEX_SIZE + 0.56);
      for (let dirIndex = 0; dirIndex < 6; dirIndex += 1) {
        const dir = HEX_DIRECTIONS[dirIndex];
        if (isOwned(tile.q + dir.q, tile.r + dir.r)) {
          continue;
        }
        const edgeIndex = DIRECTION_TO_EDGE[dirIndex];
        const next = (edgeIndex + 1) % 6;
        segments.push({
          x1: corners[edgeIndex].x,
          y1: corners[edgeIndex].y,
          x2: corners[next].x,
          y2: corners[next].y,
        });
      }
    }

  if (segments.length === 0) {
    return;
  }

  const glowColor = colorWithAlpha(shadeHex(state.selectedColor, 1.24, 22), 0.4);
  const edgeColor = colorWithAlpha(shadeHex(state.selectedColor, 1.28, 28), 0.86);

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  for (const seg of segments) {
    ctx.moveTo(seg.x1, seg.y1);
    ctx.lineTo(seg.x2, seg.y2);
  }
  ctx.strokeStyle = glowColor;
  ctx.lineWidth = 6.6;
  ctx.stroke();

  ctx.beginPath();
  for (const seg of segments) {
    ctx.moveTo(seg.x1, seg.y1);
    ctx.lineTo(seg.x2, seg.y2);
  }
  ctx.strokeStyle = edgeColor;
  ctx.lineWidth = 2.7;
  ctx.stroke();

  ctx.restore();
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
  if (tile.isBoss) {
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

function drawOwnedTerritoryFill() {
  const run = state.run;
  if (!run) {
    return;
  }

  const margin = BALANCE.HEX_SIZE * 3.6;
  const colorPaths = new Map();

  for (const tile of run.tiles.values()) {
    if (!tile.ownedByPlayer) {
      continue;
    }
    const world = axialToPixel(tile.q, tile.r);
    const screen = worldToScreen(world.x, world.y);
    if (screen.x < -margin || screen.y < -margin || screen.x > state.canvas.width + margin || screen.y > state.canvas.height + margin) {
      continue;
    }

    const fillColor = tile.ownedColor || state.selectedColor;
    if (!colorPaths.has(fillColor)) {
      colorPaths.set(fillColor, []);
    }
    colorPaths.get(fillColor).push({ x: screen.x, y: screen.y });
  }

  for (const [fillColor, centers] of colorPaths.entries()) {
    if (centers.length === 0) {
      continue;
    }

    ctx.beginPath();
    for (const center of centers) {
      const corners = getHexCorners(center.x, center.y, BALANCE.HEX_SIZE + 1.15);
      ctx.moveTo(corners[0].x, corners[0].y);
      for (let i = 1; i < corners.length; i += 1) {
        ctx.lineTo(corners[i].x, corners[i].y);
      }
      ctx.closePath();
    }

    ctx.fillStyle = shadeHex(fillColor, 0.98, 2);
    ctx.fill("nonzero");
  }
}

function isZoneUnlocked() {
  return state.meta.zoneUnlocked || state.meta.macroCores >= ZONE_UNLOCK_CORES;
}

function updateZoneEntryButton() {
  if (!dom.enterZoneBtn) {
    return;
  }
  const unlocked = isZoneUnlocked();
  dom.enterZoneBtn.classList.toggle("hidden", !unlocked);
  dom.enterZoneBtn.disabled = !unlocked;
  dom.enterZoneBtn.textContent = unlocked ? "Enter ...The Zone..." : `...The Zone... (${ZONE_UNLOCK_CORES} cores)`;
}

function getZonePlotKey(q, r) {
  return `${q},${r}`;
}

function getZonePlot(q, r) {
  return state.meta.zone.plots[getZonePlotKey(q, r)] || null;
}

function setZonePlot(q, r, plot) {
  const key = getZonePlotKey(q, r);
  if (!plot) {
    delete state.meta.zone.plots[key];
    return;
  }
  state.meta.zone.plots[key] = plot;
}

function getZoneCenterScreen() {
  return {
    x: state.zoneCanvas.width / 2,
    y: state.zoneCanvas.height / 2,
  };
}

function zoneAxialToPixel(q, r) {
  return {
    x: ZONE_HEX_SIZE * SQRT3 * (q + r / 2),
    y: ZONE_HEX_SIZE * 1.5 * r,
  };
}

function zonePixelToAxial(x, y) {
  return {
    q: (SQRT3 / 3 * x - (1 / 3) * y) / ZONE_HEX_SIZE,
    r: ((2 / 3) * y) / ZONE_HEX_SIZE,
  };
}

function zoneWorldToScreen(x, y) {
  const center = getZoneCenterScreen();
  return {
    x: center.x + (x - state.meta.zone.camera.x),
    y: center.y + (y - state.meta.zone.camera.y),
  };
}

function zoneScreenToWorld(x, y) {
  const center = getZoneCenterScreen();
  return {
    x: x + state.meta.zone.camera.x - center.x,
    y: y + state.meta.zone.camera.y - center.y,
  };
}

function resizeZoneCanvas() {
  const rect = dom.zoneCanvasWrap.getBoundingClientRect();
  state.zoneCanvas.dpr = window.devicePixelRatio || 1;
  state.zoneCanvas.width = Math.max(1, Math.floor(rect.width));
  state.zoneCanvas.height = Math.max(1, Math.floor(rect.height));
  dom.zoneCanvas.width = Math.floor(state.zoneCanvas.width * state.zoneCanvas.dpr);
  dom.zoneCanvas.height = Math.floor(state.zoneCanvas.height * state.zoneCanvas.dpr);
  zoneCtx.setTransform(state.zoneCanvas.dpr, 0, 0, state.zoneCanvas.dpr, 0, 0);
}

function clientToZoneCanvas(clientX, clientY) {
  const rect = dom.zoneCanvas.getBoundingClientRect();
  return {
    x: clientX - rect.left,
    y: clientY - rect.top,
  };
}

function getZoneMaterialStyle(plot) {
  const material = ZONE_MATERIALS[plot.material] || ZONE_MATERIALS.basalt;
  return {
    top: shadeHex(plot.color, material.top, 0),
    side: shadeHex(plot.color, material.side, -10),
    edge: shadeHex(plot.color, material.edge, 20),
  };
}

function drawZonePlot(plot) {
  const world = zoneAxialToPixel(plot.q, plot.r);
  const screen = zoneWorldToScreen(world.x, world.y);
  const margin = ZONE_HEX_SIZE * 2.6;
  if (screen.x < -margin || screen.y < -margin || screen.x > state.zoneCanvas.width + margin || screen.y > state.zoneCanvas.height + margin) {
    return;
  }

  const cornersBase = getHexCorners(screen.x, screen.y, ZONE_HEX_SIZE - 2.4);
  const yOffset = -plot.height * ZONE_ELEVATION_STEP;
  const cornersTop = getHexCorners(screen.x, screen.y + yOffset, ZONE_HEX_SIZE - 2.4);
  const style = getZoneMaterialStyle(plot);

  if (plot.height > 0) {
    // Draw lower visible side faces for a simple extruded prism.
    const faceIndices = [2, 3, 4];
    for (const idx of faceIndices) {
      const next = (idx + 1) % 6;
      zoneCtx.beginPath();
      zoneCtx.moveTo(cornersBase[idx].x, cornersBase[idx].y);
      zoneCtx.lineTo(cornersBase[next].x, cornersBase[next].y);
      zoneCtx.lineTo(cornersTop[next].x, cornersTop[next].y);
      zoneCtx.lineTo(cornersTop[idx].x, cornersTop[idx].y);
      zoneCtx.closePath();
      zoneCtx.fillStyle = colorWithAlpha(style.side, 0.95);
      zoneCtx.fill();
    }
  }

  drawPathFromCorners(cornersTop, zoneCtx);
  zoneCtx.fillStyle = colorWithAlpha(style.top, plot.height < 0 ? 0.82 : 0.96);
  zoneCtx.fill();
  zoneCtx.strokeStyle = colorWithAlpha(style.edge, 0.82);
  zoneCtx.lineWidth = 1.4;
  zoneCtx.stroke();

  if (plot.height < 0) {
    // Sunken plots get an inner dark rim.
    const inner = getHexCorners(screen.x, screen.y + yOffset + 2.5, ZONE_HEX_SIZE - 10.5);
    drawPathFromCorners(inner, zoneCtx);
    zoneCtx.fillStyle = "rgba(0,0,0,0.35)";
    zoneCtx.fill();
  }
}

function renderZone() {
  if (state.screen !== "zone") {
    return;
  }

  zoneCtx.clearRect(0, 0, state.zoneCanvas.width, state.zoneCanvas.height);
  zoneCtx.fillStyle = "rgba(0,0,0,0.45)";
  zoneCtx.fillRect(0, 0, state.zoneCanvas.width, state.zoneCanvas.height);

  const centerRaw = zonePixelToAxial(state.meta.zone.camera.x, state.meta.zone.camera.y);
  const center = roundAxial(centerRaw.q, centerRaw.r);
  const radius = ZONE_RENDER_RADIUS;

  for (let dq = -radius; dq <= radius; dq += 1) {
    const minDr = Math.max(-radius, -dq - radius);
    const maxDr = Math.min(radius, -dq + radius);
    for (let dr = minDr; dr <= maxDr; dr += 1) {
      const q = center.q + dq;
      const r = center.r + dr;
      const world = zoneAxialToPixel(q, r);
      const screen = zoneWorldToScreen(world.x, world.y);
      const corners = getHexCorners(screen.x, screen.y, ZONE_HEX_SIZE - 2.8);
      drawPathFromCorners(corners, zoneCtx);
      zoneCtx.strokeStyle = "rgba(255,255,255,0.06)";
      zoneCtx.lineWidth = 1;
      zoneCtx.stroke();
    }
  }

  const plots = Object.values(state.meta.zone.plots);
  plots.sort((a, b) => a.r - b.r || a.q - b.q || a.height - b.height);
  for (const plot of plots) {
    drawZonePlot(plot);
  }
}

function setZoneTool(toolId) {
  if (!["build", "raise", "lower", "paint", "material"].includes(toolId)) {
    return;
  }
  state.meta.zone.selectedTool = toolId;
  const buttons = [
    ["build", dom.zoneToolBuild],
    ["raise", dom.zoneToolRaise],
    ["lower", dom.zoneToolLower],
    ["paint", dom.zoneToolPaint],
    ["material", dom.zoneToolMaterial],
  ];
  for (const [id, el] of buttons) {
    el.classList.toggle("active", id === toolId);
  }
  saveMeta();
}

function refreshZoneUi() {
  dom.zoneMacroCoresLabel.textContent = state.meta.macroCores.toString();
  dom.zoneColorInput.value = state.meta.zone.selectedColor;
  dom.zoneMaterialSelect.value = state.meta.zone.selectedMaterial;
  dom.zoneToolBuild.textContent = `Build (+${getZoneBuildCost()})`;
  setZoneTool(state.meta.zone.selectedTool || "build");
}

function spendMacroCores(cost) {
  if (cost <= 0) {
    return true;
  }
  if (state.meta.macroCores < cost) {
    return false;
  }
  state.meta.macroCores -= cost;
  return true;
}

function canBuildZonePlot(target) {
  if (getZonePlot(target.q, target.r)) {
    return false;
  }
  const plotCount = Object.keys(state.meta.zone.plots).length;
  if (plotCount === 0) {
    return true;
  }
  return getNeighbors(target.q, target.r).some((n) => Boolean(getZonePlot(n.q, n.r)));
}

function getZoneBuildCost() {
  const plotCount = Object.keys(state.meta.zone.plots).length;
  return Math.max(1, Math.round(ZONE_PLOT_BUILD_COST * Math.pow(BALANCE.ZONE_PLOT_COST_GROWTH, plotCount)));
}

function applyZoneTool(target) {
  if (!isZoneUnlocked()) {
    return;
  }

  const tool = state.meta.zone.selectedTool;
  const existing = getZonePlot(target.q, target.r);

  if (tool === "build") {
    const buildCost = getZoneBuildCost();
    if (!canBuildZonePlot(target) || !spendMacroCores(buildCost)) {
      return;
    }
    setZonePlot(target.q, target.r, {
      q: target.q,
      r: target.r,
      height: 0,
      color: state.meta.zone.selectedColor,
      material: state.meta.zone.selectedMaterial,
    });
  } else if (tool === "raise") {
    if (!existing || existing.height >= ZONE_MAX_HEIGHT || !spendMacroCores(ZONE_SHAPE_COST)) {
      return;
    }
    existing.height += 1;
  } else if (tool === "lower") {
    if (!existing || existing.height <= ZONE_MIN_HEIGHT || !spendMacroCores(ZONE_SHAPE_COST)) {
      return;
    }
    existing.height -= 1;
  } else if (tool === "paint") {
    if (!existing) {
      return;
    }
    if (existing.color.toLowerCase() === state.meta.zone.selectedColor.toLowerCase()) {
      return;
    }
    if (!spendMacroCores(ZONE_SHAPE_COST)) {
      return;
    }
    existing.color = state.meta.zone.selectedColor;
  } else if (tool === "material") {
    if (!existing) {
      return;
    }
    if (existing.material === state.meta.zone.selectedMaterial) {
      return;
    }
    if (!spendMacroCores(ZONE_SHAPE_COST)) {
      return;
    }
    existing.material = state.meta.zone.selectedMaterial;
  }

  saveMeta();
  updateHUD();
  refreshZoneUi();
  renderZone();
  updateZoneEntryButton();
}

function handleZoneTap(clientX, clientY) {
  if (state.screen !== "zone") {
    return;
  }
  const local = clientToZoneCanvas(clientX, clientY);
  const world = zoneScreenToWorld(local.x, local.y);
  const raw = zonePixelToAxial(world.x, world.y);
  const tapped = roundAxial(raw.q, raw.r);
  applyZoneTool(tapped);
}

function renderGame() {
  if (!state.run) {
    return;
  }

  ctx.clearRect(0, 0, state.canvas.width, state.canvas.height);
  drawOwnedTerritoryFill();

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

  drawOwnedOuterContour();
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

  const pulse = getPulseSettings();
  if (!pulse.unlocked) {
    dom.hudAbility.textContent = "Locked";
    dom.abilityBtn.textContent = "Arm Pulse";
    dom.abilityBtn.disabled = true;
    return;
  }

  const ability = run.ability || { armed: false, charges: 0, chargeProgress: 0 };
  const chargeProgress = ability.charges >= pulse.maxCharges ? "MAX" : `${ability.chargeProgress}/${pulse.chargeHexes}`;
  dom.hudAbility.textContent = ability.armed
    ? `Armed ${ability.charges}/${pulse.maxCharges}`
    : `Charge ${ability.charges}/${pulse.maxCharges} (${chargeProgress})`;
  dom.abilityBtn.textContent = ability.armed ? "Pulse Armed" : "Arm Pulse";
  dom.abilityBtn.disabled = ability.charges <= 0 || state.paused;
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
  const comboCounts = summary.comboCounts || {
    7: summary.combosCompleted || 0,
    21: summary.megaCompleted || 0,
    37: 0,
    61: 0,
  };
  const comboSizes = [7, 21, 37, 61].filter((size) => size <= 21 || (comboCounts[size] || 0) > 0);
  const comboText = comboSizes.map((size) => `${size}: ${comboCounts[size] || 0}`).join("    ");

  dom.recapStats.innerHTML = `
    <div class="stat-card">Tiles Conquered <span class="value">${summary.tilesConquered}</span></div>
    <div class="stat-card">Credits Gained <span class="value">${summary.pointsGained}</span></div>
    <div class="stat-card">Macro Cores Gained <span class="value">${summary.macroCoresGained}</span></div>
    <div class="stat-card">Bosses Defeated <span class="value">${summary.bossesDefeated}</span></div>
    <div class="stat-card">Farthest Distance <span class="value">${summary.farthestDistance}</span></div>
    <div class="stat-card">Recent Tiles <span class="value">${recent || "None"}</span></div>
  `;
  dom.recapComboLine.textContent = `Combo Hexes | ${comboText}`;
  updateZoneEntryButton();
}

function isSkillPurchased(skillId) {
  return state.meta.skillNodes.includes(skillId);
}

function arePrereqsMet(node) {
  return node.requires.every((id) => isSkillPurchased(id));
}

function getSkillCreditCost(node) {
  return Math.max(1, Math.round(node.costCredits || 1));
}

function getSkillNodePosition(node) {
  return {
    x: Number.isFinite(node.x) ? node.x : 120,
    y: Number.isFinite(node.y) ? node.y : 120,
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
  dom.skillTreeBoard.style.setProperty("--skill-graph-w", `${SKILL_GRAPH_W}px`);
  dom.skillTreeBoard.style.setProperty("--skill-graph-h", `${SKILL_GRAPH_H}px`);
  dom.skillLinks.style.width = `${SKILL_GRAPH_W}px`;
  dom.skillLinks.style.height = `${SKILL_GRAPH_H}px`;
  dom.skillTreeNodes.style.width = `${SKILL_GRAPH_W}px`;
  dom.skillTreeNodes.style.height = `${SKILL_GRAPH_H}px`;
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

function onZonePointerDown(event) {
  if (state.screen !== "zone") {
    return;
  }

  state.zoneInput.pointerDown = true;
  state.zoneInput.pointerId = event.pointerId;
  state.zoneInput.startX = event.clientX;
  state.zoneInput.startY = event.clientY;
  state.zoneInput.lastX = event.clientX;
  state.zoneInput.lastY = event.clientY;
  state.zoneInput.dragging = false;

  dom.zoneCanvas.setPointerCapture(event.pointerId);
  event.preventDefault();
}

function onZonePointerMove(event) {
  if (!state.zoneInput.pointerDown || event.pointerId !== state.zoneInput.pointerId) {
    return;
  }

  const deltaX = event.clientX - state.zoneInput.lastX;
  const deltaY = event.clientY - state.zoneInput.lastY;
  if (!state.zoneInput.dragging) {
    const moved = Math.hypot(event.clientX - state.zoneInput.startX, event.clientY - state.zoneInput.startY);
    if (moved > BALANCE.DRAG_THRESHOLD) {
      state.zoneInput.dragging = true;
    }
  }

  if (state.zoneInput.dragging) {
    state.meta.zone.camera.x -= deltaX;
    state.meta.zone.camera.y -= deltaY;
    renderZone();
  }

  state.zoneInput.lastX = event.clientX;
  state.zoneInput.lastY = event.clientY;
  event.preventDefault();
}

function resetZonePointerState() {
  state.zoneInput.pointerDown = false;
  state.zoneInput.pointerId = null;
  state.zoneInput.dragging = false;
}

function onZonePointerUp(event) {
  if (event.pointerId !== state.zoneInput.pointerId) {
    return;
  }

  const wasDrag = state.zoneInput.dragging;
  const clickX = event.clientX;
  const clickY = event.clientY;
  resetZonePointerState();

  if (!wasDrag) {
    handleZoneTap(clickX, clickY);
  }
  saveMeta();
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

  dom.enterZoneBtn.addEventListener("click", () => {
    if (!isZoneUnlocked()) {
      return;
    }
    refreshZoneUi();
    showScreen("zone");
  });

  dom.zoneBackBtn.addEventListener("click", () => {
    saveMeta();
    showScreen("recap");
    renderRecapSummary();
    renderSkillTree();
  });

  dom.zoneColorInput.addEventListener("input", (event) => {
    state.meta.zone.selectedColor = event.target.value;
    saveMeta();
    refreshZoneUi();
  });

  dom.zoneMaterialSelect.addEventListener("change", (event) => {
    state.meta.zone.selectedMaterial = event.target.value;
    saveMeta();
    refreshZoneUi();
  });

  dom.zoneToolBuild.addEventListener("click", () => setZoneTool("build"));
  dom.zoneToolRaise.addEventListener("click", () => setZoneTool("raise"));
  dom.zoneToolLower.addEventListener("click", () => setZoneTool("lower"));
  dom.zoneToolPaint.addEventListener("click", () => setZoneTool("paint"));
  dom.zoneToolMaterial.addEventListener("click", () => setZoneTool("material"));

  dom.abilityBtn.addEventListener("click", () => {
    armPulseAbility();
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
  dom.zoneCanvas.addEventListener("pointerdown", onZonePointerDown, { passive: false });
  dom.zoneCanvas.addEventListener("pointermove", onZonePointerMove, { passive: false });
  dom.zoneCanvas.addEventListener("pointerup", onZonePointerUp, { passive: false });
  dom.zoneCanvas.addEventListener("pointercancel", resetZonePointerState, { passive: true });

  window.addEventListener("resize", () => {
    if (state.screen === "game") {
      resizeCanvas();
    } else if (state.screen === "zone") {
      resizeZoneCanvas();
      renderZone();
    }
  });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(() => {
      if (state.screen === "game") {
        resizeCanvas();
      }
    });
    observer.observe(dom.canvasWrap);
    observer.observe(dom.zoneCanvasWrap);
  }

  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || state.screen !== "game" || !state.run) {
      return;
    }
    setPaused(!state.paused);
  });
}

function update(deltaSeconds) {
  if (state.screen === "game" && state.run) {
    updateRun(deltaSeconds);
    updateHUD();
  }
  if (state.screen === "zone") {
    dom.zoneMacroCoresLabel.textContent = state.meta.macroCores.toString();
  }
}

function draw() {
  if (state.screen === "game" && state.run) {
    renderGame();
    return;
  }
  if (state.screen === "zone") {
    renderZone();
    return;
  }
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
  refreshZoneUi();
  updateZoneEntryButton();
  setupEvents();
  showScreen("start");

  window.requestAnimationFrame(() => {
    resizeCanvas();
    resizeZoneCanvas();
    window.requestAnimationFrame(gameLoop);
  });
}

init();
