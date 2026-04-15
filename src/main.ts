import "virtual:uno.css";
import App from "./App.vue";
import router from "./router";
import { setupStore } from "@/store";
import { getPlatformConfig } from "./config";
import { MotionPlugin } from "@vueuse/motion";
import { createApp, type Directive } from "vue";
import { useVxeTable } from "@/plugins/vxeTable";

import { useElementPlus } from "@/plugins/elementPlus";
// 导入公共样式
import { injectResponsiveStorage } from "@/utils/responsive";

import "element-plus/dist/index.css";
import "@/style/element-variarbles.scss";
import "./rem";
import "./style/index.scss";

const app = createApp(App);

// 自定义指令
import * as directives from "@/directives";
Object.keys(directives).forEach(key => {
  app.directive(key, (directives as { [key: string]: Directive })[key]);
});

// 全局注册@iconify/vue图标库
import { IconifyIconOffline, IconifyIconOnline, FontIcon } from "./components/ReIcon";
app.component("IconifyIconOffline", IconifyIconOffline);
app.component("IconifyIconOnline", IconifyIconOnline);
app.component("FontIcon", FontIcon);

// 全局注册按钮级别权限组件
import { Auth } from "@/components/ReAuth";
import { Perms } from "@/components/RePerms";
app.component("Auth", Auth);
app.component("Perms", Perms);

// 全局注册vue-tippy
import "tippy.js/dist/tippy.css";
import "tippy.js/themes/light.css";
import VueTippy from "vue-tippy";
app.use(VueTippy, { directive: "tippy", component: "tippy" }); // => v-tippy <tippy/>

// 性能优化：异步初始化应用
getPlatformConfig(app).then(async config => {
  setupStore(app);
  app.use(router);

  // 预加载关键路由
  await router.isReady();

  injectResponsiveStorage(app, config);
  app.use(MotionPlugin).use(useElementPlus).use(useVxeTable);

  // 使用 requestIdleCallback 在浏览器空闲时挂载应用
  if ("requestIdleCallback" in window) {
    requestIdleCallback(() => {
      app.mount("#app");
    });
  } else {
    // 降级处理
    setTimeout(() => {
      app.mount("#app");
    }, 0);
  }
});
