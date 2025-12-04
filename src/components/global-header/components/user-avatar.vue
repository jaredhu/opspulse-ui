<script setup lang="ts">
import { ref } from 'vue';
import { useAppStore } from '../../../stores/modules/app';
import { $t } from '../../../i18n';
import { NDropdown, NButton } from 'naive-ui';
import { ButtonIcon } from '../../../components/common';
import { SvgIcon } from '../../../components/custom';

defineOptions({
  name: 'UserAvatar'
});

const appStore = useAppStore();

// 模拟用户信息
const isLogin = ref(true);
const userInfo = ref({
  userName: 'Admin'
});

type DropdownKey = 'logout';

type DropdownOption = {
  key: DropdownKey;
  label: string;
};

const options: DropdownOption[] = [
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

<template>
  <NButton v-if="!isLogin" quaternary @click="isLogin = true">
    {{ $t('nav.loginOrRegister') }}
  </NButton>
  <NDropdown v-else placement="bottom" trigger="click" :options="options" @select="handleDropdown">
    <ButtonIcon class="flex items-center flex-shrink-0">
      <SvgIcon icon="ion:person-circle-outline" class="text-icon-large" />
      <span class="text-16px font-medium ml-2 flex-shrink-0">{{ userInfo.userName }}</span>
    </ButtonIcon>
  </NDropdown>
</template>

<style scoped></style>
