<script setup lang="ts">
import { NLayout } from 'naive-ui';

interface Props {
  hasSider?: boolean;
}

withDefaults(defineProps<Props>(), {
  hasSider: false
});

defineOptions({
  name: 'AppLayout'
});
</script>

<template>
  <NLayout :style="{ height: '100vh' }" :has-sider="hasSider">
    <slot name="sider" />
    <NLayout>
      <slot name="header" />
      <slot name="tab" />
      <slot name="content" />
      <slot name="footer" />
    </NLayout>
  </NLayout>
</template>

<style scoped></style>
