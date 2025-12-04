import { ref, provide, inject } from 'vue';
import type { Ref } from 'vue';

interface MenuContext {
  selectedKey: Ref<string>;
}

const MenuSymbol = Symbol('menu');

export function setupMenuContext() {
  const selectedKey = ref('');

  const context: MenuContext = {
    selectedKey
  };

  provide(MenuSymbol, context);

  return context;
}

export function useMenu() {
  const context = inject(MenuSymbol);
  
  if (!context) {
    throw new Error('useMenu must be used after setupMenuContext');
  }

  return context as MenuContext;
}