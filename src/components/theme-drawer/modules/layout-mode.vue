<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useAppStore } from '@/stores/modules/app';
import { useThemeStore } from '@/stores/modules/theme';
import LayoutModeCard from '../components/layout-mode-card.vue';
import SettingItem from '../components/setting-item.vue';

defineOptions({
  name: 'LayoutMode'
});

const { t } = useI18n();

const appStore = useAppStore();
const themeStore = useThemeStore();

const layoutMode = computed({
  get() {
    return themeStore.layout.mode;
  },
  set(value) {
    themeStore.setThemeLayout(value);
  }
});

function handleReverseHorizontalMixChange(value: boolean) {
  themeStore.setLayoutReverseHorizontalMix(value);
}
</script>

<template>
  <NDivider>{{ t('theme.layoutMode.title') }}</NDivider>
  <LayoutModeCard v-model:mode="layoutMode" :disabled="appStore.isMobile">
    <template #vertical>
      <div class="layout-sider h-full w-18px"></div>
      <div class="vertical-wrapper">
        <div class="layout-header"></div>
        <div class="layout-main"></div>
      </div>
    </template>
    
    <template #horizontal>
      <div class="layout-header"></div>
      <div class="horizontal-wrapper">
        <div class="layout-main"></div>
      </div>
    </template>
  </LayoutModeCard>
  <SettingItem
    v-if="layoutMode === 'horizontal'"
    :label="t('theme.layoutMode.reverseHorizontalMix')"
    class="mt-16px"
  >
    <NSwitch :value="themeStore.layout.reverseHorizontalMix" @update:value="handleReverseHorizontalMixChange" />
  </SettingItem>
</template>

<style scoped>
.layout-header {
  height: 16px;
  background-color: var(--n-color-primary);
  border-radius: 4px;
}

.layout-sider {
  background-color: var(--n-color-primary-300);
  border-radius: 4px;
}

.layout-main {
  flex: 1;
  background-color: var(--n-color-primary-200);
  border-radius: 4px;
}

.vertical-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.horizontal-wrapper {
  flex: 1;
  display: flex;
  gap: 6px;
}
</style>