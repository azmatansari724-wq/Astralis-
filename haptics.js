/* ==========================================================================
   ASTRALIS v3.1 — Precision Android Tactile Haptics Engine
   Tuned for real Android ERM & LRA vibration motors (Off / Light / Medium / Strong)
   Supports Capacitor Native Haptics + Web Vibration API.
   RAZA STUDIOS · Raza Ansari
   ========================================================================== */

window.AstralisHaptics = (function () {
  let strength = 'medium'; // 'off' | 'light' | 'medium' | 'strong'

  const PRESETS = {
    light:  { tick: 16, dial: 10, zoom: 12, warp: [18, 34, 24], horizon: [28, 42, 38, 42, 22], impact: [46, 30, 32], success: [18, 32, 28], error: [40] },
    medium: { tick: 24, dial: 15, zoom: 18, warp: [26, 38, 36], horizon: [45, 50, 58, 50, 34], impact: [74, 38, 50], success: [26, 36, 40], error: [58] },
    strong: { tick: 36, dial: 22, zoom: 26, warp: [40, 44, 54], horizon: [70, 55, 84, 55, 50], impact: [110, 45, 72], success: [40, 42, 60], error: [85] }
  };

  function fire(kind, capStyle) {
    if (strength === 'off') return;
    const p = PRESETS[strength] || PRESETS.medium;
    const pattern = p[kind] || p.tick;

    // 1. Native Capacitor Haptics (when running inside Android APK)
    try {
      const cap = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;
      if (cap) {
        if (typeof pattern === 'number' && typeof cap.impact === 'function') {
          const style = strength === 'strong' ? 'HEAVY' : strength === 'light' ? 'LIGHT' : (capStyle || 'MEDIUM');
          cap.impact({ style }).catch(() => {});
          return;
        }
        if (typeof cap.vibrate === 'function') {
          const dur = Array.isArray(pattern) ? pattern[0] : pattern;
          cap.vibrate({ duration: dur }).catch(() => {});
          return;
        }
      }
    } catch (_) {}

    // 2. Standard Android Chrome / WebView Vibration API
    try {
      if (navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch (_) {}
  }

  return {
    setStrength(val) {
      if (['off', 'light', 'medium', 'strong'].includes(val)) strength = val;
    },
    getStrength() {
      return strength;
    },
    tick() { fire('tick', 'LIGHT'); },
    dial() { fire('dial', 'LIGHT'); },
    zoomTick() { fire('zoom', 'LIGHT'); },
    warp() { fire('warp', 'MEDIUM'); },
    horizon() { fire('horizon', 'HEAVY'); },
    impact() { fire('impact', 'HEAVY'); },
    success() { fire('success', 'MEDIUM'); },
    error() { fire('error', 'HEAVY'); },
    test() { fire('horizon', 'HEAVY'); }
  };
})();
