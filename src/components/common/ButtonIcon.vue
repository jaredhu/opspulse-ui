<script setup lang="ts">
import { computed } from 'vue';
import { NTooltip, NButton, type PopoverPlacement } from 'naive-ui';
import { SvgIcon } from '@/components/custom';

defineOptions({ name: 'ButtonIcon' });

interface Props {
  /** Icon name */
  icon?: string;
  /** Tooltip content */
  tooltipContent?: string;
  /** Tooltip placement */
  tooltipPlacement?: PopoverPlacement;
  /** Z-index for tooltip */
  zIndex?: number;
  /** Loading state */
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  tooltipContent: '',
  tooltipPlacement: 'bottom',
  zIndex: 98,
  loading: false,
  icon: '' // 添加默认值
});

interface Emits {
  (e: 'click'): void;
}

const emit = defineEmits<Emits>();

const showTooltip = computed(() => Boolean(props.tooltipContent));

function handleClick() {
  if (!props.loading) {
    emit('click');
  }
}
</script>

<template>
  <NTooltip
    v-if="showTooltip"
    :placement="tooltipPlacement"
    :z-index="zIndex"
    :disabled="loading"
  >
    <template #trigger>
      <NButton
        quaternary
        :disabled="loading"
        @click="handleClick"
      >
        <SvgIcon :icon="icon || ''" :class="{ 'animate-spin': loading }" />
      </NButton>
    </template>
    {{ tooltipContent }}
  </NTooltip>
  
  <NButton
    v-else
    quaternary
    :disabled="loading"
    @click="handleClick"
  >
    <SvgIcon :icon="icon || ''" :class="{ 'animate-spin': loading }" />
  </NButton>
</template>

<style scoped></style>