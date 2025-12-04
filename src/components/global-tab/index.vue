<script setup lang="ts">
import { nextTick, reactive, ref, watch, onMounted } from 'vue';
import { NScrollbar } from 'naive-ui';

interface Props {
  /** Layout mode */
  layoutMode?: 'side' | 'top';
}

const props = defineProps<Props>();
import { useRoute } from 'vue-router';
import { useElementBounding } from '@vueuse/core';
import { SvgIcon } from '@/components/custom';
import { useAppStore } from '@/stores/modules/app';
import { useThemeStore } from '@/stores/modules/theme';
import { useTabStore } from '@/stores/modules/tab/index';
import { useI18n } from 'vue-i18n';
import { isPC } from '@/utils/agent.ts';
import ContextMenu from './context-menu.vue';
import type { Tab } from '@/stores/modules/tab/index';

defineOptions({
  name: 'GlobalTab'
});

const route = useRoute();
const appStore = useAppStore();
const themeStore = useThemeStore();
const tabStore = useTabStore();
const { locale, t } = useI18n();

const scrollWrapper = ref<HTMLElement>();
const { width: scrollWrapperWidth, left: scrollWrapperLeft } = useElementBounding(scrollWrapper);
const tabRef = ref<HTMLElement>();
const isPCFlag = isPC();

const TAB_DATA_ID = 'data-tab-id';

type TabNamedNodeMap = NamedNodeMap & {
  [TAB_DATA_ID]: Attr;
};

// 滚动到指定Tab使其完全可见
function scrollToTab(tabElement: HTMLElement) {
  const scrollContainer = tabElement.parentElement?.parentElement;
  if (!scrollContainer) return;

  const containerRect = scrollContainer.getBoundingClientRect();
  const tabRect = tabElement.getBoundingClientRect();

  // 如果Tab在可视区域左侧不可见
  if (tabRect.left < containerRect.left) {
    const scrollLeft = scrollContainer.scrollLeft - (containerRect.left - tabRect.left) + 10;
    scrollContainer.scrollTo({
      left: scrollLeft,
      behavior: 'smooth'
    });
  }
  // 如果Tab在可视区域右侧不可见
  else if (tabRect.right > containerRect.right) {
    const scrollLeft = scrollContainer.scrollLeft + (tabRect.right - containerRect.right) + 10;
    scrollContainer.scrollTo({
      left: scrollLeft,
      behavior: 'smooth'
    });
  }
}

async function scrollToActiveTab() {
  await nextTick();
  if (!tabRef.value) return;

  const { children } = tabRef.value;

  for (let i = 0; i < children.length; i += 1) {
    const child = children[i];

    const { value: tabId } = (child.attributes as TabNamedNodeMap)[TAB_DATA_ID];

    if (tabId === tabStore.activeTabId) {
      scrollToTab(child as HTMLElement);
      break;
    }
  }
}

function scrollByClientX(clientX: number) {
  const currentX = clientX - scrollWrapperLeft.value;
  const deltaX = currentX - scrollWrapperWidth.value / 2;

  // 使用原生滚动
  if (tabRef.value) {
    const scrollContainer = tabRef.value.parentElement;
    if (scrollContainer) {
      const targetScrollLeft = scrollContainer.scrollLeft + deltaX;
      scrollContainer.scrollTo({
        left: targetScrollLeft,
        behavior: 'smooth'
      });
    }
  }
}

function getContextMenuDisabledKeys(tabId: string) {
  const disabledKeys: App.Global.DropdownKey[] = [];

  if (tabStore.isTabRetain(tabId)) {
    const homeDisable: App.Global.DropdownKey[] = ['closeCurrent', 'closeLeft'];
    disabledKeys.push(...homeDisable);
  }

  return disabledKeys;
}

function handleCloseTab(tab: Tab) {
  tabStore.removeTab(tab.id);
}

async function refresh() {
  appStore.reloadPage(500);
}

interface DropdownConfig {
  visible: boolean;
  x: number;
  y: number;
  tabId: string;
}

const dropdown: DropdownConfig = reactive({
  visible: false,
  x: 0,
  y: 0,
  tabId: ''
});

function setDropdown(config: Partial<DropdownConfig>) {
  Object.assign(dropdown, config);
}

let isClickContextMenu = false;

function handleDropdownVisible(visible: boolean | undefined) {
  if (!isClickContextMenu) {
    setDropdown({ visible });
  }
}

async function handleContextMenu(e: MouseEvent, tabId: string) {
  e.preventDefault();

  const { clientX, clientY } = e;

  isClickContextMenu = true;

  const DURATION = dropdown.visible ? 150 : 0;

  setDropdown({ visible: false });

  setTimeout(() => {
    setDropdown({
      visible: true,
      x: clientX,
      y: clientY,
      tabId
    });
    isClickContextMenu = false;
  }, DURATION);
}

// 处理Tab点击事件
function handleTabClick(tab: Tab) {
  tabStore.switchRouteByTab(tab);

  // 确保点击的Tab完全可见
  nextTick(() => {
    if (tabRef.value) {
      const { children } = tabRef.value;
      for (let i = 0; i < children.length; i += 1) {
        const child = children[i];
        const { value: tabId } = (child.attributes as TabNamedNodeMap)[TAB_DATA_ID];

        if (tabId === tab.id) {
          scrollToTab(child as HTMLElement);
          break;
        }
      }
    }
  });
}

function init() {
  // 确保在路由完全初始化后再添加标签页
  nextTick(() => {
    tabStore.initTabStore(route);
  });
}

function removeFocus() {
  (document.activeElement as HTMLElement)?.blur();
}

// watch
watch(
  () => route.fullPath,
  () => {
    tabStore.addTab(route);
  }
);
watch(
  () => tabStore.activeTabId,
  () => {
    scrollToActiveTab();
  }
);

// 监听语言变化，更新标签页
watch(
  () => locale.value,
  (newLocale, oldLocale) => {
    console.log('语言变化监听:', oldLocale, '->', newLocale);
    tabStore.updateTabsByLocale();
  }
);

// 监听标签页变化
watch(
  () => tabStore.tabs,
  (newTabs) => {
    console.log('标签页变化:', newTabs);
  },
  { deep: true }
);

// 在组件挂载时初始化
onMounted(() => {
  console.log('GlobalTab组件挂载，当前标签页:', tabStore.tabs);
  // 确保在下一个tick中初始化，以确保路由已准备好
  setTimeout(() => {
    init();
  }, 100);
});
</script>

<template>
  <!-- 移除未定义的DarkModeContainer组件 -->
  <div class="size-full flex items-end px-16px shadow-tab">
    <div ref="scrollWrapper" class="tab-scrollbar h-full flex-1-hidden overflow-x-hidden">
        <div
          ref="tabRef"
          class="h-full flex pr-18px"
          :class="[themeStore.tab.mode === 'chrome' ? 'items-end' : 'items-center gap-12px']"
        >
          <PageTab
            v-for="tab in tabStore.tabs"
            :key="tab.id"
            :[TAB_DATA_ID]="tab.id"
            :mode="themeStore.tab.mode"
            :dark-mode="themeStore.darkMode"
            :active="tab.id === tabStore.activeTabId"
            :active-color="themeStore.themeColor"
            :closable="!tabStore.isTabRetain(tab.id)"
            @pointerdown="handleTabClick(tab)"
            @close="handleCloseTab(tab)"
            @contextmenu="handleContextMenu($event, tab.id)"
          >
            <template #prefix>
              <div v-if="tab.icon || tab.localIcon">
                <SvgIcon :icon="tab.icon" :local-icon="tab.localIcon" class="inline-block align-text-bottom text-16px" />
              </div>
            </template>
            <div class="max-w-240px ellipsis-text">{{ tab.label }}</div>
          </PageTab>
        </div>
    </div>
    <ReloadButton :loading="!appStore.reloadFlag" @click="refresh" />
    <FullScreen :full="appStore.fullContent" @click="appStore.toggleFullContent" />
  </div>
  <ContextMenu
    :visible="dropdown.visible"
    :tab-id="dropdown.tabId"
    :disabled-keys="getContextMenuDisabledKeys(dropdown.tabId)"
    :x="dropdown.x"
    :y="dropdown.y"
    @update:visible="handleDropdownVisible"
  />
</template>

<style scoped>
.tab-scrollbar {
  /* 确保容器可横向滚动 */
  overflow: hidden;
}

/* 隐藏滚动条（跨浏览器） */
.no-scrollbar {
  -ms-overflow-style: none;  /* IE/Edge */
  scrollbar-width: none;     /* Firefox */
}
.no-scrollbar::-webkit-scrollbar {
  display: none;             /* Chrome/Safari */
}

/* 确保 FullScreen 按钮不会贴到屏幕边缘 */
.size-full.flex.items-end.px-16px.shadow-tab {
  display: flex;
  align-items: flex-end;
  padding-left: 16px;
  padding-right: 16px;
}

/* 确保按钮之间有间距 */
.size-full.flex.items-end.px-16px.shadow-tab > *:not(:first-child) {
  margin-left: 8px;
}

.size-full.flex.items-end.px-16px.shadow-tab > *:last-child {
  margin-right: 16px;
}

/* 确保容器高度正确 */
.h-full.flex-1-hidden.overflow-x-hidden {
  height: 100%;
  flex: 1;
  overflow-x: hidden;
}
</style>
