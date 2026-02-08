// 告诉 TS：遇到 .vue 结尾的文件，请把它当成一个 Vue 组件处理
declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// 支持 uni-app 条件编译
declare const __VUE2__: boolean;
declare const __VUE3__: boolean;
