// uni-app TypeScript 类型声明
/// <reference types="@dcloudio/types" />

// 为 Vue 2 提供类型支持
declare module "vue" {
  import Vue from "vue/types/vue";
  export default Vue;
  export * from "vue/types/vue";
}

// 扩展全局类型
declare global {
  const uni: any;
  const wx: any;
  const getCurrentPages: () => any[];
}

export {};
