<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useThemeStore } from '@/stores/modules/theme';
import SettingItem from '../components/setting-item.vue';
import SvgIcon from '@/components/custom/SvgIcon.vue';

defineOptions({
  name: 'DarkMode'
});

const { t } = useI18n();
const themeStore = useThemeStore();

const icons: Record<string, string> = {
  light: 'ion:sunny-outline',
  dark: 'ion:moon-outline',
  auto: 'ion:contrast-outline'
};

const themeSchemaRecord = {
  light: t('theme.themeSchema.light'),
  dark: t('theme.themeSchema.dark'),
  auto: t('theme.themeSchema.auto')
};

function handleSegmentChange(value: string) {
  themeStore.setThemeScheme(value as any);
}

function handleGrayscaleChange(value: boolean) {
  themeStore.setGrayscale(value);
}

function handleColourWeaknessChange(value: boolean) {
  themeStore.setColourWeakness(value);
}

const showSiderInverted = computed(() => 
  !themeStore.darkMode && themeStore.layout.mode.includes('vertical')
);
</script>

<template>
  <NDivider>{{ t('theme.themeSchema.title') }}</NDivider>
  <div class="flex-col-stretch gap-16px">
    <div class="flex justify-center">
      <NTabs
        type="segment"
        size="small"
        class="relative w-214px"
        :value="themeStore.themeScheme"
        @update:value="handleSegmentChange"
      >
        <NTab v-for="(_, key) in themeSchemaRecord" :key="key" :name="key">
          <SvgIcon :icon="icons[key]" class="h-23px text-icon-small" />
        </NTab>
      </NTabs>
    </div>
    <Transition name="sider-inverted">
      <SettingItem v-if="showSiderInverted" :label="t('theme.sider.inverted')">
        <NSwitch v-model:value="themeStore.sider.inverted" />
      </SettingItem>
    </Transition>
    <SettingItem :label="t('theme.grayscale')">
      <NSwitch :value="themeStore.grayscale" @update:value="handleGrayscaleChange" />
    </SettingItem>
    <SettingItem :label="t('theme.colourWeakness')">
      <NSwitch :value="themeStore.colourWeakness" @update:value="handleColourWeaknessChange" />
    </SettingItem>
  </div>
</template>

<style scoped>
.w-214px {
  width: 214px;
}

.h-23px {
  height: 23px;
}

.text-icon-small {
  font-size: 18px;
}

.sider-inverted-enter-active,
.sider-inverted-leave-active {
  transition: all 0.3s ease;
}

.sider-inverted-enter-from,
.sider-inverted-leave-to {
  transform: translateX(20px);
  opacity: 0;
}
</style>