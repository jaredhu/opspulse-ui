export {};

declare global {
  namespace App {
    namespace Global {
      interface Menu {
        key: string;
        title: string;
        icon?: string;
        children?: Menu[];
        hide?: boolean;
        [key: string]: any;
      }

      interface HeaderProps {
        showLogo?: boolean;
        showMenu?: boolean;
        showMenuToggler?: boolean;
        collapsed?: boolean;
        [key: string]: any;
      }

      // 添加DropdownKey类型定义
      type DropdownKey = 'closeCurrent' | 'closeOther' | 'closeLeft' | 'closeRight' | 'closeAll' | 'logout';
    }
  }

  interface Window {
    $loadingBar: import('naive-ui').LoadingBarProviderInst;
    $dialog: import('naive-ui').DialogProviderInst;
    $message: import('naive-ui').MessageProviderInst;
    $notification: import('naive-ui').NotificationProviderInst;
  }
}