import { describe, expect, it } from 'vitest';
import { uiScaleFor } from '../src/engine/uiScale';

describe('uiScaleFor', () => {
  it('is 1 at the base layout and never shrinks below it', () => {
    expect(uiScaleFor(1366, 768)).toBe(1);
    expect(uiScaleFor(800, 360)).toBe(1);
  });

  it('magnifies the layout on bigger windows', () => {
    expect(uiScaleFor(1920, 1080)).toBeCloseTo(1.41, 2);
    expect(uiScaleFor(2560, 1440)).toBeCloseTo(1.87, 2);
    expect(uiScaleFor(3840, 2160)).toBeCloseTo(2.81, 2);
  });

  it('follows the tighter axis', () => {
    expect(uiScaleFor(3440, 1440)).toBeCloseTo(1440 / 768, 5);
    expect(uiScaleFor(1366, 3000)).toBe(1);
  });

  it('applies the size setting on top', () => {
    expect(uiScaleFor(2732, 1536, 'large')).toBeCloseTo(2.4, 5);
    expect(uiScaleFor(2732, 1536, 'small')).toBeCloseTo(1.7, 5);
  });
});
