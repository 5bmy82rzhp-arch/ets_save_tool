// =========================================================================
// EVERTECH SANDBOX SAVE EDITOR V6 (FULL PARAMS SCRIPT)
// =========================================================================

const ETS_CATALOG = {
  0:   { name: "Деревянный блок (плавает)", cat: "blocks", color: "#986b1a", floating: true },
  1:   { name: "Каменный блок", cat: "blocks", color: "#7c8591" },
  2:   { name: "Металлический блок", cat: "blocks", color: "#9aa5b4" },
  3:   { name: "Стекло", cat: "blocks", color: "#93c5fd" },
  5:   { name: "Колесо 3*1", cat: "engines", color: "#334155" },
  6:   { name: "Колесо 5*2", cat: "engines", color: "#1e293b" },
  9:   { name: "Двигатель", cat: "engines", color: "#ef4444", hasEngine: true },
  10:  { name: "Трастер", cat: "engines", color: "#f97316", hasThruster: true },
  12:  { name: "Водительское сиденье", cat: "logic", color: "#3b82f6" },
  16:  { name: "Прямая труба", cat: "blocks", color: "#64748b" },
  17:  { name: "Труба под углом", cat: "blocks", color: "#475569" },
  24:  { name: "Переключатель", cat: "logic", color: "#22c55e" },
  25:  { name: "Кнопка", cat: "logic", color: "#eab308" },
  26:  { name: "Сенсор", cat: "logic", color: "#06b6d4" },
  27:  { name: "Утка", cat: "blocks", color: "#facc15" },
  28:  { name: "Крыло для колеса", cat: "blocks", color: "#94a3b8" },
  29:  { name: "Лестница", cat: "blocks", color: "#a16207" },
  40:  { name: "Угол", cat: "blocks", color: "#cbd5e1" },
  43:  { name: "Строительный блок", cat: "blocks", color: "#d4d8df" },
  44:  { name: "Грань", cat: "blocks", color: "#cbd5e1" },
  47:  { name: "Внутренний угол", cat: "blocks", color: "#94a3b8" },
  63:  { name: "Контроллер вращения", cat: "engines", color: "#a855f7", hasController: true },
  66:  { name: "Прудовая утка", cat: "blocks", color: "#fde047" },
  69:  { name: "Подвеска", cat: "engines", color: "#f59e0b", hasSuspension: true },
  70:  { name: "Вторая база подвески", cat: "engines", color: "#d97706" },
  76:  { name: "Пиксель", cat: "logic", color: "#e2e8f0" },
  77:  { name: "Двойной фонарь", cat: "logic", color: "#fef08a" },
  78:  { name: "AND gate", cat: "logic", color: "#10b981" },
  79:  { name: "OR gate", cat: "logic", color: "#14b8a6" },
  80:  { name: "XOR gate", cat: "logic", color: "#0ea5e9" },
  81:  { name: "NAND gate", cat: "logic", color: "#6366f1" },
  82:  { name: "NOR gate", cat: "logic", color: "#8b5cf6" },
  83:  { name: "NXOR gate", cat: "logic", color: "#ec4899" },
  84:  { name: "Таймер", cat: "logic", color: "#f43f5e", hasTimer: true },
  88:  { name: "Стробоскопы", cat: "logic", color: "#f87171" },
  90:  { name: "Телевизор", cat: "logic", color: "#60a5fa" },
  91:  { name: "Камера", cat: "logic", color: "#34d399" },
  92:  { name: "Текстовая табличка", cat: "logic", color: "#fbbf24", hasText: true },
  93:  { name: "Голосовой блок", cat: "logic", color: "#c084fc", hasSpeech: true },
  94:  { name: "Бочка", cat: "blocks", color: "#b45309", floating: true },
  98:  { name: "Ховер-движок", cat: "engines", color: "#2dd4bf" },
  100: { name: "Фонарь", cat: "logic", color: "#fef9c3" },
  101: { name: "Пассажирское сиденье", cat: "logic", color: "#60a5fa" },
  107: { name: "Картофельная пушка", cat: "logic", color: "#ca8a04" },
  114: { name: "Блок без коллизии", cat: "blocks", color: "#94a3b8" },
  116: { name: "Мортира", cat: "logic", color: "#dc2626", hasMortar: true },
  120: { name: "Колесо с подвеской", cat: "engines", color: "#475569" },
  123: { name: "Футбольный мячик", cat: "blocks", color: "#f97316" },
  125: { name: "Поршень", cat: "engines", color: "#9ca3af", hasPiston: true },
  126: { name: "Вторая база поршня", cat: "engines", color: "#6b7280" },
  129: { name: "Туалет", cat: "blocks", color: "#f1f5f9" },
  133: { name: "Полублок", cat: "blocks", color: "#cbd5e1" },
  149: { name: "Шестерёнка", cat: "engines", color: "#fb923c" }
};

const COLOR_PRESETS = [
  { label: "Белый", hex: "#f4f5f7" },
  { label: "Красный", hex: "#ef4444" },
  { label: "Синий", hex: "#3b82f6" },
  { label: "Зелёный", hex: "#22c55e" },
  { label: "Жёлтый", hex: "#eab308" },
  { label: "Чёрный", hex: "#1e293b" }
];

const DEFAULT_COLOR = { r: 0.956862748, g: 0.956862748, b: 0.956862748, a: 1.0 };

function getItemMeta(itemType) {
  const code = Number(itemType);
  if (ETS_CATALOG[code]) {
    return { code, ...ETS_CATALOG[code] };
  }
  return { code, name: `Блок #${code}`, cat: "blocks", color: "#94a3b8" };
}

function generateGUID() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

let toastTimer = null;
function showToast(msg, isError = false) {
  const el = document.getElementById("toast-box");
  if (!el) return;
  el.textContent = msg;
  el.className = `fixed bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold px-4 py-3 rounded-2xl shadow-2xl z-50 backdrop-blur-xl transition-all duration-300 max-w-[90vw] text-center border ${
    isError ? "bg-rose-950/95 border-rose-700 text-rose-100" : "bg-slate-900/95 border-slate-700 text-slate-100"
  }`;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.add("hidden"); }, 3000);
}

function getColorObj(item) {
  if (Array.isArray(item?.Colors) && item.Colors[0]) return item.Colors[0];
  if (item?.color && typeof item.color === "object") return item.color;
  return DEFAULT_COLOR;
}

function rgbaToHex(c) {
  if (!c) return "#d4d8df";
  const toHex = (n) => {
    const clamped = Math.max(0, Math.min(1, Number(n ?? 1)));
    return Math.round(clamped * 255).toString(16).padStart(2, "0");
  };
  return `#${toHex(c.r)}${toHex(c.g)}${toHex(c.b)}`;
}

function hexToRgb(hex) {
  const clean = (hex || "#d4d8df").replace("#", "");
  if (clean.length !== 6) return { r: 0.83, g: 0.85, b: 0.87 };
  return {
    r: parseInt(clean.slice(0, 2), 16) / 255,
    g: parseInt(clean.slice(2, 4), 16) / 255,
    b: parseInt(clean.slice(4, 6), 16) / 255
  };
}

function quatToEulerDeg(q) {
  const x = Number(q?.x ?? 0), y = Number(q?.y ?? 0), z = Number(q?.z ?? 0), w = Number(q?.w ?? 1);
  const sinr_cosp = 2 * (w * x + y * z);
  const cosr_cosp = 1 - 2 * (x * x + y * y);
  const roll = Math.atan2(sinr_cosp, cosr_cosp);

  const sinp = 2 * (w * y - z * x);
  const pitch = Math.abs(sinp) >= 1 ? (Math.PI / 2) * Math.sign(sinp) : Math.asin(sinp);

  const siny_cosp = 2 * (w * z + x * y);
  const cosy_cosp = 1 - 2 * (y * y + z * z);
  const yaw = Math.atan2(siny_cosp, cosy_cosp);

  const rad2deg = 180 / Math.PI;
  return {
    x: +(pitch * rad2deg).toFixed(1),
    y: +(yaw * rad2deg).toFixed(1),
    z: +(roll * rad2deg).toFixed(1)
  };
}

function eulerDegToQuat(deg) {
  const deg2rad = Math.PI / 180;
  const pitch = Number(deg?.x ?? 0) * deg2rad * 0.5;
  const yaw = Number(deg?.y ?? 0) * deg2rad * 0.5;
  const roll = Number(deg?.z ?? 0) * deg2rad * 0.5;

  const sp = Math.sin(pitch), cp = Math.cos(pitch);
  const sy = Math.sin(yaw), cy = Math.cos(yaw);
  const sr = Math.sin(roll), cr = Math.cos(roll);

  return {
    x: +(cy * sp * cr + sy * cp * sr).toFixed(6),
    y: +(sy * cp * cr - cy * sp * sr).toFixed(6),
    z: +(cy * cp * sr - sy * sp * cr).toFixed(6),
    w: +(cy * cp * cr + sy * sp * sr).toFixed(6)
  };
}

function toTxtSaveName(rawName, saveObj) {
  const source = rawName || saveObj?.CustomMapName || saveObj?.MapName || "save";
  const stem = String(source)
    .trim()
    .replace(/\.gz$/i, "")
    .replace(/\.[^.]+$/, "");
  return `${stem || "save"}.txt`;
}

async function decompressGzipBytes(uint8Array) {
  if (uint8Array.length >= 18 && uint8Array[0] === 0x1f && uint8Array[1] === 0x8b) {
    if (typeof DecompressionStream !== "undefined") {
      try {
        const ds = new DecompressionStream("gzip");
        const blob = new Blob([uint8Array]);
        const buffer = await new Response(blob.stream().pipeThrough(ds)).arrayBuffer();
        return new Uint8Array(buffer);
      } catch (err) {
        console.warn("DecompressionStream fallback", err);
      }
    }
  }
  return uint8Array;
}

async function compressGzipBytes(uint8Array) {
  if (typeof CompressionStream !== "undefined") {
    try {
      const cs = new CompressionStream("gzip");
      const blob = new Blob([uint8Array]);
      const buffer = await new Response(blob.stream().pipeThrough(cs)).arrayBuffer();
      return new Uint8Array(buffer);
    } catch (err) {
      console.warn("CompressionStream fallback", err);
    }
  }
  return uint8Array;
}

let currentSaveData = null;
let currentFileName = "save.txt";
let editingItemContext = null;

function initQuickAddSelect() {
  const sel = document.getElementById("quick-add-type");
  if (!sel) return;
  sel.innerHTML = "";
  Object.entries(ETS_CATALOG).forEach(([id, meta]) => {
    const opt = document.createElement("option");
    opt.value = id;
    opt.textContent = `${meta.name} (#${id})`;
    sel.appendChild(opt);
  });
  sel.value = "43";
}

function initColorPresets() {
  const box = document.getElementById("color-presets-box");
  if (!box) return;
  box.innerHTML = COLOR_PRESETS.map((p) =>
    `<button type="button" data-hex="${p.hex}" class="preset-color-btn px-2 py-1 text-[11px] rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 transition">${p.label}</button>`
  ).join("");
  box.querySelectorAll(".preset-color-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const hex = btn.getAttribute("data-hex");
      const picker = document.getElementById("edit-color-picker");
      const input = document.getElementById("edit-color-hex");
      if (picker) picker.value = hex;
      if (input) input.value = hex;
    });
  });
}

function getDynamicRootsList(saveObj) {
  if (!saveObj || typeof saveObj !== "object") return [];
  if (Array.isArray(saveObj.DynamicRoots)) return saveObj.DynamicRoots;
  if (Array.isArray(saveObj.dynamicRoots)) return saveObj.dynamicRoots;
  return [];
}

function getRootItemsList(rootObj) {
  if (!rootObj || typeof rootObj !== "object") return [];
  if (Array.isArray(rootObj.Multiblocks)) return rootObj.Multiblocks;
  if (Array.isArray(rootObj.items)) return rootObj.items;
  return [];
}

function getRootBearingsList(rootObj) {
  if (!rootObj || typeof rootObj !== "object") return [];
  if (Array.isArray(rootObj.Bearings)) return rootObj.Bearings;
  if (Array.isArray(rootObj.bearings)) return rootObj.bearings;
  return [];
}

function getGroundRootObj(saveObj) {
  if (!saveObj || typeof saveObj !== "object") return { Multiblocks: [], Bearings: [] };
  return saveObj.GroundRoot || saveObj.groundRoot || { Multiblocks: [], Bearings: [] };
}

function getPlayerPosObj(saveObj) {
  if (!saveObj || typeof saveObj !== "object") return { x: 0, y: 0.08, z: 0 };
  return saveObj.PlayerPosition || saveObj.player?.position || { x: 0, y: 0.08, z: 0 };
}

function createNewSaveTemplate() {
  return {
    Version: 6,
    MapName: "StudioLight",
    PlayerPosition: { x: 0, y: 0.08, z: 0 },
    PlayerRotation: { x: 0, y: 0, z: 0, w: 1 },
    GroundRoot: {
      Multiblocks: [],
      Bearings: [],
      Position: { x: 0, y: 0, z: 0 },
      Rotation: { x: 0, y: 0, z: 0, w: 1 },
      GUID: generateGUID()
    },
    DynamicRoots: [
      {
        GUID: generateGUID(),
        IsGrounded: false,
        Position: { x: 0, y: 2, z: 0 },
        Rotation: { x: 0, y: 0, z: 0, w: 1 },
        Multiblocks: [
          {
            GUID: generateGUID(),
            ItemType: 43,
            IsGrounded: false,
            Position: { x: 0, y: 0, z: 0 },
            Rotation: { x: 0, y: 0, z: 0, w: 1 },
            Colors: [{ ...DEFAULT_COLOR }]
          }
        ],
        Bearings: []
      }
    ]
  };
}

function loadSaveJson(jsonObj, filename = "save.txt") {
  currentSaveData = jsonObj;
  currentFileName = toTxtSaveName(filename, jsonObj);

  const subtitle = document.getElementById("file-subtitle");
  if (subtitle) subtitle.textContent = `${currentFileName} · Загружено`;

  const p = getPlayerPosObj(currentSaveData);
  if (document.getElementById("player-x")) document.getElementById("player-x").value = p.x ?? 0;
  if (document.getElementById("player-y")) document.getElementById("player-y").value = p.y ?? 0;
  if (document.getElementById("player-z")) document.getElementById("player-z").value = p.z ?? 0;

  const badge = document.getElementById("player-coords-badge");
  if (badge) badge.textContent = `(${Number(p.x ?? 0).toFixed(2)}, ${Number(p.y ?? 0).toFixed(2)}, ${Number(p.z ?? 0).toFixed(2)})`;

  refreshRawJsonText();
  renderObjectList();
  showToast(`Файл "${currentFileName}" успешно загружен`);
}

function refreshRawJsonText() {
  const ta = document.getElementById("full-save-json");
  if (ta && currentSaveData) {
    ta.value = JSON.stringify(currentSaveData, null, 2);
  }
}

function renderObjectList() {
  const container = document.getElementById("object-list");
  if (!container) return;

  if (!currentSaveData) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500 space-y-3">
        <div class="w-16 h-16 rounded-3xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-slate-400">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
        </div>
        <div>
          <p class="text-sm font-semibold text-slate-300">Файл сохранения не открыт</p>
          <p class="text-xs text-slate-500 mt-1">Нажмите «Открыть файл» в верхнем меню или создайте новый мир</p>
        </div>
      </div>
    `;
    return;
  }

  const searchQuery = (document.getElementById("search-input")?.value || "").toLowerCase().trim();
  const filterScope = document.getElementById("filter-scope")?.value || "all";

  let totalCount = 0;
  let htmlCards = "";

  const dynRoots = getDynamicRootsList(currentSaveData);
  dynRoots.forEach((root, rootIdx) => {
    const items = getRootItemsList(root);
    const bearings = getRootBearingsList(root);
    const rootGuid = String(root?.GUID || root?.guid || "").toLowerCase();

    items.forEach((item, itemIdx) => {
      totalCount++;
      const itemType = Number(item?.ItemType ?? item?.itemType ?? 43);
      const meta = getItemMeta(itemType);
      const itemName = meta.name.toLowerCase();
      const itemTypeStr = String(itemType);
      const itemGuid = String(item?.GUID || "").toLowerCase();
      const pos = item?.Position || item?.position || { x: 0, y: 0, z: 0 };
      const isPhysics = !Boolean(item?.IsGrounded);

      if (filterScope === "ground" || filterScope === "bearings") return;
      if (searchQuery && !itemName.includes(searchQuery) && !itemTypeStr.includes(searchQuery) && !rootGuid.includes(searchQuery) && !itemGuid.includes(searchQuery)) return;

      const hexColor = rgbaToHex(getColorObj(item));
      const physBadge = isPhysics
        ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Физика</span>`
        : `<span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-400 border border-slate-700">На земле</span>`;

      htmlCards += `
        <div class="bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-3 flex items-center justify-between gap-3 transition">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-bold text-xs" style="background-color: ${meta.color}; color: #000;">
              ${itemType}
            </div>
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-semibold text-xs text-slate-200 truncate">${meta.name}</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">DynamicRoot #${rootIdx}</span>
                ${physBadge}
              </div>
              <div class="text-[11px] text-slate-400 font-mono mt-0.5 flex items-center gap-2">
                <span>X:${Number(pos.x ?? 0).toFixed(1)} Y:${Number(pos.y ?? 0).toFixed(1)} Z:${Number(pos.z ?? 0).toFixed(1)}</span>
                <span class="w-2 h-2 rounded-full inline-block" style="background-color: ${hexColor}"></span>
              </div>
            </div>
          </div>
          <button type="button" onclick="openObjectEditor('dynamic_item', ${rootIdx}, ${itemIdx})" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-semibold transition shrink-0">
            Правка
          </button>
        </div>
      `;
    });

    bearings.forEach((bearing, bearingIdx) => {
      totalCount++;
      if (filterScope === "ground" || filterScope === "physics") return;
      const bName = `Подшипник #${bearingIdx}`;
      if (searchQuery && !bName.toLowerCase().includes(searchQuery) && !rootGuid.includes(searchQuery)) return;

      const bSpeed = bearing?.Multiplier ?? bearing?.speed ?? 0;
      const bAngle = bearing?.angle ?? 0;

      htmlCards += `
        <div class="bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-xl p-3 flex items-center justify-between gap-3 transition">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-bold text-xs bg-amber-500 text-slate-950">
              ⚙
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-semibold text-xs text-slate-200 truncate">Подшипник (bearing)</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">Root #${rootIdx}</span>
              </div>
              <div class="text-[11px] text-slate-400 font-mono mt-0.5">
                Speed/Mult: ${bSpeed}, Angle: ${bAngle}
              </div>
            </div>
          </div>
          <button type="button" onclick="openObjectEditor('dynamic_bearing', ${rootIdx}, null, ${bearingIdx})" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-600 text-slate-200 hover:text-white text-xs font-semibold transition shrink-0">
            Правка
          </button>
        </div>
      `;
    });
  });

  const groundRoot = getGroundRootObj(currentSaveData);
  getRootItemsList(groundRoot).forEach((item, itemIdx) => {
    totalCount++;
    const itemType = Number(item?.ItemType ?? item?.itemType ?? 43);
    const meta = getItemMeta(itemType);
    const itemName = meta.name.toLowerCase();
    const itemTypeStr = String(itemType);
    const itemGuid = String(item?.GUID || "").toLowerCase();
    const pos = item?.Position || item?.position || { x: 0, y: 0, z: 0 };
    const isPhysics = !Boolean(item?.IsGrounded);

    if (filterScope === "physics" || filterScope === "bearings") return;
    if (searchQuery && !itemName.includes(searchQuery) && !itemTypeStr.includes(searchQuery) && !itemGuid.includes(searchQuery)) return;

    const hexColor = rgbaToHex(getColorObj(item));
    const physBadge = isPhysics
      ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Физика</span>`
      : `<span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-400 border border-slate-700">На земле</span>`;

    htmlCards += `
      <div class="bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-3 flex items-center justify-between gap-3 transition">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-bold text-xs" style="background-color: ${meta.color}; color: #000;">
            ${itemType}
          </div>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="font-semibold text-xs text-slate-200 truncate">${meta.name}</span>
              <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">GroundRoot</span>
              ${physBadge}
            </div>
            <div class="text-[11px] text-slate-400 font-mono mt-0.5 flex items-center gap-2">
              <span>X:${Number(pos.x ?? 0).toFixed(1)} Y:${Number(pos.y ?? 0).toFixed(1)} Z:${Number(pos.z ?? 0).toFixed(1)}</span>
              <span class="w-2 h-2 rounded-full inline-block" style="background-color: ${hexColor}"></span>
            </div>
          </div>
        </div>
        <button type="button" onclick="openObjectEditor('ground_item', 0, ${itemIdx})" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-semibold transition shrink-0">
          Правка
        </button>
      </div>
    `;
  });

  container.innerHTML = htmlCards || `
    <div class="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500 space-y-2">
      <p class="text-sm font-semibold text-slate-400">Ничего не найдено</p>
      <p class="text-xs text-slate-500">Попробуйте изменить поисковый запрос или фильтр</p>
    </div>
  `;

  const counter = document.getElementById("items-counter");
  if (counter) counter.textContent = `${totalCount} общ.`;
}

function openObjectEditor(type, rootIdx, itemIdx, bearingIdx) {
  editingItemContext = { type, rootIdx, itemIdx, bearingIdx };
  const modal = document.getElementById("editor-modal");
  const titleEl = document.getElementById("modal-title");
  const subtitleEl = document.getElementById("modal-subtitle");
  const extraContainer = document.getElementById("dynamic-extra-params");
  const commonBlockBox = document.getElementById("block-common-params");

  extraContainer.innerHTML = "";
  let currentMeta = null;

  if (type === "dynamic_item" || type === "ground_item") {
    if (commonBlockBox) commonBlockBox.classList.remove("hidden");

    const rootObj = type === "dynamic_item"
      ? getDynamicRootsList(currentSaveData)[rootIdx]
      : getGroundRootObj(currentSaveData);
    const itemsList = getRootItemsList(rootObj);
    const item = itemsList[itemIdx];
    if (!item) return;

    const itemType = Number(item.ItemType ?? item.itemType ?? 43);
    const meta = getItemMeta(itemType);
    currentMeta = meta;
    titleEl.textContent = meta.name;
    subtitleEl.textContent = `Тип #${itemType} · ${type === "dynamic_item" ? `DynamicRoot #${rootIdx}` : "GroundRoot"}`;

    const pos = item.Position || item.position || { x: 0, y: 0, z: 0 };
    document.getElementById("edit-pos-x").value = pos.x ?? 0;
    document.getElementById("edit-pos-y").value = pos.y ?? 0;
    document.getElementById("edit-pos-z").value = pos.z ?? 0;

    const rot = quatToEulerDeg(item.Rotation || item.rotation);
    document.getElementById("edit-rot-pitch").value = rot.x;
    document.getElementById("edit-rot-yaw").value = rot.y;
    document.getElementById("edit-rot-roll").value = rot.z;

    const col = getColorObj(item);
    const hex = rgbaToHex(col);
    const alpha = Number(col.a ?? 1);
    document.getElementById("edit-color-picker").value = hex;
    document.getElementById("edit-color-hex").value = hex;
    document.getElementById("edit-color-alpha").value = alpha;
    document.getElementById("edit-alpha-val").textContent = alpha.toFixed(2);
    document.getElementById("edit-physics-active").checked = !Boolean(item.IsGrounded);

    let extraHtml = "";

    if (meta.hasEngine || item.Engine || item.maxspeed !== undefined || item.currentspeed !== undefined || item.speed !== undefined) {
      const maxVal = item.Engine?.MaxSpeed ?? item.maxspeed ?? item.speed ?? 16.0;
      const curVal = item.Engine?.CurrentSpeed ?? item.currentspeed ?? maxVal;
      extraHtml += `
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-semibold text-slate-400 mb-1">Max Speed</label>
            <input id="extra-engine-maxspeed" type="number" step="0.5" value="${maxVal}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-400 mb-1">Current Speed</label>
            <input id="extra-engine-currentspeed" type="number" step="0.5" value="${curVal}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
          </div>
        </div>
      `;
    }

    window.__engineSpeedSync = function () {
      const maxEl = document.getElementById("extra-engine-maxspeed");
      const curEl = document.getElementById("extra-engine-currentspeed");
      if (!maxEl || !curEl) return;
      maxEl.oninput = () => { curEl.value = maxEl.value; };
      curEl.oninput = () => { maxEl.value = curEl.value; };
    };

    if (meta.hasThruster || item.Thruster || item.force !== undefined) {
      const forceVal = item.Thruster?.MaxForce ?? item.force ?? 100.0;
      extraHtml += `
        <div>
          <label class="block text-[11px] font-semibold text-slate-400 mb-1">Тяга трастера (MaxForce / force)</label>
          <input id="extra-thruster-force" type="number" step="1.0" value="${forceVal}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
        </div>
      `;
    }

    if (meta.hasController || item.Controller) {
      const angleVal = item.Controller?.CurrentPosition ?? item.targetAngle ?? 1.0;
      const speedVal = item.Controller?.Speed ?? item.speed ?? 1.0;
      extraHtml += `
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-semibold text-slate-400 mb-1">Target Angle / Position</label>
            <input id="extra-ctrl-angle" type="number" step="0.5" value="${angleVal}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-400 mb-1">Speed</label>
            <input id="extra-ctrl-speed" type="number" step="0.5" value="${speedVal}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
          </div>
        </div>
      `;
    }

    if (meta.hasSuspension || item.Suspension) {
      const stiffVal = item.Suspension?.Spring ?? item.stiffness ?? 2000;
      const dampVal = item.Suspension?.Damper ?? item.damping ?? 0.9;
      extraHtml += `
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-semibold text-slate-400 mb-1">Spring / Stiffness</label>
            <input id="extra-susp-stiff" type="number" step="10" value="${stiffVal}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-400 mb-1">Damper / Damping</label>
            <input id="extra-susp-damp" type="number" step="0.1" value="${dampVal}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
          </div>
        </div>
      `;
    }

    if (meta.hasPiston || item.Piston) {
      const lenVal = item.Piston?.ExtendedDisplacementMagnitude ?? item.length ?? 0.25;
      extraHtml += `
        <div>
          <label class="block text-[11px] font-semibold text-slate-400 mb-1">Ход / длина поршня</label>
          <input id="extra-piston-length" type="number" step="0.05" value="${lenVal}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
        </div>
      `;
    }

    if (meta.hasTimer || item.Timer || item.delay !== undefined) {
      const delayVal = item.Timer?.Delay ?? item.delay ?? 1.0;
      extraHtml += `
        <div>
          <label class="block text-[11px] font-semibold text-slate-400 mb-1">Задержка таймера (delay)</label>
          <input id="extra-timer-delay" type="number" step="0.1" value="${delayVal}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
        </div>
      `;
    }

    if (meta.hasText || item.Sign || item.text !== undefined) {
      const signText = item.Sign?.Text ?? item.text ?? "ETS";
      extraHtml += `
        <div>
          <label class="block text-[11px] font-semibold text-slate-400 mb-1">Текст на табличке (text)</label>
          <input id="extra-text-val" type="text" value="${escapeAttr(signText)}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
        </div>
      `;
    }

    if (meta.hasSpeech || item.SpeechBlock) {
      const sbText = item.SpeechBlock?.Text ?? "Привет";
      const sbFreq = item.SpeechBlock?.BaseFrequency ?? 220;
      const sbVoice = item.SpeechBlock?.Voice ?? 0;
      extraHtml += `
        <div class="space-y-2">
          <div>
            <label class="block text-[11px] font-semibold text-slate-400 mb-1">Фраза голосового блока</label>
            <input id="extra-speech-text" type="text" value="${escapeAttr(sbText)}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block text-[11px] font-semibold text-slate-400 mb-1">BaseFrequency</label>
              <input id="extra-speech-freq" type="number" step="10" value="${sbFreq}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-slate-400 mb-1">Voice</label>
              <input id="extra-speech-voice" type="number" step="1" value="${sbVoice}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
            </div>
          </div>
        </div>
      `;
    }

    if (meta.hasMortar || item.Mortar) {
      const mForce = item.Mortar?.Force ?? 20;
      const mDelay = item.Mortar?.Delay ?? 3;
      extraHtml += `
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-semibold text-slate-400 mb-1">Force</label>
            <input id="extra-mortar-force" type="number" step="1" value="${mForce}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-400 mb-1">Delay</label>
            <input id="extra-mortar-delay" type="number" step="0.5" value="${mDelay}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
          </div>
        </div>
      `;
    }

    extraContainer.innerHTML = extraHtml;
  } else if (type === "dynamic_bearing") {
    if (commonBlockBox) commonBlockBox.classList.add("hidden");

    const bearing = getRootBearingsList(getDynamicRootsList(currentSaveData)[rootIdx])[bearingIdx];
    if (!bearing) return;

    titleEl.textContent = "Подшипник (Bearing)";
    subtitleEl.textContent = `DynamicRoot #${rootIdx}`;

    const bPos = bearing.Position || bearing.position || { x: 0, y: 0, z: 0 };
    document.getElementById("edit-pos-x").value = bPos.x ?? 0;
    document.getElementById("edit-pos-y").value = bPos.y ?? 0;
    document.getElementById("edit-pos-z").value = bPos.z ?? 0;

    const rot = quatToEulerDeg(bearing.Rotation || bearing.rotation);
    document.getElementById("edit-rot-pitch").value = rot.x;
    document.getElementById("edit-rot-yaw").value = rot.y;
    document.getElementById("edit-rot-roll").value = rot.z;

    const bSpeed = bearing.Multiplier ?? bearing.speed ?? 0;
    const bAngle = bearing.angle ?? 0;

    extraContainer.innerHTML = `
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-[11px] font-semibold text-slate-400 mb-1">Speed / Multiplier</label>
          <input id="bearing-speed" type="number" step="0.5" value="${bSpeed}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-400 mb-1">Angle</label>
          <input id="bearing-angle" type="number" step="1" value="${bAngle}" class="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono input-glow">
        </div>
      </div>
    `;
  }

  modal.classList.remove("hidden");

  if (currentMeta?.hasEngine || document.getElementById("extra-engine-maxspeed")) {
    window.__engineSpeedSync?.();
  }
}

function escapeAttr(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function closeObjectEditor() {
  document.getElementById("editor-modal").classList.add("hidden");
  editingItemContext = null;
}

function saveObjectFromModal() {
  if (!editingItemContext || !currentSaveData) return;
  const { type, rootIdx, itemIdx, bearingIdx } = editingItemContext;

  const posX = parseFloat(document.getElementById("edit-pos-x").value) || 0;
  const posY = parseFloat(document.getElementById("edit-pos-y").value) || 0;
  const posZ = parseFloat(document.getElementById("edit-pos-z").value) || 0;

  const pitch = parseFloat(document.getElementById("edit-rot-pitch").value) || 0;
  const yaw = parseFloat(document.getElementById("edit-rot-yaw").value) || 0;
  const roll = parseFloat(document.getElementById("edit-rot-roll").value) || 0;
  const quat = eulerDegToQuat({ x: pitch, y: yaw, z: roll });

  if (type === "dynamic_item" || type === "ground_item") {
    const rootObj = type === "dynamic_item"
      ? getDynamicRootsList(currentSaveData)[rootIdx]
      : getGroundRootObj(currentSaveData);
    const itemsList = getRootItemsList(rootObj);
    const item = itemsList[itemIdx];
    if (!item) return;

    const newPos = { x: posX, y: posY, z: posZ };
    if (item.Position || !item.position) item.Position = newPos;
    if (item.position) item.position = { ...newPos };

    if (item.Rotation || !item.rotation) item.Rotation = quat;
    if (item.rotation) item.rotation = { ...quat };

    const hex = document.getElementById("edit-color-hex").value || "#d4d8df";
    const alpha = parseFloat(document.getElementById("edit-color-alpha")?.value ?? 1);
    const rgb = hexToRgb(hex);
    const rgba = { r: +rgb.r.toFixed(6), g: +rgb.g.toFixed(6), b: +rgb.b.toFixed(6), a: +alpha.toFixed(3) };

    if (Array.isArray(item.Colors)) {
      item.Colors[0] = rgba;
    } else if (item.color) {
      item.color = rgba;
    } else {
      item.Colors = [rgba];
    }

    const physActive = Boolean(document.getElementById("edit-physics-active")?.checked ?? !item.IsGrounded);
    item.IsGrounded = !physActive;

    const maxSpdEl = document.getElementById("extra-engine-maxspeed");
    if (maxSpdEl) {
      const val = parseFloat(maxSpdEl.value) || 0;
      if (item.Engine) {
        item.Engine.MaxSpeed = val;
        item.Engine.CurrentSpeed = val;
      }
      if (item.maxspeed !== undefined || !item.Engine) item.maxspeed = val;
      if (item.currentspeed !== undefined || !item.Engine) item.currentspeed = val;
    }

    const thrEl = document.getElementById("extra-thruster-force");
    if (thrEl) {
      const forceVal = parseFloat(thrEl.value) || 0;
      if (item.Thruster) item.Thruster.MaxForce = forceVal;
      if (item.force !== undefined || !item.Thruster) item.force = forceVal;
    }

    const ctrlAngle = document.getElementById("extra-ctrl-angle");
    const ctrlSpeed = document.getElementById("extra-ctrl-speed");
    if (ctrlAngle || ctrlSpeed) {
      const aVal = ctrlAngle ? (parseFloat(ctrlAngle.value) || 0) : (item.Controller?.CurrentPosition ?? 0);
      const sVal = ctrlSpeed ? (parseFloat(ctrlSpeed.value) || 0) : (item.Controller?.Speed ?? 0);
      if (item.Controller) {
        item.Controller.CurrentPosition = aVal;
        item.Controller.Speed = sVal;
      }
      if (item.targetAngle !== undefined || !item.Controller) item.targetAngle = aVal;
      if (item.speed !== undefined || !item.Controller) item.speed = sVal;
    }

    const suspStiff = document.getElementById("extra-susp-stiff");
    const suspDamp = document.getElementById("extra-susp-damp");
    if (suspStiff || suspDamp) {
      const stVal = suspStiff ? (parseFloat(suspStiff.value) || 0) : (item.Suspension?.Spring ?? 2000);
      const daVal = suspDamp ? (parseFloat(suspDamp.value) || 0) : (item.Suspension?.Damper ?? 0.9);
      if (item.Suspension) {
        item.Suspension.Spring = stVal;
        item.Suspension.Damper = daVal;
      }
      if (item.stiffness !== undefined || !item.Suspension) item.stiffness = stVal;
      if (item.damping !== undefined || !item.Suspension) item.damping = daVal;
    }

    const pistonLen = document.getElementById("extra-piston-length");
    if (pistonLen) {
      const pVal = parseFloat(pistonLen.value) || 0;
      if (item.Piston) item.Piston.ExtendedDisplacementMagnitude = pVal;
      if (item.length !== undefined || !item.Piston) item.length = pVal;
    }

    const timerDel = document.getElementById("extra-timer-delay");
    if (timerDel) {
      const dVal = parseFloat(timerDel.value) || 0;
      if (item.Timer) item.Timer.Delay = dVal;
      if (item.delay !== undefined || !item.Timer) item.delay = dVal;
    }

    const textVal = document.getElementById("extra-text-val");
    if (textVal) {
      if (item.Sign) item.Sign.Text = textVal.value || "";
      if (item.text !== undefined || !item.Sign) item.text = textVal.value || "";
    }

    const speechText = document.getElementById("extra-speech-text");
    const speechFreq = document.getElementById("extra-speech-freq");
    const speechVoice = document.getElementById("extra-speech-voice");
    if (speechText || speechFreq || speechVoice) {
      item.SpeechBlock = {
        ...(item.SpeechBlock || {}),
        Text: speechText ? speechText.value : (item.SpeechBlock?.Text ?? ""),
        BaseFrequency: speechFreq ? (parseFloat(speechFreq.value) || 220) : (item.SpeechBlock?.BaseFrequency ?? 220),
        Voice: speechVoice ? (parseInt(speechVoice.value, 10) || 0) : (item.SpeechBlock?.Voice ?? 0)
      };
    }

    const mortarForce = document.getElementById("extra-mortar-force");
    const mortarDelay = document.getElementById("extra-mortar-delay");
    if (mortarForce || mortarDelay) {
      item.Mortar = {
        ...(item.Mortar || {}),
        Force: mortarForce ? (parseFloat(mortarForce.value) || 20) : (item.Mortar?.Force ?? 20),
        Delay: mortarDelay ? (parseFloat(mortarDelay.value) || 3) : (item.Mortar?.Delay ?? 3)
      };
    }
  } else if (type === "dynamic_bearing") {
    const bearingsList = getRootBearingsList(getDynamicRootsList(currentSaveData)[rootIdx]);
    const bearing = bearingsList[bearingIdx];
    if (!bearing) return;

    const newPos = { x: posX, y: posY, z: posZ };
    if (bearing.Position || !bearing.position) bearing.Position = newPos;
    if (bearing.position) bearing.position = { ...newPos };

    if (bearing.Rotation || !bearing.rotation) bearing.Rotation = quat;
    if (bearing.rotation) bearing.rotation = { ...quat };

    const bSpeed = document.getElementById("bearing-speed");
    const bAngle = document.getElementById("bearing-angle");
    if (bSpeed) {
      const sVal = parseFloat(bSpeed.value) || 0;
      if (bearing.Multiplier !== undefined || bearing.Position) bearing.Multiplier = sVal;
      if (bearing.speed !== undefined || bearing.position) bearing.speed = sVal;
    }
    if (bAngle) {
      bearing.angle = parseFloat(bAngle.value) || 0;
    }
  }

  refreshRawJsonText();
  renderObjectList();
  closeObjectEditor();
  showToast("Объект успешно обновлен");
}

function deleteObjectFromModal() {
  if (!editingItemContext || !currentSaveData) return;
  const { type, rootIdx, itemIdx, bearingIdx } = editingItemContext;

  if (type === "dynamic_item") {
    const rootObj = getDynamicRootsList(currentSaveData)[rootIdx];
    getRootItemsList(rootObj).splice(itemIdx, 1);
  } else if (type === "ground_item") {
    getRootItemsList(getGroundRootObj(currentSaveData)).splice(itemIdx, 1);
  } else if (type === "dynamic_bearing") {
    const rootObj = getDynamicRootsList(currentSaveData)[rootIdx];
    getRootBearingsList(rootObj).splice(bearingIdx, 1);
  }

  refreshRawJsonText();
  renderObjectList();
  closeObjectEditor();
  showToast("Объект удален из мира");
}

async function handleFileOpen(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    let uint8 = new Uint8Array(arrayBuffer);
    uint8 = await decompressGzipBytes(uint8);

    const decoder = new TextDecoder("utf-8");
    const text = decoder.decode(uint8);
    const json = JSON.parse(text);

    loadSaveJson(json, file.name);
  } catch (err) {
    console.error(err);
    showToast("Ошибка при чтении или разборе файла сохранения", true);
  }
}

async function downloadSaveFile() {
  if (!currentSaveData) {
    showToast("Нет открытого сейва для скачивания", true);
    return;
  }
  try {
    const text = JSON.stringify(currentSaveData, null, 2);
    const encoder = new TextEncoder();
    const uint8 = encoder.encode(text);
    const compressed = await compressGzipBytes(uint8);

    const blob = new Blob([compressed], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const outName = toTxtSaveName(currentFileName, currentSaveData);

    const a = document.createElement("a");
    a.href = url;
    a.download = outName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Файл "${outName}" успешно скачан`);
  } catch (err) {
    console.error(err);
    showToast("Ошибка при упаковке файла", true);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initQuickAddSelect();
  initColorPresets();

  document.getElementById("btn-open-file")?.addEventListener("click", () => document.getElementById("file-input")?.click());
  document.getElementById("btn-open-file-empty")?.addEventListener("click", () => document.getElementById("file-input")?.click());

  document.getElementById("file-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) handleFileOpen(file);
    e.target.value = "";
  });

  document.getElementById("btn-new-save")?.addEventListener("click", () => {
    const fresh = createNewSaveTemplate();
    loadSaveJson(fresh, "save.txt");
    showToast("Создан новый мир сохранения");
  });

  document.getElementById("btn-download-gz")?.addEventListener("click", downloadSaveFile);

  document.getElementById("search-input")?.addEventListener("input", renderObjectList);
  document.getElementById("filter-scope")?.addEventListener("change", renderObjectList);

  document.getElementById("btn-update-player")?.addEventListener("click", () => {
    if (!currentSaveData) {
      showToast("Сначала откройте файл", true);
      return;
    }
    const x = parseFloat(document.getElementById("player-x").value) || 0;
    const y = parseFloat(document.getElementById("player-y").value) || 0;
    const z = parseFloat(document.getElementById("player-z").value) || 0;

    if (currentSaveData.PlayerPosition || !currentSaveData.player) {
      currentSaveData.PlayerPosition = { x, y, z };
    }
    if (currentSaveData.player) {
      currentSaveData.player.position = { x, y, z };
    }

    const badge = document.getElementById("player-coords-badge");
    if (badge) badge.textContent = `(${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)})`;

    refreshRawJsonText();
    showToast("Координаты игрока обновлены");
  });

  document.getElementById("btn-add-near-player")?.addEventListener("click", () => {
    if (!currentSaveData) {
      showToast("Сначала откройте файл", true);
      return;
    }
    const itemType = parseInt(document.getElementById("quick-add-type").value, 10) || 43;
    const targetMode = document.getElementById("quick-add-target").value;
    const p = getPlayerPosObj(currentSaveData);
    const px = Number(p.x ?? 0);
    const py = Number(p.y ?? 0);
    const pz = Number(p.z ?? 0);

    const useEtsFormat = Array.isArray(currentSaveData.DynamicRoots) || Boolean(currentSaveData.GroundRoot);

    if (useEtsFormat) {
      if (!Array.isArray(currentSaveData.DynamicRoots)) currentSaveData.DynamicRoots = [];
      if (!currentSaveData.GroundRoot) {
        currentSaveData.GroundRoot = { Multiblocks: [], Bearings: [], Position: { x: 0, y: 0, z: 0 }, Rotation: { x: 0, y: 0, z: 0, w: 1 }, GUID: generateGUID() };
      }

      const worldX = +(px + 1.5).toFixed(2);
      const worldY = +Math.max(0.5, py + 0.75).toFixed(2);
      const worldZ = +pz.toFixed(2);

      if (targetMode === "ground_ungrounded") {
        currentSaveData.GroundRoot.Multiblocks.push({
          GUID: generateGUID(),
          ItemType: itemType,
          IsGrounded: false,
          Position: { x: worldX, y: worldY, z: worldZ },
          Rotation: { x: 0, y: 0, z: 0, w: 1 },
          Colors: [{ ...DEFAULT_COLOR }]
        });
      } else if (targetMode === "dynamic_last" && currentSaveData.DynamicRoots.length > 0) {
        const lastRoot = currentSaveData.DynamicRoots[currentSaveData.DynamicRoots.length - 1];
        if (!Array.isArray(lastRoot.Multiblocks)) lastRoot.Multiblocks = [];
        const rp = lastRoot.Position || { x: 0, y: 0, z: 0 };
        lastRoot.Multiblocks.push({
          GUID: generateGUID(),
          ItemType: itemType,
          IsGrounded: false,
          Position: {
            x: +(worldX - Number(rp.x ?? 0)).toFixed(2),
            y: +(worldY - Number(rp.y ?? 0)).toFixed(2),
            z: +(worldZ - Number(rp.z ?? 0)).toFixed(2)
          },
          Rotation: { x: 0, y: 0, z: 0, w: 1 },
          Colors: [{ ...DEFAULT_COLOR }]
        });
      } else {
        currentSaveData.DynamicRoots.push({
          GUID: generateGUID(),
          IsGrounded: false,
          Position: { x: worldX, y: worldY, z: worldZ },
          Rotation: { x: 0, y: 0, z: 0, w: 1 },
          Multiblocks: [
            {
              GUID: generateGUID(),
              ItemType: itemType,
              IsGrounded: false,
              Position: { x: 0, y: 0, z: 0 },
              Rotation: { x: 0, y: 0, z: 0, w: 1 },
              Colors: [{ ...DEFAULT_COLOR }]
            }
          ],
          Bearings: []
        });
      }
    } else {
      const newItem = {
        itemType,
        IsGrounded: false,
        position: { x: px, y: py + 0.5, z: pz },
        rotation: { x: 0, y: 0, z: 0, w: 1 },
        color: { ...DEFAULT_COLOR }
      };

      if (targetMode === "dynamic_new") {
        if (!currentSaveData.dynamicRoots) currentSaveData.dynamicRoots = [];
        currentSaveData.dynamicRoots.push({
          guid: generateGUID(),
          isGrounded: false,
          position: { x: px, y: py, z: pz },
          rotation: { x: 0, y: 0, z: 0, w: 1 },
          items: [newItem],
          bearings: []
        });
      } else if (targetMode === "dynamic_last") {
        if (!currentSaveData.dynamicRoots || currentSaveData.dynamicRoots.length === 0) {
          currentSaveData.dynamicRoots = [{
            guid: generateGUID(),
            isGrounded: false,
            position: { x: px, y: py, z: pz },
            rotation: { x: 0, y: 0, z: 0, w: 1 },
            items: [],
            bearings: []
          }];
        }
        currentSaveData.dynamicRoots[currentSaveData.dynamicRoots.length - 1].items.push(newItem);
      } else if (targetMode === "ground_ungrounded") {
        if (!currentSaveData.groundRoot) currentSaveData.groundRoot = { items: [], bearings: [] };
        currentSaveData.groundRoot.items.push(newItem);
      }
    }

    refreshRawJsonText();
    renderObjectList();
    showToast("Объект успешно добавлен рядом с игроком");
  });

  document.getElementById("btn-apply-full-json")?.addEventListener("click", () => {
    try {
      const ta = document.getElementById("full-save-json");
      const parsed = JSON.parse(ta.value);
      currentSaveData = parsed;
      currentFileName = toTxtSaveName(currentFileName, parsed);
      renderObjectList();
      showToast("JSON успешно применен к сейву");
    } catch (err) {
      showToast("Некорректный JSON синтаксис", true);
    }
  });

  document.getElementById("btn-refresh-full-json")?.addEventListener("click", () => {
    refreshRawJsonText();
    showToast("JSON сброшен до текущего состояния");
  });

  document.getElementById("btn-close-modal")?.addEventListener("click", closeObjectEditor);
  document.getElementById("btn-cancel-modal")?.addEventListener("click", closeObjectEditor);
  document.getElementById("btn-save-modal")?.addEventListener("click", saveObjectFromModal);
  document.getElementById("btn-delete-object")?.addEventListener("click", deleteObjectFromModal);

  document.getElementById("edit-color-picker")?.addEventListener("input", (e) => {
    document.getElementById("edit-color-hex").value = e.target.value;
  });
  document.getElementById("edit-color-hex")?.addEventListener("input", (e) => {
    const val = e.target.value;
    if (/^#[0-9A-F]{6}$/i.test(val)) {
      document.getElementById("edit-color-picker").value = val;
    }
  });
  document.getElementById("edit-color-alpha")?.addEventListener("input", (e) => {
    const lbl = document.getElementById("edit-alpha-val");
    if (lbl) lbl.textContent = Number(e.target.value).toFixed(2);
  });
});
