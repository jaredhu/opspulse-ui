<script setup lang="ts">
import { $t } from '@/i18n';
import { ButtonIcon } from '@/components/common';

defineOptions({
  name: 'ReloadButton'
});

interface Props {
  loading?: boolean;
}

defineProps<Props>();
</script>

<template>
  <ButtonIcon 
    icon="ion:reload-outline" 
    :tooltip-content="$t('icon.reload')"
    :loading="loading"
  />
</template>

<style scoped></style>