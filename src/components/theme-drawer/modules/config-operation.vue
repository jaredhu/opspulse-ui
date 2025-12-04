<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useMessage } from 'naive-ui';
import { useThemeStore } from '@/stores/modules/theme';

defineOptions({
  name: 'ConfigOperation'
});

const { t } = useI18n();
const message = useMessage();
const themeStore = useThemeStore();

function getClipboardText() {
  const reg = /"\w+":/g;
  // 修复：确保settingsJson存在并且是字符串
  const settingsJson = JSON.stringify(themeStore.$state, null, 2);
  return settingsJson.replace(reg, (match: string) => match.replace(/"/g, ''));
}

async function copyToClipboard() {
  try {
    const text = getClipboardText();
    await navigator.clipboard.writeText(text);
    message.success(t('theme.configOperation.copySuccessMsg'));
  } catch (error) {
    message.error(t('theme.configOperation.copyFailedMsg'));
  }
}

function handleReset() {
  themeStore.resetStore();
  message.success(t('theme.configOperation.resetSuccessMsg'));
}

const dataClipboardText = computed(() => getClipboardText());
</script>

<template>
  <div class="w-full flex justify-between">
    <textarea id="themeConfigCopyTarget" v-model="dataClipboardText" class="absolute opacity-0 -z-1" />
    <NButton type="error" ghost @click="handleReset">
      {{ t('theme.configOperation.resetConfig') }}
    </NButton>
    <NButton type="primary" @click="copyToClipboard">
      {{ t('theme.configOperation.copyConfig') }}
    </NButton>
  </div>
</template>

<style scoped>
.absolute {
  position: absolute;
}

.opacity-0 {
  opacity: 0;
}

.-z-1 {
  z-index: -1;
}
</style>