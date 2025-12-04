<script setup lang="ts">
import { $t } from '@/i18n';
import { ButtonIcon } from '@/components/common';

defineOptions({
  name: 'FullScreen'
});

interface Props {
  full?: boolean;
}

defineProps<Props>();
</script>

<template>
  <ButtonIcon 
    :key="String(full)" 
    :icon="full ? 'ion:contract-outline' : 'ion:expand-outline'"
    :tooltip-content="full ? $t('icon.fullscreenExit') : $t('icon.fullscreen')"
  />
</template>

<style scoped></style>