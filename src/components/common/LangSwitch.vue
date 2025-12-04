<script setup lang="ts">
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { NDropdown } from 'naive-ui';
import { ButtonIcon } from '@/components/common';
import { useAppStore } from '@/stores/modules/app';

defineOptions({
  name: 'LangSwitch'
});

const appStore = useAppStore();
const { locale, t } = useI18n();

const lang = computed(() => locale.value);

const tooltipContent = computed(() => t('icon.lang'));

type LangType = 'zh-CN' | 'en-US';

const langs: LangType[] = ['zh-CN', 'en-US'];

const dropdownOptions = computed(() => 
  langs.map(item => ({
    label: item,
    key: item
  }))
);

interface Emits {
  (e: 'changeLang', lang: string): void;
}

const emit = defineEmits<Emits>();

function changeLang(lang: string) {
  emit('changeLang', lang);
}
</script>

<template>
  <NDropdown :value="lang" :options="dropdownOptions" trigger="hover" @select="changeLang">
    <div>
      <ButtonIcon icon="ion:language-outline" :tooltip-content="tooltipContent" tooltip-placement="left" />
    </div>
  </NDropdown>
</template>

<style scoped></style>