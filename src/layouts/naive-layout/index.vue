<script setup lang="ts">
import {computed, defineAsyncComponent, provide} from 'vue';
import {
  NLayout,
  NLayoutHeader,
  NLayoutSider,
  NLayoutContent,
  NLayoutFooter
} from 'naive-ui';
import {useAppStore} from '@/stores/modules/app';
import {useThemeStore} from '@/stores/modules/theme';
import GlobalHeader from '@/components/global-header/index.vue';
import GlobalSider from '@/components/global-sider/index.vue';
import GlobalContent from '@/components/global-content/index.vue';
import GlobalFooter from '@/components/global-footer/index.vue';
import GlobalTab from '@/components/global-tab/index.vue';
import GlobalMenu from '@/components/global-menu/index.vue';
import ThemeDrawer from '@/components/theme-drawer/index.vue';

defineOptions({
  name: 'NaiveLayout'
});

const appStore = useAppStore();
const themeStore = useThemeStore();

// 布局模式计算
const layoutMode = computed(() => {
  // 在移动端时强制使用vertical模式
  if (appStore.isMobile) {
    return 'vertical';
  }

  // 只支持 vertical 和 horizontal 两种模式
  return themeStore.layout.mode === 'vertical' ? 'vertical' : 'horizontal';
});

// 提供布局模式给子组件使用
provide('layoutMode', layoutMode.value === 'vertical' ? 'side' : 'top');

// Header 属性配置
const headerProps = computed(() => {
  const mode = layoutMode.value;

  const headerPropsConfig: Record<'vertical' | 'horizontal', App.Global.HeaderProps> = {
    vertical: {
      showLogo: false,
      showMenu: false,
      showMenuToggler: true,
      collapsed: appStore.siderCollapse
    },
    horizontal: {
      showLogo: true,
      showMenu: true,
      showMenuToggler: false,
      collapsed: false
    }
  };

  return headerPropsConfig[mode];
});

// 侧边栏可见性
const siderVisible = computed(() => themeStore.layout.mode !== 'horizontal' && !appStore.fullContent);

// 计算是否显示标签页
const showTab = computed(() => themeStore.tab.visible);

// 计算是否显示页脚
const showFooter = computed(() => themeStore.footer.visible && !appStore.fullContent);

// 计算布局样式
const layoutStyle = computed(() => {
  return {
    height: '100vh'
  };
});
</script>

<template>
  <NLayout :style="layoutStyle" has-sider>
    <!-- 侧边栏 -->
    <GlobalSider v-if="siderVisible" :collapsed="appStore.siderCollapse">
      <template #menu>
        <GlobalMenu v-if="layoutMode === 'vertical'"/>
      </template>
    </GlobalSider>

    <!-- 主体区域 -->
    <NLayout>
      <!-- 头部 -->
      <NLayoutHeader v-if="!appStore.fullContent"
        :style="{ height: themeStore.header.height + 'px' }"
      >
        <GlobalHeader v-bind="headerProps">
          <template #menu>
            <GlobalMenu v-if="layoutMode === 'horizontal'"/>
          </template>
        </GlobalHeader>
      </NLayoutHeader>

      <!-- 标签页 -->
      <NLayoutContent
        v-if="showTab"
        :style="{ height: themeStore.tab.height + 'px' }"
      >
        <GlobalTab :layout-mode="layoutMode === 'vertical' ? 'side' : 'top'"/>
      </NLayoutContent>

      <!-- 内容区域 -->
      <NLayoutContent
        :native-scrollbar="false"
        :style="{
          height: `calc(100% - ${themeStore.header.height + (showTab ? themeStore.tab.height : 0) + (showFooter ? themeStore.footer.height : 0)}px)`
        }"
      >
        <GlobalContent/>
      </NLayoutContent>

      <!-- 页脚 -->
      <NLayoutFooter
        v-if="showFooter"
        :style="{ height: themeStore.footer.height + 'px' }"
      >
        <GlobalFooter/>
      </NLayoutFooter>
    </NLayout>

    <!-- 主题配置抽屉 -->
    <ThemeDrawer/>
  </NLayout>
</template>

<style scoped>

</style>
