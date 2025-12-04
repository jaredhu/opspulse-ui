import { colord, extend } from 'colord';
import mixPlugin from 'colord/plugins/mix';
import labPlugin from 'colord/plugins/lab';
import a11yPlugin from 'colord/plugins/a11y';

// 扩展 colord 功能，包括无障碍功能插件
extend([mixPlugin, labPlugin, a11yPlugin]);

/**
 * Get RGB values from a hex or rgb color string
 * @param colorString Color string (e.g. '#ff0000', 'rgb(255, 0, 0)')
 * @returns Object with r, g, b values
 */
export function getRgb(colorString: string) {
  try {
    // 处理 rgb() 格式的颜色字符串
    if (colorString.startsWith('rgb(')) {
      const rgbMatch = colorString.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
      if (rgbMatch) {
        return {
          r: parseInt(rgbMatch[1], 10),
          g: parseInt(rgbMatch[2], 10),
          b: parseInt(rgbMatch[3], 10)
        };
      }
    }
    
    // 使用 colord 处理颜色
    const color = colord(colorString);
    if (color.isValid()) {
      const rgb = color.toRgb();
      return {
        r: rgb.r,
        g: rgb.g,
        b: rgb.b
      };
    }
    
    // Fallback to default values if color parsing fails
    return { r: 0, g: 0, b: 0 };
  } catch (error) {
    // Fallback to default values if color parsing fails
    return { r: 0, g: 0, b: 0 };
  }
}

/**
 * Add alpha to a color
 * @param color Hex color string
 * @param alpha Alpha value (0-1)
 * @returns RGBA color string
 */
export function addColorAlpha(color: string, alpha: number) {
  try {
    // 使用 colord 处理颜色
    const clr = colord(color);
    if (clr.isValid()) {
      return clr.alpha(alpha).toRgbString();
    }
    
    return `rgba(0, 0, 0, ${alpha})`;
  } catch (error) {
    return `rgba(0, 0, 0, ${alpha})`;
  }
}

/**
 * Get palette color by number
 * @param color Hex color string
 * @param number Palette number (100-900)
 * @param isRecommended Whether to use recommended colors
 * @returns Hex color string
 */
export function getPaletteColorByNumber(color: string, number: number, isRecommended = false) {
  try {
    const clr = colord(color);
    
    if (!clr.isValid()) {
      return color;
    }
    
    // 使用 colord 生成更准确的调色板颜色
    if (isRecommended) {
      // 根据数字生成更亮或更暗的颜色
      const lightenFactor = (500 - number) / 500;
      if (lightenFactor > 0) {
        return clr.lighten(lightenFactor * 0.5).toHex();
      } else {
        return clr.darken(-lightenFactor * 0.5).toHex();
      }
    }
    
    return color;
  } catch (error) {
    return color;
  }
}

/**
 * Get color palette
 * @param color Hex color string
 * @param isRecommended Whether to use recommended colors
 * @returns Map of palette colors
 */
export function getColorPalette(color: string, isRecommended = false) {
  const colorMap = new Map<number, string>();
  
  // 使用 colord 验证颜色
  const clr = colord(color);
  if (!clr.isValid()) {
    // 如果颜色无效，使用默认颜色
    const numbers = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
    
    numbers.forEach(num => {
      colorMap.set(num, getPaletteColorByNumber(color, num, isRecommended));
    });
    
    return colorMap;
  }
  
  // 使用 colord 生成更准确的调色板
  const numbers = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  
  numbers.forEach(num => {
    // 为每个调色板编号生成适当的颜色
    let paletteColor = color;
    
    if (isRecommended) {
      const lightenFactor = (500 - num) / 500;
      if (lightenFactor > 0) {
        paletteColor = clr.lighten(lightenFactor * 0.7).toHex();
      } else {
        paletteColor = clr.darken(-lightenFactor * 0.7).toHex();
      }
    }
    
    colorMap.set(num, paletteColor);
  });
  
  return colorMap;
}

/**
 * 混合两种颜色
 * @param color1 第一种颜色
 * @param color2 第二种颜色
 * @param ratio 混合比例 (0-1)
 * @returns 混合后的颜色
 */
export function mixColors(color1: string, color2: string, ratio: number = 0.5) {
  try {
    const clr1 = colord(color1);
    const clr2 = colord(color2);
    
    if (clr1.isValid() && clr2.isValid()) {
      return clr1.mix(clr2, ratio).toHex();
    }
    
    return color1; // 如果颜色无效，返回第一种颜色
  } catch (error) {
    return color1;
  }
}

/**
 * 调整颜色亮度
 * @param color 颜色
 * @param amount 调整量 (-1 到 1)
 * @returns 调整后的颜色
 */
export function adjustLightness(color: string, amount: number) {
  try {
    const clr = colord(color);
    
    if (clr.isValid()) {
      if (amount > 0) {
        return clr.lighten(amount).toHex();
      } else {
        return clr.darken(-amount).toHex();
      }
    }
    
    return color;
  } catch (error) {
    return color;
  }
}

/**
 * 调整颜色饱和度
 * @param color 颜色
 * @param amount 调整量 (-1 到 1)
 * @returns 调整后的颜色
 */
export function adjustSaturation(color: string, amount: number) {
  try {
    const clr = colord(color);
    
    if (clr.isValid()) {
      if (amount > 0) {
        return clr.saturate(amount).toHex();
      } else {
        return clr.desaturate(-amount).toHex();
      }
    }
    
    return color;
  } catch (error) {
    return color;
  }
}

/**
 * 计算两种颜色的对比度
 * @param color1 第一种颜色
 * @param color2 第二种颜色
 * @returns 对比度值
 */
export function getContrastRatio(color1: string, color2: string) {
  try {
    const clr1 = colord(color1);
    const clr2 = colord(color2);
    
    if (clr1.isValid() && clr2.isValid()) {
      return clr1.contrast(clr2); // 使用正确的对比度方法
    }
    
    return 1; // 默认对比度
  } catch (error) {
    return 1;
  }
}