<template>
  <div class="tag-management-view">
    <n-tabs type="line" animated>
      <n-tab-pane name="categories" tab="标签分类">
        <TagCategoryManagement />
      </n-tab-pane>
      <n-tab-pane name="values" tab="标签值">
        <TagValueManagement />
      </n-tab-pane>
    </n-tabs>
  </div>
</template>

<script setup lang="ts">
import { NTabs, NTabPane } from 'naive-ui'
import TagCategoryManagement from '@/components/tag-management/TagCategoryManagement.vue'
import TagValueManagement from '@/components/tag-management/TagValueManagement.vue'
</script>

<style scoped>
.tag-management-view {
  height: 100%;
  padding: 16px;
}
</style>