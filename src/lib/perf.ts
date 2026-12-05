import { useSyncExternalStore } from 'react';

export type MotionPreference = 'auto' | 'smooth' | 'lite';

export interface MotionModeState {
  mode: MotionPreference;
  resolved: 'smooth' | 'lite';
  setMode: (mode: MotionPreference) => void;
  hardwareSummary: string;
}

interface DeviceNavigator extends Navigator {
  deviceMemory?: number;
  connection?: EventTarget & { saveData?: boolean };
}

const STORAGE_KEY = 'invoke-motion-pref';
const listeners = new Set<() => void>();
const browser = typeof window === 'undefined' ? undefined : window;
const device: DeviceNavigator | undefined = browser?.navigator;
const reducedMotion = browser?.matchMedia?.('(prefers-reduced-motion: reduce)');

function readPreference(): MotionPreference {
  try {
    const stored = browser?.localStorage.getItem(STORAGE_KEY);
    if (stored === 'smooth' || stored === 'lite') return stored;
  } catch {
    // The preference still works for this session if storage is unavailable.
  }
  return 'auto';
}

function createSnapshot(mode: MotionPreference): MotionModeState {
  const cores = device?.hardwareConcurrency;
  const memory = device?.deviceMemory;
  const lowPower = (typeof cores === 'number' && cores <= 4)
    || (typeof memory === 'number' && memory <= 4)
    || device?.connection?.saveData;
  const resolved = mode === 'auto' ? (lowPower || reducedMotion?.matches ? 'lite' : 'smooth') : mode;
  const hardware = cores ? `${cores} cores` : 'Device';
  const hardwareSummary = mode === 'auto' && resolved === 'lite'
    ? 'Low-power / Reduced Motion · Lite'
    : `${hardware} · ${resolved === 'smooth' ? 'Smooth 60fps' : 'Lite'}`;

  return { mode, resolved, setMode, hardwareSummary };
}

function applyMotionMode(resolved: MotionModeState['resolved']) {
  if (browser) browser.document.documentElement.dataset.motion = resolved;
}

const serverSnapshot: MotionModeState = {
  mode: 'auto',
  resolved: 'smooth',
  setMode,
  hardwareSummary: 'Device · Smooth 60fps',
};
let snapshot = browser ? createSnapshot(readPreference()) : serverSnapshot;
applyMotionMode(snapshot.resolved);

function update(mode: MotionPreference) {
  const next = createSnapshot(mode);
  applyMotionMode(next.resolved);

  if (next.mode === snapshot.mode && next.resolved === snapshot.resolved) return;
  snapshot = next;
  listeners.forEach((listener) => listener());
}

function setMode(mode: MotionPreference) {
  update(mode);
  try {
    browser?.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // The in-memory preference is already applied.
  }
}

function refreshDevicePreference() {
  if (snapshot.mode === 'auto') update('auto');
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    reducedMotion?.addEventListener?.('change', refreshDevicePreference);
    device?.connection?.addEventListener?.('change', refreshDevicePreference);
    refreshDevicePreference();
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      reducedMotion?.removeEventListener?.('change', refreshDevicePreference);
      device?.connection?.removeEventListener?.('change', refreshDevicePreference);
    }
  };
}

export function useMotionMode(): MotionModeState {
  return useSyncExternalStore(subscribe, () => snapshot, () => serverSnapshot);
}
