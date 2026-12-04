const STORAGE_KEY = 'ocf_manch_curated_media_v1';

export type CuratedMediaMap = Record<string, string>;

export function loadCuratedMedia(): CuratedMediaMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveCuratedMediaSlot(slotId: string, dataUrl: string): CuratedMediaMap {
  const current = loadCuratedMedia();
  const updated = { ...current, [slotId]: dataUrl };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Storage quota exceeded; return updated in-memory state cleanly
  }
  return updated;
}

export function removeCuratedMediaSlot(slotId: string): CuratedMediaMap {
  const current = loadCuratedMedia();
  delete current[slotId];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage error
  }
  return { ...current };
}

export function clearAllCuratedMedia(): CuratedMediaMap {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage error
  }
  return {};
}
