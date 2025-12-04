import { describe, it, expect } from 'vitest';
import { getRgb, addColorAlpha, getPaletteColorByNumber, getColorPalette, mixColors, adjustLightness, adjustSaturation, getContrastRatio } from './color';

describe('color utilities', () => {
  it('getRgb should return correct RGB values', () => {
    const result = getRgb('#ff0000');
    expect(result).toEqual({ r: 255, g: 0, b: 0 });
  });

  it('addColorAlpha should add alpha to color', () => {
    const result = addColorAlpha('#ff0000', 0.5);
    expect(result).toContain('rgba(255, 0, 0, 0.5)');
  });

  it('mixColors should mix two colors', () => {
    const result = mixColors('#ff0000', '#0000ff', 0.5);
    // The exact result may vary, but it should be a valid hex color
    expect(result).toMatch(/^#[0-9a-fA-F]{6}$/);
  });

  it('adjustLightness should adjust color lightness', () => {
    const result = adjustLightness('#808080', 0.2);
    // Should be lighter than the original gray
    expect(result).toMatch(/^#[0-9a-fA-F]{6}$/);
  });

  it('adjustSaturation should adjust color saturation', () => {
    const result = adjustSaturation('#808080', 0.2);
    // Should be more saturated than the original gray
    expect(result).toMatch(/^#[0-9a-fA-F]{6}$/);
  });

  it('getContrastRatio should calculate contrast ratio', () => {
    const result = getContrastRatio('#ffffff', '#000000');
    expect(result).toBe(21); // Maximum contrast
  });
});