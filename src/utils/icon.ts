import { h } from 'vue';
import type { VNode } from 'vue';
import SvgIcon from '@/components/custom/SvgIcon.vue';

/**
 * 渲染图标
 * @param icon 图标名称
 * @param size 图标大小
 * @returns 返回渲染函数
 */
export function renderIcon(icon: string, size?: number): () => VNode {
  console.log('渲染图标:', icon, size);
  return () => h(SvgIcon, {
    icon,
    size: size || 16
  });
}