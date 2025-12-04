import { inject, provide, reactive } from 'vue';
import type { InjectionKey } from 'vue';

interface ContextOptions {
  strict?: boolean;
  defaultValue?: any;
}

export function createContext<T extends object>(key: string, defaultValue?: T) {
  const injectionKey: InjectionKey<T> = Symbol(key);
  
  const useProvide = (value: T) => {
    provide(injectionKey, value);
    return value;
  };
  
  const useInject = (options: ContextOptions = {}): T => {
    const { strict = true, defaultValue: defaultVal } = options;
    const value = inject(injectionKey, defaultVal !== undefined ? defaultVal : defaultValue);
    
    if (strict && value === undefined) {
      throw new Error(`Injection "${key}" not found`);
    }
    
    return value as T;
  };
  
  return {
    useProvide,
    useInject,
    injectionKey
  };
}

export function useContext<T extends object>(key: string, useSetup: () => T) {
  const { useProvide, useInject } = createContext<T>(key);
  
  const setupStore = () => {
    const store = useSetup();
    const reactiveStore = reactive(store) as T;
    useProvide(reactiveStore);
    return reactiveStore;
  };
  
  const useStore = () => {
    return useInject();
  };
  
  return {
    setupStore,
    useStore
  };
}