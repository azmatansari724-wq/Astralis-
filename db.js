/* ==========================================================================
   ASTRALIS v3.0 — IndexedDB Offline Persistence Engine
   RAZA STUDIOS · Raza Ansari
   ========================================================================== */

window.SpaceDB = (function () {
  const DB_NAME = 'SpaceExplorerDB';
  const DB_VERSION = 1;
  const STORE = 'kv';
  const STORAGE_KEY = 'space_explorer_state_v1';

  const DEFAULT_STATE = {
    profile: {
      callsign: 'Explorer',
      autoRotate: true,
      seenIntro: false,
      graphicsQuality: 'auto',
      hapticStrength: 'medium',
      largeText: false,
      nightVision: false,
      shakeToWarp: false,
      usedSpaceLab: false,
      visitedBlackHole: false,
      landerBest: 0
    },
    explored: ['earth'],
    bookmarks: ['black-holes', 'saturn'],
    savedMissions: ['jwst'],
    favoritePlates: ['plate-bh'],
    quizHistory: [],
    skyLogs: []
  };

  let dbInstance = null;
  let engineMode = 'initializing';
  let memoryFallback = clone(DEFAULT_STATE);

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeWithDefaults(raw) {
    if (!raw || typeof raw !== 'object') return clone(DEFAULT_STATE);
    const validQ = ['auto', 'high', 'medium', 'low'];
    const validH = ['off', 'light', 'medium', 'strong'];
    const p = raw.profile || {};
    return {
      profile: {
        callsign: p.callsign || DEFAULT_STATE.profile.callsign,
        autoRotate: typeof p.autoRotate === 'boolean' ? p.autoRotate : DEFAULT_STATE.profile.autoRotate,
        seenIntro: Boolean(p.seenIntro),
        graphicsQuality: validQ.includes(p.graphicsQuality) ? p.graphicsQuality : 'auto',
        hapticStrength: validH.includes(p.hapticStrength) ? p.hapticStrength : 'medium',
        largeText: Boolean(p.largeText),
        nightVision: Boolean(p.nightVision),
        shakeToWarp: Boolean(p.shakeToWarp),
        usedSpaceLab: Boolean(p.usedSpaceLab),
        visitedBlackHole: Boolean(p.visitedBlackHole),
        landerBest: Number(p.landerBest) || 0
      },
      explored: Array.isArray(raw.explored) ? Array.from(new Set(raw.explored)) : clone(DEFAULT_STATE.explored),
      bookmarks: Array.isArray(raw.bookmarks) ? Array.from(new Set(raw.bookmarks)) : clone(DEFAULT_STATE.bookmarks),
      savedMissions: Array.isArray(raw.savedMissions) ? Array.from(new Set(raw.savedMissions)) : clone(DEFAULT_STATE.savedMissions),
      favoritePlates: Array.isArray(raw.favoritePlates) ? Array.from(new Set(raw.favoritePlates)) : clone(DEFAULT_STATE.favoritePlates),
      quizHistory: Array.isArray(raw.quizHistory) ? raw.quizHistory : [],
      skyLogs: Array.isArray(raw.skyLogs) ? raw.skyLogs : []
    };
  }

  function openIDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB unavailable'));
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || new Error('IndexedDB open failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  async function init() {
    try {
      dbInstance = await openIDB();
      engineMode = 'IndexedDB Active';
    } catch (_) {
      dbInstance = null;
      try {
        localStorage.setItem('__se_test', '1');
        localStorage.removeItem('__se_test');
        engineMode = 'LocalStorage Fallback';
      } catch (__) {
        engineMode = 'Memory Session Fallback';
      }
    }
    return getState();
  }

  function idbGet(key) {
    return new Promise((resolve, reject) => {
      const tx = dbInstance.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function idbPut(key, val) {
    return new Promise((resolve, reject) => {
      const tx = dbInstance.transaction(STORE, 'readwrite');
      const req = tx.objectStore(STORE).put(val, key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }

  async function getState() {
    if (dbInstance) {
      try {
        const saved = await idbGet(STORAGE_KEY);
        memoryFallback = mergeWithDefaults(saved);
        return clone(memoryFallback);
      } catch (_) {}
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        memoryFallback = mergeWithDefaults(JSON.parse(raw));
        return clone(memoryFallback);
      }
    } catch (_) {}
    return clone(memoryFallback);
  }

  async function saveState(nextState) {
    const clean = mergeWithDefaults(nextState);
    memoryFallback = clean;
    if (dbInstance) {
      try {
        await idbPut(STORAGE_KEY, clean);
        return clone(clean);
      } catch (_) {}
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch (_) {}
    return clone(clean);
  }

  async function clearAll() {
    const fresh = clone(DEFAULT_STATE);
    fresh.profile.seenIntro = true;
    return saveState(fresh);
  }

  function getEngineStatus() {
    return engineMode;
  }

  return { init, getState, saveState, clearAll, getEngineStatus };
})();
