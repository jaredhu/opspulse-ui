<template>
  <NButton v-if="!isLogin" quaternary @click="isLogin = true">
    {{ $t('nav.loginOrRegister') }}
  </NButton>
  <NDropdown v-else placement="bottom" trigger="click" :options="options" @select="handleDropdown">
    <ButtonIcon class="flex items-center flex-shrink-0">
      <!-- 使用本地SVG图标 -->
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="text-icon-large">
        <path d="M12 2a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm9 11v-1a7 7 0 0 0-7-7h-4a7 7 0 0 0-7 7v1h2v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1z"/>
      </svg>
      <span class="text-16px font-medium ml-2 flex-shrink-0">{{ userInfo.userName }}</span>
    </ButtonIcon>
  </NDropdown>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAppStore } from '../../../stores/modules/app';
import { $t } from '../../../i18n';
import { NDropdown, NButton } from 'naive-ui';
import { ButtonIcon } from '../../../components/common';
import type { DropdownMixedOption } from 'naive-ui/es/dropdown/src/interface';

defineOptions({
  name: 'UserAvatarLocal'
});

const appStore = useAppStore();

// 模拟用户信息
const isLogin = ref(true);
const userInfo = ref({
  userName: 'Admin'
});

type DropdownKey = 'logout';

const options: DropdownMixedOption[] = [
  {
    label: $t('nav.logout'),
    key: 'logout'
  }
];

function handleDropdown(key: DropdownKey) {
  if (key === 'logout') {
    // 简化的退出逻辑
    isLogin.value = false;
    userInfo.value.userName = '';
  }
}
</script>

<style scoped></style>