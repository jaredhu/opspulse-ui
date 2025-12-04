<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useThemeStore } from '@/stores/modules/theme';
import SettingItem from '../components/setting-item.vue';

defineOptions({
  name: 'PageFun'
});

const { t } = useI18n();
const themeStore = useThemeStore();

// 选项数据
const resetCacheStrategyOptions = [
  { label: t('theme.resetCacheStrategy.close'), value: 'close' },
  { label: t('theme.resetCacheStrategy.refresh'), value: 'refresh' }
];

const themeScrollModeOptions = [
  { label: t('theme.scrollMode.content'), value: 'content' },
  { label: t('theme.scrollMode.wrapper'), value: 'wrapper' }
];

const themePageAnimationModeOptions = [
  { label: t('theme.page.mode.fade'), value: 'fade' },
  { label: t('theme.page.mode.slide'), value: 'slide' }
];

const themeTabModeOptions = [
  { label: t('theme.tab.mode.chrome'), value: 'chrome' },
  { label: t('theme.tab.mode.button'), value: 'button' }
];

const isWrapperScrollMode = computed(() => themeStore.layout.scrollMode === 'wrapper');
</script>

<template>
  <NDivider>{{ t('theme.pageFunTitle') }}</NDivider>
  <TransitionGroup tag="div" name="setting-list" class="flex-col-stretch gap-12px">
    <SettingItem key="0" :label="t('theme.resetCacheStrategy.title')">
      <NSelect
        v-model:value="themeStore.resetCacheStrategy"
        :options="resetCacheStrategyOptions"
        size="small"
        class="w-120px"
      />
    </SettingItem>
    <SettingItem key="1" :label="t('theme.scrollMode.title')">
      <NSelect
        v-model:value="themeStore.layout.scrollMode"
        :options="themeScrollModeOptions"
        size="small"
        class="w-120px"
      />
    </SettingItem>
    <SettingItem key="1-1" :label="t('theme.page.animate')">
      <NSwitch v-model:value="themeStore.page.animate" />
    </SettingItem>
    <SettingItem v-if="themeStore.page.animate" key="1-2" :label="t('theme.page.mode.title')">
      <NSelect
        v-model:value="themeStore.page.animateMode"
        :options="themePageAnimationModeOptions"
        size="small"
        class="w-120px"
      />
    </SettingItem>
    <SettingItem v-if="isWrapperScrollMode" key="2" :label="t('theme.fixedHeaderAndTab')">
      <NSwitch v-model:value="themeStore.fixedHeaderAndTab" />
    </SettingItem>
    <SettingItem key="3" :label="t('theme.header.height')">
      <NInputNumber v-model:value="themeStore.header.height" size="small" :step="1" class="w-120px" />
    </SettingItem>
    <SettingItem key="4" :label="t('theme.header.breadcrumb.visible')">
      <NSwitch v-model:value="themeStore.header.breadcrumb.visible" />
    </SettingItem>
    <SettingItem v-if="themeStore.header.breadcrumb.visible" key="4-1" :label="t('theme.header.breadcrumb.showIcon')">
      <NSwitch v-model:value="themeStore.header.breadcrumb.showIcon" />
    </SettingItem>
    <SettingItem key="5" :label="t('theme.tab.visible')">
      <NSwitch v-model:value="themeStore.tab.visible" />
    </SettingItem>
    <SettingItem v-if="themeStore.tab.visible" key="5-1" :label="t('theme.tab.cache')">
      <NSwitch v-model:value="themeStore.tab.cache" />
    </SettingItem>
    <SettingItem v-if="themeStore.tab.visible" key="5-2" :label="t('theme.tab.height')">
      <NInputNumber v-model:value="themeStore.tab.height" size="small" :step="1" class="w-120px" />
    </SettingItem>
    <SettingItem v-if="themeStore.tab.visible" key="5-3" :label="t('theme.tab.mode.title')">
      <NSelect
        v-model:value="themeStore.tab.mode"
        :options="themeTabModeOptions"
        size="small"
        class="w-120px"
      />
    </SettingItem>
    <SettingItem v-if="themeStore.layout.mode === 'vertical'" key="6-1" :label="t('theme.sider.width')">
      <NInputNumber v-model:value="themeStore.sider.width" size="small" :step="1" class="w-120px" />
    </SettingItem>
    <SettingItem v-if="themeStore.layout.mode === 'vertical'" key="6-2" :label="t('theme.sider.collapsedWidth')">
      <NInputNumber v-model:value="themeStore.sider.collapsedWidth" size="small" :step="1" class="w-120px" />
    </SettingItem>
    <SettingItem key="7" :label="t('theme.footer.visible')">
      <NSwitch v-model:value="themeStore.footer.visible" />
    </SettingItem>
    <SettingItem v-if="themeStore.footer.visible && isWrapperScrollMode" key="7-1" :label="t('theme.footer.fixed')">
      <NSwitch v-model:value="themeStore.footer.fixed" />
    </SettingItem>
    <SettingItem v-if="themeStore.footer.visible" key="7-2" :label="t('theme.footer.height')">
      <NInputNumber v-model:value="themeStore.footer.height" size="small" :step="1" class="w-120px" />
    </SettingItem>
    <SettingItem key="8" :label="t('theme.watermark.visible')">
      <NSwitch v-model:value="themeStore.watermark.visible" />
    </SettingItem>
    <SettingItem v-if="themeStore.watermark.visible" key="8-1" :label="t('theme.watermark.enableUserName')">
      <NSwitch v-model:value="themeStore.watermark.enableUserName" />
    </SettingItem>
    <SettingItem v-if="themeStore.watermark.visible" key="8-2" :label="t('theme.watermark.text')">
      <NInput
        v-model:value="themeStore.watermark.text"
        autosize
        type="text"
        size="small"
        class="w-120px"
        :placeholder="t('theme.watermark.textPlaceholder')"
      />
    </SettingItem>
    <SettingItem key="9" :label="t('theme.header.multilingual.visible')">
      <NSwitch v-model:value="themeStore.header.multilingual.visible" />
    </SettingItem>
    <SettingItem key="10" :label="t('theme.header.globalSearch.visible')">
      <NSwitch v-model:value="themeStore.header.globalSearch.visible" />
    </SettingItem>
  </TransitionGroup>
</template>

<style scoped>
.w-120px {
  width: 120px;
}

.setting-list-move,
.setting-list-enter-active,
.setting-list-leave-active {
  transition: all 0.3s ease;
}

.setting-list-enter-from,
.setting-list-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.setting-list-leave-active {
  position: absolute;
}
</style>