<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { NModal, NInput, NInputGroup, NScrollbar, NEmpty } from 'naive-ui';
import { ButtonIcon } from '@/components/common';
import useBoolean from '@/hooks/use-boolean';
import { useRouteStore } from '@/stores/modules/route';
import SvgIcon from '@/components/custom/SvgIcon.vue';

const { t } = useI18n();
const router = useRouter();
const routeStore = useRouteStore();

const boolResult = useBoolean();
const show = boolResult.bool;
const { toggle, setFalse } = boolResult;

const keyword = ref('');
const searchResults = ref<any[]>([]);
const activePath = ref('');

// 监听键盘事件
watch(show, (newVal) => {
  if (newVal) {
    setTimeout(() => {
      document.addEventListener('keydown', handleKeydown);
    }, 100);
  } else {
    document.removeEventListener('keydown', handleKeydown);
    keyword.value = '';
    searchResults.value = [];
    activePath.value = '';
  }
});

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    setFalse();
    return;
  }

  if (searchResults.value.length === 0) return;

  const currentIndex = searchResults.value.findIndex(item => item.path === activePath.value);
  
  if (event.key === 'ArrowUp') {
    event.preventDefault();
    const prevIndex = currentIndex <= 0 ? searchResults.value.length - 1 : currentIndex - 1;
    activePath.value = searchResults.value[prevIndex].path || '';
  } else if (event.key === 'ArrowDown') {
    event.preventDefault();
    const nextIndex = currentIndex >= searchResults.value.length - 1 ? 0 : currentIndex + 1;
    activePath.value = searchResults.value[nextIndex].path || '';
  } else if (event.key === 'Enter' && activePath.value) {
    event.preventDefault();
    handleSelect(activePath.value);
  }
}

function handleSearch() {
  if (!keyword.value.trim()) {
    searchResults.value = [];
    activePath.value = '';
    return;
  }

  // 过滤路由数据 - 简化处理
  const menus = routeStore.menus as any[];
  const results = menus.filter(menu => {
    // 简单检查菜单项是否有label属性
    if (menu.label && typeof menu.label === 'function') {
      try {
        const label = menu.label();
        return label && label.toLowerCase().includes(keyword.value.toLowerCase());
      } catch (e) {
        return false;
      }
    }
    return false;
  });
  
  searchResults.value = results;
  
  // 设置默认激活项
  if (results.length > 0) {
    activePath.value = results[0].path || '';
  } else {
    activePath.value = '';
  }
}

function handleSelect(path: string) {
  if (path) {
    router.push(path);
    setFalse();
  }
}
</script>

<template>
  <div @click="toggle" class="flex-shrink-0">
    <ButtonIcon 
      icon="ion:search-outline" 
      :tooltip-content="t('common.search')" 
    />
  </div>
  
  <NModal
    v-model:show="show"
    preset="card"
    :title="t('common.search')"
    class="w-630px"
    style="max-width: 90vw;"
  >
    <NInputGroup>
      <NInput 
        v-model:value="keyword" 
        clearable 
        :placeholder="t('common.keywordSearch')" 
        @input="handleSearch"
      >
        <template #prefix>
          <ButtonIcon icon="ion:search-outline" />
        </template>
      </NInput>
    </NInputGroup>

    <div class="mt-20px">
      <NEmpty v-if="searchResults.length === 0" :description="t('common.noData')" />
      <NScrollbar v-else style="max-height: 400px;">
        <div class="pb-12px">
          <template v-for="item in searchResults" :key="item.path">
            <div
              class="mt-8px h-56px flex-y-center justify-between rounded-4px bg-#e5e7eb px-14px dark:bg-dark overflow-hidden"
              :class="{ 'bg-primary text-white': item.path === activePath }"
              @click="handleSelect(item.path || '')"
              @mouseenter="activePath = item.path || ''"
            >
              <span class="ml-5px flex-1 overflow-hidden text-ellipsis whitespace-nowrap">
                {{ item.name }}
              </span>
              <span v-if="item.path === activePath" class="icon mr-3px p-2px text-20px">
                Enter
              </span>
            </div>
          </template>
        </div>
      </NScrollbar>
    </div>
    
    <template #footer>
      <div class="h-44px flex-y-center gap-14px px-24px">
        <span class="flex-y-center">
          <span class="operate-shadow operate-item">Enter</span>
          <span>{{ t('common.confirm') }}</span>
        </span>
        <span class="flex-y-center">
          <span class="operate-shadow operate-item">↑</span>
          <span class="operate-shadow operate-item">↓</span>
          <span>{{ t('common.switch') }}</span>
        </span>
        <span class="flex-y-center">
          <span class="operate-shadow operate-item">Esc</span>
          <span>{{ t('common.close') }}</span>
        </span>
      </div>
    </template>
  </NModal>
</template>

<style scoped>
/* 移除了重复的样式类，使用Naive UI或UnoCSS提供的工具类 */
.operate-shadow {
  box-shadow:
    inset 0 -2px #cdcde6,
    inset 0 0 1px 1px #fff,
    0 1px 2px 1px #1e235a66;
}

.operate-item {
  margin-right: 6px;
  padding: 2px;
  font-size: 12px;
  margin-left: 6px;
}
</style>