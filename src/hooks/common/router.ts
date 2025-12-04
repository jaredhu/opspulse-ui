import { useRouter } from 'vue-router';
import type { LocationQueryRaw, RouteParamsRaw } from 'vue-router';

/**
 * Router push hook
 */
export function useRouterPush() {
  const router = useRouter();

  /**
   * Push to specified route by name
   * @param name Route name
   * @param query Query parameters
   * @param params Route parameters
   */
  function routerPushByName(
    name: string,
    query: LocationQueryRaw = {},
    params: RouteParamsRaw = {}
  ) {
    console.log('路由跳转:', { name, query, params });
    router.push({ name, query, params });
  }

  /**
   * Push to specified route by key
   * @param key Route key
   */
  function routerPushByKey(key: string) {
    console.log('通过key跳转路由:', key);
    router.push({ name: key });
  }

  /**
   * Replace current route
   * @param name Route name
   * @param query Query parameters
   * @param params Route parameters
   */
  function routerReplaceByName(
    name: string,
    query: LocationQueryRaw = {},
    params: RouteParamsRaw = {}
  ) {
    router.replace({ name, query, params });
  }

  /**
   * Go back
   */
  function routerBack() {
    router.back();
  }

  /**
   * Go forward
   */
  function routerForward() {
    router.forward();
  }

  return {
    routerPushByName,
    routerPushByKey,
    routerReplaceByName,
    routerBack,
    routerForward
  };
}