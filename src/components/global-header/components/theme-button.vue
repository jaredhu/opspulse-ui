<script setup lang="ts">
import { useAppStore } from '../../../stores/modules/app';
import { $t } from '../../../i18n';
import { ButtonIcon } from '@/components/common';

defineOptions({
  name: 'ThemeButton'
});

const appStore = useAppStore();
</script>

<template>
  <ButtonIcon
    icon="ion:color-palette-outline"
    :tooltip-content="$t('icon.themeConfig')"
    @click="appStore.openThemeDrawer"
    class="flex-shrink-0"
  />
</template>

<style scoped></style>