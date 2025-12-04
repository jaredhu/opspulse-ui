<template>
  <n-page-header :title="title" :subtitle="description">
    <template #avatar v-if="icon">
      <n-avatar>
        <n-icon :component="icon" :size="20" />
      </n-avatar>
    </template>

    <template #extra>
      <slot name="extra" />
    </template>

    <template #header v-if="showBreadcrumb && breadcrumbs.length > 0">
      <n-breadcrumb>
        <n-breadcrumb-item
          v-for="(item, index) in breadcrumbs"
          :key="index"
          :clickable="!!item.to"
          @click="item.to && $router.push(item.to)"
        >
          <n-icon v-if="item.icon" :component="item.icon" style="margin-right: 4px;" />
          {{ item.label }}
        </n-breadcrumb-item>
      </n-breadcrumb>
    </template>
  </n-page-header>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import { NPageHeader, NBreadcrumb, NBreadcrumbItem, NIcon, NAvatar } from 'naive-ui'

interface BreadcrumbItem {
  label: string
  to?: RouteLocationRaw
  icon?: Component
}

interface Props {
  title: string
  description?: string
  icon?: Component
  breadcrumbs?: BreadcrumbItem[]
  showBreadcrumb?: boolean
}

const {
  title,
  description,
  icon,
  breadcrumbs = [],
  showBreadcrumb = true
} = defineProps<Props>()
</script>
