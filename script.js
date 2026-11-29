// =========================================================================
// EVERTECH SANDBOX SAVE EDITOR V6 (PRO SCRIPT)
// =========================================================================

const ETS_CATALOG = {
  0:   { name: "Деревянный блок (плавает)", cat: "blocks", color: "#986b1a" },
  1:   { name: "Каменный блок", cat: "blocks", color: "#7c8591" },
  2:   { name: "Металлический блок", cat: "blocks", color: "#9aa5b4" },
  3:   { name: "Стекло", cat: "blocks", color: "#93c5fd" },
  5:   { name: "Колесо 3*1", cat: "engines", color: "#334155" },
  6:   { name: "Колесо 5*2", cat: "engines", color: "#1e293b" },
  9:   { name: "Двигатель", cat: "engines", color: "#ef4444" },
  10:  { name: "Трастер", cat: "engines", color: "#f97316" },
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
  63:  { name: "Контроллер вращения", cat: "engines", color: "#a855f7" },
  66:  { name: "Прудовая утка", cat: "blocks", color: "#fde047" },
  69:  { name: "Подвеска", cat: "engines", color: "#f59e0b" },
  70:  { name: "Вторая база подвески", cat: "engines", color: "#d97706" },
  76:  { name: "Пиксель", cat: "logic", color: "#e2e8f0" },
  77:  { name: "Двойной фонарь", cat: "logic", color: "#fef08a" },
  78:  { name: "AND gate", cat: "logic", color: "#10b981" },
  79:  { name: "OR gate", cat: "logic", color: "#14b8a6" },
  80:  { name: "XOR gate", cat: "logic", color: "#0ea5e9" },
  81:  { name: "NAND gate", cat: "logic", color: "#6366f1" },
  82:  { name: "NOR gate", cat: "logic", color: "#8b5cf6" },
  83:  { name: "NXOR gate", cat: "logic", color: "#ec4899" },
  84:  { name: "Таймер", cat: "logic", color: "#f43f5e" },
  88:  { name: "Стробоскопы", cat: "logic", color: "#f87171" },
  90:  { name: "Телевизор", cat: "logic", color: "#60a5fa" },
  91:  { name: "Камера", cat: "logic", color: "#34d399" },
  92:  { name: "Текстовая табличка", cat: "logic", color: "#fbbf24" },
  94:  { name: "Бочка", cat: "blocks", color: "#b45309" },
  98:  { name: "Ховер-движок", cat: "engines", color: "#2dd4bf" },
  100: { name: "Фонарь", cat: "logic", color: "#fef9c3" },
  101: { name: "Пассажирское сиденье", cat: "logic", color: "#60a5fa" },
  107: { name: "Картофельная пушка", cat: "logic", color: "#ca8a04" },
  114: { name: "Блок без коллизии", cat: "blocks", color: "#94a3b8" },
  116: { name: "Мортира", cat: "logic", color: "#dc2626" },
  120: { name: "Колесо с подвеской", cat: "engines", color: "#475569" },
  123: { name: "Футбольный мячик", cat: "blocks", color: "#f97316" },
  125: { name: "Поршень", cat: "engines", color: "#9ca3af" },
  126: { name: "Вторая база поршня", cat: "engines", color: "#6b7280" },
  129: { name: "Туалет", cat: "blocks", color: "#f1f5f9" },
  133: { name: "Полублок", cat: "blocks", color: "#cbd5e1" },
  149: { name: "Шестерёнка", cat: "engines", color: "#fb923c" }
};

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
    z: +(cy * cp * sr - sy * sp * cp).toFixed(6),
    w: +(cy * cp * cr + sy * sp * sr).toFixed(6)
  };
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
}

function createNewSaveTemplate() {
  return {
    player: {
      position: { x: 0, y: 5, z: 0 },
      rotation: { x: 0, y: 0, z: 0, w: 1 }
    },
    dynamicRoots: [
      {
        guid: generateGUID(),
        isGrounded: false,
        position: { x: 0, y: 3, z: 0 },
        rotation: { x: 0, y: 0, z: 0, w: 1 },
        items: [
          { itemType: 43, position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0, w: 1 }, color: DEFAULT_COLOR }
        ],
        bearings: []
      }
    ],
    groundRoot: {
      items: [],
      bearings: []
    }
  };
}

function loadSaveJson(jsonObj, filename = "save.txt") {
  currentSaveData = jsonObj;
  currentFileName = filename;
  
  const subtitle = document.getElementById("file-subtitle");
  if (subtitle) subtitle.textContent = `${filename} · Загружено`;

  const p = currentSaveData.player?.position || { x: 0, y: 0, z: 0 };
  if (document.getElementById("player-x")) document.getElementById("player-x").value = p.x;
  if (document.getElementById("player-y")) document.getElementById("player-y").value = p.y;
  if (document.getElementById("player-z")) document.getElementById("player-z").value = p.z;
  
  const badge = document.getElementById("player-coords-badge");
  if (badge) badge.textContent = `(${Number(p.x).toFixed(2)}, ${Number(p.y).toFixed(2)}, ${Number(p.z).toFixed(2)})`;

  refreshRawJsonText();
  renderObjectList();
  showToast(`Файл "${filename}" успешно загружен`);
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

  // DynamicRoots items
  const dynRoots = currentSaveData.dynamicRoots || [];
  dynRoots.forEach((root, rootIdx) => {
    const items = root.items || [];
    const rootGuid = (root.guid || "").toLowerCase();

    items.forEach((item, itemIdx) => {
      totalCount++;
      const meta = getItemMeta(item.itemType);
      const itemName = meta.name.toLowerCase();
      const itemTypeStr = String(item.itemType);
      const pos = item.position || { x: 0, y: 0, z: 0 };

      if (filterScope === "ground" || filterScope === "bearings") return;
      if (searchQuery && !itemName.includes(searchQuery) && !itemTypeStr.includes(searchQuery) && !rootGuid.includes(searchQuery)) return;

      const hexColor = rgbaToHex(item.color);
      htmlCards += `
        <div class="bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-3 flex items-center justify-between gap-3 transition">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-bold text-xs" style="background-color: ${meta.color}; color: #000;">
              ${item.itemType}
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-semibold text-xs text-slate-200 truncate">${meta.name}</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">DynamicRoot #${rootIdx}</span>
              </div>
              <div class="text-[11px] text-slate-400 font-mono mt-0.5 flex items-center gap-2">
                <span>X:${Number(pos.x).toFixed(1)} Y:${Number(pos.y).toFixed(1)} Z:${Number(pos.z).toFixed(1)}</span>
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
  });

  // GroundRoot items
  const groundRoot = currentSaveData.groundRoot || { items: [], bearings: [] };
  (groundRoot.items || []).forEach((item, itemIdx) => {
    totalCount++;
    const meta = getItemMeta(item.itemType);
    const itemName = meta.name.toLowerCase();
    const itemTypeStr = String(item.itemType);
    const pos = item.position || { x: 0, y: 0, z: 0 };

    if (filterScope === "physics" || filterScope === "bearings") return;
    if (searchQuery && !itemName.includes(searchQuery) && !itemTypeStr.includes(searchQuery)) return;

    const hexColor = rgbaToHex(item.color);
    htmlCards += `
      <div class="bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-3 flex items-center justify-between gap-3 transition">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-bold text-xs" style="background-color: ${meta.color}; color: #000;">
            ${item.itemType}
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="font-semibold text-xs text-slate-200 truncate">${meta.name}</span>
              <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">GroundRoot</span>
            </div>
            <div class="text-[11px] text-slate-400 font-mono mt-0.5 flex items-center gap-2">
              <span>X:${Number(pos.x).toFixed(1)} Y:${Number(pos.y).toFixed(1)} Z:${Number(pos.z).toFixed(1)}</span>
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

  const counterEl = document.getElementById("items-counter");
  if (counterEl) counterEl.textContent = `${totalCount} общ.`;

  if (!htmlCards) {
    container.innerHTML = `
      <div class="text-center py-12 text-slate-500 text-xs">
        По вашему запросу ничего не найдено
      </div>
    `;
  } else {
    container.innerHTML = htmlCards;
  }
}

// Modal open/close
window.openObjectEditor = function(type, rootIdx, itemIdx) {
  editingItemContext = { type, rootIdx, itemIdx };
  let item = null;

  if (type === "dynamic_item") {
    item = currentSaveData.dynamicRoots?.[rootIdx]?.items?.[itemIdx];
  } else if (type === "ground_item") {
    item = currentSaveData.groundRoot?.items?.[itemIdx];
  }

  if (!item) return;

  const meta = getItemMeta(item.itemType);
  document.getElementById("modal-title").textContent = meta.name;
  document.getElementById("modal-subtitle").textContent = `Тип #${item.itemType} · ${type === 'dynamic_item' ? 'DynamicRoot #' + rootIdx : 'GroundRoot'}`;

  const pos = item.position || { x: 0, y: 0, z: 0 };
  document.getElementById("edit-pos-x").value = pos.x ?? 0;
  document.getElementById("edit-pos-y").value = pos.y ?? 0;
  document.getElementById("edit-pos-z").value = pos.z ?? 0;

  const euler = quatToEulerDeg(item.rotation);
  document.getElementById("edit-rot-pitch").value = euler.x;
  document.getElementById("edit-rot-yaw").value = euler.y;
  document.getElementById("edit-rot-roll").value = euler.z;

  document.getElementById("edit-color").value = rgbaToHex(item.color);

  document.getElementById("editor-modal").classList.remove("hidden");
};

function closeModal() {
  document.getElementById("editor-modal").classList.add("hidden");
  editingItemContext = null;
}

// Event Listeners setup
document.addEventListener("DOMContentLoaded", () => {
  initQuickAddSelect();

  // Open file buttons
  const fileInput = document.getElementById("file-input");
  document.getElementById("btn-open-file")?.addEventListener("click", () => fileInput.click());
  document.getElementById("btn-open-file-empty")?.addEventListener("click", () => fileInput.click());

  fileInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const buffer = await file.arrayBuffer();
      const uint8 = new Uint8Array(buffer);
      const decompressed = await decompressGzipBytes(uint8);
      const text = new TextDecoder("utf-8").decode(decompressed);
      const json = JSON.parse(text);
      loadSaveJson(json, file.name);
    } catch (err) {
      console.error(err);
      showToast("Ошибка чтения или парсинга сейва v6", true);
    } finally {
      fileInput.value = "";
    }
  });

  // New save
  document.getElementById("btn-new-save")?.addEventListener("click", () => {
    const template = createNewSaveTemplate();
    loadSaveJson(template, "new_save_v6.txt");
  });

  // Download gz / txt
  document.getElementById("btn-download-gz")?.addEventListener("click", async () => {
    if (!currentSaveData) {
      showToast("Нет загруженного сейва для скачивания", true);
      return;
    }
    try {
      refreshRawJsonText();
      const text = JSON.stringify(currentSaveData, null, 2);
      const encoder = new TextEncoder();
      const uint8 = encoder.encode(text);
      const compressed = await compressGzipBytes(uint8);

      const blob = new Blob([compressed], { type: "application/gzip" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = currentFileName.endsWith(".gz") ? currentFileName : currentFileName + ".gz";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Файл сохранён и упакован (.gz)");
    } catch (err) {
      console.error(err);
      showToast("Ошибка при скачивании файла", true);
    }
  });

  // Player coords update
  document.getElementById("btn-update-player")?.addEventListener("click", () => {
    if (!currentSaveData) return;
    if (!currentSaveData.player) currentSaveData.player = {};
    if (!currentSaveData.player.position) currentSaveData.player.position = {};

    currentSaveData.player.position.x = parseFloat(document.getElementById("player-x")?.value) || 0;
    currentSaveData.player.position.y = parseFloat(document.getElementById("player-y")?.value) || 0;
    currentSaveData.player.position.z = parseFloat(document.getElementById("player-z")?.value) || 0;

    refreshRawJsonText();
    loadSaveJson(currentSaveData, currentFileName);
    showToast("Координаты игрока обновлены");
  });

  // Add near player
  document.getElementById("btn-add-near-player")?.addEventListener("click", () => {
    if (!currentSaveData) {
      showToast("Сначала откройте файл сохранения", true);
      return;
    }

    const typeId = parseInt(document.getElementById("quick-add-type")?.value ?? "43");
    const targetMode = document.getElementById("quick-add-target")?.value ?? "dynamic_new";

    const p = currentSaveData.player?.position || { x: 0, y: 3, z: 0 };
    const spawnPos = { x: Number(p.x || 0), y: Number((p.y || 0) + 1.5), z: Number(p.z || 0) };
    const defaultRot = { x: 0, y: 0, z: 0, w: 1 };

    const newItem = {
      itemType: typeId,
      position: spawnPos,
      rotation: defaultRot,
      color: DEFAULT_COLOR
    };

    if (targetMode === "dynamic_new") {
      if (!currentSaveData.dynamicRoots) currentSaveData.dynamicRoots = [];
      currentSaveData.dynamicRoots.push({
        guid: generateGUID(),
        isGrounded: false,
        position: spawnPos,
        rotation: defaultRot,
        items: [newItem],
        bearings: []
      });
    } else if (targetMode === "dynamic_last") {
      if (!currentSaveData.dynamicRoots || currentSaveData.dynamicRoots.length === 0) {
        currentSaveData.dynamicRoots = [{
          guid: generateGUID(),
          isGrounded: false,
          position: spawnPos,
          rotation: defaultRot,
          items: [],
          bearings: []
        }];
      }
      const lastRoot = currentSaveData.dynamicRoots[currentSaveData.dynamicRoots.length - 1];
      if (!lastRoot.items) lastRoot.items = [];
      lastRoot.items.push(newItem);
    } else if (targetMode === "ground_ungrounded") {
      if (!currentSaveData.groundRoot) currentSaveData.groundRoot = { items: [], bearings: [] };
      if (!currentSaveData.groundRoot.items) currentSaveData.groundRoot.items = [];
      currentSaveData.groundRoot.items.push(newItem);
    }

    refreshRawJsonText();
    renderObjectList();
    showToast("Объект успешно добавлен рядом с игроком!");
  });

  // Search & Filter listeners
  document.getElementById("search-input")?.addEventListener("input", renderObjectList);
  document.getElementById("filter-scope")?.addEventListener("change", renderObjectList);

  // Full JSON apply & refresh
  document.getElementById("btn-apply-full-json")?.addEventListener("click", () => {
    try {
      const text = document.getElementById("full-save-json")?.value;
      const json = JSON.parse(text);
      loadSaveJson(json, currentFileName);
      showToast("JSON успешно применен!");
    } catch (err) {
      console.error(err);
      showToast("Ошибка синтаксиса JSON", true);
    }
  });

  document.getElementById("btn-refresh-full-json")?.addEventListener("click", () => {
    refreshRawJsonText();
    showToast("JSON сброшен к текущему состоянию");
  });

  // Modal close & actions
  document.getElementById("btn-close-modal")?.addEventListener("click", closeModal);

  document.getElementById("btn-save-object")?.addEventListener("click", () => {
    if (!editingItemContext || !currentSaveData) return;
    const { type, rootIdx, itemIdx } = editingItemContext;
    let item = null;

    if (type === "dynamic_item") {
      item = currentSaveData.dynamicRoots?.[rootIdx]?.items?.[itemIdx];
    } else if (type === "ground_item") {
      item = currentSaveData.groundRoot?.items?.[itemIdx];
    }

    if (!item) return;

    item.position = {
      x: parseFloat(document.getElementById("edit-pos-x")?.value) || 0,
      y: parseFloat(document.getElementById("edit-pos-y")?.value) || 0,
      z: parseFloat(document.getElementById("edit-pos-z")?.value) || 0
    };

    const euler = {
      x: parseFloat(document.getElementById("edit-rot-pitch")?.value) || 0,
      y: parseFloat(document.getElementById("edit-rot-yaw")?.value) || 0,
      z: parseFloat(document.getElementById("edit-rot-roll")?.value) || 0
    };
    item.rotation = eulerDegToQuat(euler);

    const hex = document.getElementById("edit-color")?.value || "#f4f4f4";
    item.color = hexToRgb(hex);

    closeModal();
    refreshRawJsonText();
    renderObjectList();
    showToast("Объект успешно изменён!");
  });

  document.getElementById("btn-delete-object")?.addEventListener("click", () => {
    if (!editingItemContext || !currentSaveData) return;
    const { type, rootIdx, itemIdx } = editingItemContext;

    if (type === "dynamic_item") {
      currentSaveData.dynamicRoots[rootIdx].items.splice(itemIdx, 1);
    } else if (type === "ground_item") {
      currentSaveData.groundRoot.items.splice(itemIdx, 1);
    }

    closeModal();
    refreshRawJsonText();
    renderObjectList();
    showToast("Объект удалён");
  });
});
