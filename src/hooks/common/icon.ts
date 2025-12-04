import { h } from 'vue';
import type { VNode } from 'vue';
import SvgIcon from '@/components/custom/SvgIcon.vue';

/**
 * 创建SVG图标的VNode
 * @param config 图标配置
 * @returns 返回渲染函数
 */
export function useSvgIcon() {
  const SvgIconVNode = (config: { icon: string; fontSize?: number }): (() => VNode) => {
    return () => h(SvgIcon, {
      icon: config.icon,
      size: config.fontSize || 16
    });
  };

  return {
    SvgIconVNode
  };
}