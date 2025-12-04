<script setup lang="ts">
import { computed } from 'vue';
import type { PageTabMode, PageTabProps } from '@/types';
import { ACTIVE_COLOR } from './shared';
import SvgClose from './svg-close.vue';

defineOptions({
  name: 'PageTab'
});

interface Props extends PageTabProps {
  mode?: PageTabMode;
  commonClass?: string;
  activeColor?: string;
  closable?: boolean;
  darkMode?: boolean;
  active?: boolean;
  buttonClass?: string;
  chromeClass?: string;

  // 为兼容性保留但不使用的属性
  style?: Record<string, any>;
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'chrome',
  commonClass: 'transition-all-300',
  activeColor: ACTIVE_COLOR,
  closable: true,
  darkMode: false,
  active: false,
  buttonClass: '',
  chromeClass: '',
  style: () => ({})
});

interface Emits {
  (e: 'pointerdown'): void;
  (e: 'close'): void;
  (e: 'contextmenu', event: MouseEvent): void;
}

const emit = defineEmits<Emits>();

const bindProps = computed(() => {
  const { chromeClass: _chromeCls, buttonClass: _btnCls, commonClass: _commonCls, activeColor: _activeColor, style: _style, ...rest } = props;
  return rest;
});

function handlePointerDown() {
  emit('pointerdown');
}

function handleClose() {
  emit('close');
}

function handleContextMenu(event: MouseEvent) {
  emit('contextmenu', event);
}
</script>

<template>
  <div
    class="page-tab"
    :class="{
      'page-tab_chrome': props.mode === 'chrome',
      'page-tab_button': props.mode === 'button',
      'page-tab_active': active,
      'page-tab_dark': darkMode
    }"
    v-bind="bindProps"
    @pointerdown="handlePointerDown"
    @contextmenu="handleContextMenu"
  >
    <div class="page-tab__prefix">
      <slot name="prefix"></slot>
    </div>
    <div class="page-tab__content">
      <slot></slot>
    </div>
    <div v-if="closable" class="page-tab__suffix" @click.stop="handleClose">
      <SvgClose :class="{ 'svg-close_dark': darkMode }" />
    </div>
  </div>
</template>

<style scoped>
/* 简化样式，更多地依赖Naive UI的默认样式 */
.page-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  white-space: nowrap;
  padding: 4px 16px;
  height: calc(48px - 20px);
  border-radius: 4px 4px 0 0;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  min-width: 60px;
  cursor: pointer;
  margin-right: -1px;
  flex-shrink: 0;
}

.page-tab_chrome {
  border-top-left-radius: 6px;
  border-top-right-radius: 6px;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  margin-right: -2px;
  border-bottom: none;
}

.page-tab_button {
  border-radius: 4px;
  margin-right: 4px;
}

.page-tab_active {
  background-color: #ffffff;
  border-color: #d9d9d9;
  z-index: 10;
}

.page-tab_dark {
  background-color: #2c2c2c;
  border-color: #434343;
  color: #e0e0e0;
}

.page-tab_dark.page-tab_active {
  background-color: #1f1f1f;
  border-color: #434343;
}

.page-tab__prefix {
  display: flex;
  align-items: center;
  justify-content: center;
}

.page-tab__content {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 30px;
  font-size: 14px;
}

.page-tab__suffix {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border-radius: 50%;
}
</style>