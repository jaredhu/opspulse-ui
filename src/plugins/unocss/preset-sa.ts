// @unocss-include

import type { Preset } from '@unocss/core';
import type { Theme } from '@unocss/preset-uno';

export function presetAdmin(): Preset<Theme> {
  const preset: Preset<Theme> = {
    name: 'preset-admin',
    shortcuts: [
      // Flex布局快捷方式
      {
        'flex-center': 'flex justify-center items-center',
        'flex-x-center': 'flex justify-center',
        'flex-y-center': 'flex items-center',
        'flex-col': 'flex flex-col',
        'flex-col-center': 'flex-center flex-col',
        'flex-col-stretch': 'flex-col items-stretch',
        'i-flex-center': 'inline-flex justify-center items-center',
        'i-flex-x-center': 'inline-flex justify-center',
        'i-flex-y-center': 'inline-flex items-center',
        'i-flex-col': 'flex-col inline-flex',
        'i-flex-col-center': 'flex-col i-flex-center',
        'i-flex-col-stretch': 'i-flex-col items-stretch',
        'flex-1-hidden': 'flex-1 overflow-hidden'
      },
      // 定位快捷方式
      {
        'absolute-lt': 'absolute left-0 top-0',
        'absolute-lb': 'absolute left-0 bottom-0',
        'absolute-rt': 'absolute right-0 top-0',
        'absolute-rb': 'absolute right-0 bottom-0',
        'absolute-tl': 'absolute-lt',
        'absolute-tr': 'absolute-rt',
        'absolute-bl': 'absolute-lb',
        'absolute-br': 'absolute-rb',
        'absolute-center': 'absolute-lt flex-center size-full',
        'fixed-lt': 'fixed left-0 top-0',
        'fixed-lb': 'fixed left-0 bottom-0',
        'fixed-rt': 'fixed right-0 top-0',
        'fixed-rb': 'fixed right-0 bottom-0',
        'fixed-tl': 'fixed-lt',
        'fixed-tr': 'fixed-rt',
        'fixed-bl': 'fixed-lb',
        'fixed-br': 'fixed-rb',
        'fixed-center': 'fixed-lt flex-center size-full'
      },
      // 文本和布局快捷方式
      {
        'nowrap-hidden': 'overflow-hidden whitespace-nowrap',
        'ellipsis-text': 'nowrap-hidden text-ellipsis',
        'h-full': 'h-100%',
        'w-full': 'w-100%',
        'size-full': 'w-full h-full',
        'overflow-hidden': 'overflow-hidden',
        'overflow-y-auto': 'overflow-y-auto',
        'overflow-x-hidden': 'overflow-x-hidden',
        'shadow-header': 'shadow-[0_1px_2px_rgba(0,21,41,0.05)]',
        'shadow-sider': 'shadow-[2px_0_8px_0_rgba(29,35,41,0.05)]',
        'shadow-tab': 'shadow-[0_1px_2px_rgba(0,21,41,0.05)]',
        'transition-300': 'transition-all duration-300 ease',
        'transition-all-300': 'transition-all duration-300 ease',
        'items-center': 'items-center',
        'justify-end': 'justify-end',
        'justify-center': 'justify-center',
        'relative': 'relative',
        'absolute': 'absolute',
        'top-0': 'top-0',
        'left-0': 'left-0',
        'bottom-0': 'bottom-0',
        'right-0': 'right-0'
      }
    ],
    rules: [
    ]
  };

  return preset;
}

export default presetAdmin;