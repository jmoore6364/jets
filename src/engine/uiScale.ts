/**
 * One scale for everything drawn on the glass: menus, HUD, touch controls.
 *
 * The interface is laid out for a 1366x768 window. Bigger windows magnify
 * that layout instead of leaving it as a small island of text; the tighter
 * axis decides, so an ultrawide scales by its height. Smaller windows and
 * phones keep the base size and rely on wrapping and scrolling.
 *
 * CSS reads it as --ui-scale (which also sets the root font size), canvas
 * and pointer code call uiScale().
 */
import { viewportSize } from './viewport';

const BASE_W = 1366;
const BASE_H = 768;
const KEY = 'jets.uisize';

export type UiSize = 'small' | 'normal' | 'large';
const FACTOR: Record<UiSize, number> = { small: 0.85, normal: 1, large: 1.2 };

export function getUiSize(): UiSize {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'small' || v === 'large' ? v : 'normal';
  } catch {
    return 'normal';
  }
}

export function setUiSize(s: UiSize): void {
  try {
    localStorage.setItem(KEY, s);
  } catch {
    /* private browsing */
  }
  applyUiScale();
}

export function uiScaleFor(w: number, h: number, size: UiSize = 'normal'): number {
  return Math.max(1, Math.min(w / BASE_W, h / BASE_H)) * FACTOR[size];
}

let current = 1;

/** The scale last applied to the page. */
export function uiScale(): number {
  return current;
}

/** Recompute from the live viewport. Call at boot and on every resize. */
export function applyUiScale(): void {
  const { w, h } = viewportSize();
  current = uiScaleFor(w, h, getUiSize());
  document.documentElement.style.setProperty('--ui-scale', String(current));
}
