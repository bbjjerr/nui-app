"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _component_Button = common_vendor.resolveComponent("Button");
  _component_Button();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const handle = () => {
      common_vendor.index.__f__("log", "at pages/index/index.vue:13", "按钮被点击了");
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(handle),
        b: common_vendor.o(handle),
        c: common_vendor.p({
          type: "primary"
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
