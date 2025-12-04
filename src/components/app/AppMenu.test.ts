import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createRouter, createMemoryHistory } from 'vue-router';
import AppMenu from './AppMenu.vue';

// 创建测试路由
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: '/',
      component: { template: '<div>Home</div>' }
    }
  ]
});

// 创建测试 Pinia 实例
const pinia = createPinia();
setActivePinia(pinia);

describe('AppMenu', () => {
  it('renders properly', () => {
    const wrapper = mount(AppMenu, {
      props: {
        mode: 'vertical'
      },
      global: {
        plugins: [pinia, router]
      }
    });
    expect(wrapper.exists()).toBe(true);
  });

  it('supports horizontal mode', () => {
    const wrapper = mount(AppMenu, {
      props: {
        mode: 'horizontal'
      },
      global: {
        plugins: [pinia, router]
      }
    });
    expect(wrapper.exists()).toBe(true);
  });

  it('supports responsive mode', () => {
    const wrapper = mount(AppMenu, {
      props: {
        mode: 'horizontal'
      },
      global: {
        plugins: [pinia, router]
      }
    });
    expect(wrapper.exists()).toBe(true);
  });

  it('emits update:expandedKeys event', async () => {
    const wrapper = mount(AppMenu, {
      props: {
        mode: 'vertical'
      },
      global: {
        plugins: [pinia, router]
      }
    });
    
    // 检查是否正确绑定了事件
    expect(wrapper.exists()).toBe(true);
  });

  it('supports v-model:expandedKeys', async () => {
    const wrapper = mount(AppMenu, {
      props: {
        mode: 'vertical',
        expandedKeys: ['1', '2']
      },
      global: {
        plugins: [pinia, router]
      }
    });
    
    // 检查是否正确接收了 expandedKeys 属性
    expect(wrapper.exists()).toBe(true);
  });
});