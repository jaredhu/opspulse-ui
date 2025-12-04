<script setup lang="ts">
import { computed } from 'vue';
import type { CSSProperties } from 'vue';
import { $t } from '@/i18n';
import SvgIcon from '@/components/custom/SvgIcon.vue';

interface ExceptionType {
  key: '403' | '404' | '500';
  title: string;
  description: string;
  icon: string;
}

interface Props {
  /** Exception type */
  type: ExceptionType['key'];
  /** Exception title */
  title?: string;
  /** Exception description */
  description?: string;
  /** Exception icon */
  icon?: string;
  /** Whether to show back button */
  showBack?: boolean;
  /** Back button text */
  backText?: string;
}

const props = withDefaults(defineProps<Props>(), {
  showBack: true,
  backText: () => $t('common.back')
});

const exceptionMap: Record<ExceptionType['key'], Omit<ExceptionType, 'key'>> = {
  '403': {
    title: $t('common.noPermission'),
    description: $t('common.noPermissionDescription'),
    icon: 'no-permission'
  },
  '404': {
    title: $t('common.notFound'),
    description: $t('common.notFoundDescription'),
    icon: 'not-found'
  },
  '500': {
    title: $t('common.serviceError'),
    description: $t('common.serviceErrorDescription'),
    icon: 'service-error'
  }
};

const exception = computed(() => {
  const defaultException = exceptionMap['404'];
  const ex = exceptionMap[props.type] || defaultException;
  
  return {
    key: props.type,
    title: props.title || ex.title,
    description: props.description || ex.description,
    icon: props.icon || ex.icon
  };
});

function handleBack() {
  window.history.back();
}
</script>

<template>
  <div class="size-full min-h-520px flex-col-center gap-24px overflow-hidden">
    <div class="flex text-100px">
      <SvgIcon :icon="exception.icon" :size="100" />
    </div>
    <div class="flex-col-center gap-24px">
      <div class="text-center">
        <h1 class="text-24px font-bold">{{ exception.title }}</h1>
        <p class="text-16px mt-8px">{{ exception.description }}</p>
      </div>
      <div v-if="showBack" class="flex">
        <button @click="handleBack" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          {{ backText }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 移除了重复的样式类，使用Naive UI或UnoCSS提供的工具类 */
</style>