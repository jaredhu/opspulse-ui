<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import type { DropdownOption } from 'naive-ui';
import { $t } from '@/i18n';
import { useTabStore } from '@/stores/modules/tab';
import { useSvgIcon } from '@/hooks/common/icon';

interface Props {
  /** Dropdown visible */
  visible: boolean;
  /** Tab id */
  tabId: string;
  /** Context menu x coordinate */
  x: number;
  /** Context menu y coordinate */
  y: number;
  /** Context menu exclude keys */
  excludeKeys?: App.Global.DropdownKey[];
  /** Context menu disabled keys */
  disabledKeys?: App.Global.DropdownKey[];
}

const props = withDefaults(defineProps<Props>(), {
  excludeKeys: () => [],
  disabledKeys: () => []
});

const visible = defineModel<boolean>('visible');

const { removeTab, clearTabs } = useTabStore();
const { SvgIconVNode } = useSvgIcon();

// 简化选项 - 只保留基本功能
const options = computed(() => {
  const opts: DropdownOption[] = [
    {
      key: 'closeCurrent',
      label: $t('dropdown.closeCurrent'),
      icon: SvgIconVNode({ icon: 'ion:close-outline', fontSize: 18 })
    },
    {
      key: 'closeOther',
      label: $t('dropdown.closeOther'),
      icon: SvgIconVNode({ icon: 'ion:layers-outline', fontSize: 18 })
    },
    {
      key: 'closeAll',
      label: $t('dropdown.closeAll'),
      icon: SvgIconVNode({ icon: 'ion:list-outline', fontSize: 18 })
    }
  ];
  const { excludeKeys, disabledKeys } = props;

  const result = opts.filter(opt => !excludeKeys.includes(opt.key as App.Global.DropdownKey));

  disabledKeys.forEach(key => {
    const opt = result.find(item => item.key === key);

    if (opt) {
      opt.disabled = true;
    }
  });

  return result;
});

function hideDropdown() {
  visible.value = false;
}

// 简化操作 - 只保留基本功能
const dropdownAction: Partial<Record<App.Global.DropdownKey, () => void>> = {
  closeCurrent() {
    removeTab(props.tabId);
  },
  closeOther() {
    clearTabs([props.tabId]);
  },
  closeAll() {
    clearTabs();
  }
};

function handleDropdown(optionKey: App.Global.DropdownKey) {
  dropdownAction[optionKey]?.();
  hideDropdown();
}
</script>

<template>
  <NDropdown
    :show="visible"
    placement="bottom-start"
    trigger="manual"
    :x="x"
    :y="y"
    :options="options"
    @clickoutside="hideDropdown"
    @select="handleDropdown"
  />
</template>

<style scoped></style>