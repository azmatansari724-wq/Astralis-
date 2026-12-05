/* ==========================================================================
   ASTRALIS v3.0 — Android Phone Sensors Controller
   - Smooth low-pass filtered Gyroscope / DeviceOrientation for 3D tilt & Sky Map
   - Accelerometer Shake-to-Warp gesture detector
   RAZA STUDIOS · Raza Ansari
   ========================================================================== */

window.AstralisSensors = (function () {
  let gyroEnabled = false;
  let shakeEnabled = false;
  let orientationListeners = [];
  let shakeListeners = [];
  let smoothBeta = 0;
  let smoothGamma = 0;
  let smoothAlpha = 0;
  let lastShakeTime = 0;
  let bound = false;

  function onOrientation(e) {
    if (e.beta == null || e.gamma == null) return;
    const alpha = e.alpha || 0;
    const beta = Math.max(-90, Math.min(90, e.beta));
    const gamma = Math.max(-90, Math.min(90, e.gamma));

    // Smooth low-pass filter so 3D camera never jitters
    smoothAlpha += (alpha - smoothAlpha) * 0.14;
    smoothBeta += (beta - smoothBeta) * 0.14;
    smoothGamma += (gamma - smoothGamma) * 0.14;

    if (gyroEnabled) {
      orientationListeners.forEach((fn) => {
        try { fn({ alpha: smoothAlpha, beta: smoothBeta, gamma: smoothGamma }); } catch (_) {}
      });
    }
  }

  function onMotion(e) {
    if (!shakeEnabled) return;
    const acc = e.accelerationIncludingGravity || e.acceleration;
    if (!acc) return;
    const mag = Math.hypot(acc.x || 0, acc.y || 0, acc.z || 0);
    const now = Date.now();
    if (mag > 23 && now - lastShakeTime > 2600) {
      lastShakeTime = now;
      shakeListeners.forEach((fn) => {
        try { fn(); } catch (_) {}
      });
    }
  }

  function bindGlobal() {
    if (bound) return;
    bound = true;
    window.addEventListener('deviceorientation', onOrientation, true);
    window.addEventListener('devicemotion', onMotion, true);
  }

  async function requestPermissionIfNeeded() {
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const res = await DeviceOrientationEvent.requestPermission();
        return res === 'granted';
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  async function setGyroEnabled(val) {
    if (val) {
      const ok = await requestPermissionIfNeeded();
      if (!ok) return false;
      bindGlobal();
    }
    gyroEnabled = Boolean(val);
    return gyroEnabled;
  }

  async function setShakeEnabled(val) {
    if (val) {
      bindGlobal();
    }
    shakeEnabled = Boolean(val);
    return shakeEnabled;
  }

  return {
    setGyroEnabled,
    setShakeEnabled,
    isGyroEnabled: () => gyroEnabled,
    isShakeEnabled: () => shakeEnabled,
    onTilt(fn) {
      orientationListeners.push(fn);
    },
    onShake(fn) {
      shakeListeners.push(fn);
    },
    getLatest() {
      return { alpha: smoothAlpha, beta: smoothBeta, gamma: smoothGamma };
    }
  };
})();
