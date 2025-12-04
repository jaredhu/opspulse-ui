<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { $t } from '@/i18n';
import SystemLogo from '@/components/custom/SystemLogo.vue';

defineOptions({
  name: 'GlobalLogo'
});

interface Props {
  /** Whether to show the title */
  showTitle?: boolean;
}

withDefaults(defineProps<Props>(), {
  showTitle: true
});
</script>

<template>
  <RouterLink to="/" class="w-full h-full flex-center nowrap-hidden">
    <SystemLogo class="text-32px text-primary flex-shrink-0" />
    <h2 v-show="showTitle" class="pl-8px text-16px text-primary font-bold transition duration-300 ease-in-out flex-shrink-0">
      {{ $t('brand.title') }}
    </h2>
  </RouterLink>
</template>

<style scoped></style>