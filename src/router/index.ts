// import "@/utils/sso";
import Cookies from "js-cookie";
import { ElMessage } from "element-plus";
import NProgress from "@/utils/progress";
import { buildHierarchyTree } from "@/utils/tree";
import remainingRouter from "./modules/remaining";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { cloneDeep } from "@pureadmin/utils";
import {
  ascending,
  initRouter,
  isOneOfArray,
  getHistoryMode,
  handleAliveRoute,
  formatTwoStageRoutes,
  formatFlatteningRoutes
} from "./utils";
import { type Router, type RouteRecordRaw, type RouteComponent, createRouter } from "vue-router";
import { getToken, setToken, removeToken, multipleTabsKey, getUserInfo } from "@/utils/auth";
import { smartPreload } from "@/utils/preload";

/** 自动导入全部静态路由，无需再手动引入！匹配 src/router/modules 目录（任何嵌套级别）中具有 .ts 扩展名的所有文件，除了 remaining.ts 文件
 * 如何匹配所有文件请看：https://github.com/mrmlnc/fast-glob#basic-syntax
 * 如何排除文件请看：https://cn.vitejs.dev/guide/features.html#negative-patterns
 */
const modules: Record<string, any> = import.meta.glob(
  ["./modules/**/*.ts", "!./modules/**/remaining.ts"],
  {
    eager: true
  }
);

/** 原始静态路由（未做任何处理） */
const routes = [];
Object.keys(modules).forEach(key => {
  routes.push(modules[key].default);
});

/** 导出处理后的静态路由（三级及以上的路由全部拍成二级） */
export const constantRoutes: Array<RouteRecordRaw> = formatTwoStageRoutes(
  formatFlatteningRoutes(buildHierarchyTree(ascending(routes.flat(Infinity))))
);

/** 初始的静态路由，用于退出登录时重置路由 */
const initConstantRoutes: Array<RouteRecordRaw> = cloneDeep(constantRoutes);

/** 用于渲染菜单，保持原始层级 */
export const constantMenus: Array<RouteComponent> = ascending(routes.flat(Infinity)).concat(
  ...remainingRouter
);

/** 不参与菜单的路由 */
export const remainingPaths = Object.keys(remainingRouter).map(v => {
  return remainingRouter[v].path;
});

/** 创建路由实例 */
export const router: Router = createRouter({
  history: getHistoryMode(import.meta.env.VITE_ROUTER_HISTORY),
  routes: constantRoutes.concat(...(remainingRouter as any)),
  strict: true,
  scrollBehavior(to, from, savedPosition) {
    return new Promise(resolve => {
      if (savedPosition) {
        return savedPosition;
      } else {
        if (from.meta.saveSrollTop) {
          const top: number = document.documentElement.scrollTop || document.body.scrollTop;
          resolve({ left: 0, top });
        }
      }
    });
  }
});

/** 重置路由 */
export function resetRouter() {
  router.clearRoutes();
  for (const route of initConstantRoutes.concat(...(remainingRouter as any))) {
    router.addRoute(route);
  }
  router.options.routes = formatTwoStageRoutes(
    formatFlatteningRoutes(buildHierarchyTree(ascending(routes.flat(Infinity))))
  );
  usePermissionStoreHook().clearAllCachePage();
}

/** 路由白名单 - 对齐 RuoYi-Vue3 */
const whiteList = ["/login", "/register", "/401", "/noRole", "/userNotExist"];

const { VITE_HIDE_HOME } = import.meta.env;

/** SSO 环境变量 */
const ssoRedirectUrl = import.meta.env.VITE_SSO_REDIRECT_URL || "";
const ssoServiceUrl = import.meta.env.VITE_SSO_SERVICE_URL || "";
const mcpLogin = import.meta.env.VITE_MCP_LOGIN || "";

/**
 * 构建 SSO 登录跳转 URL
 * 对齐成功案例的实现逻辑
 *
 * 注意：这里使用两个 '?' 是正确的
 * - 第一个 '?' 用于 SSO 登录页的参数分隔
 * - 第二个 '?' 用于 service URL 的参数分隔
 *
 * encodeURIComponent 编码整个键值对，URL 解码后后端能正确接收参数
 */
function buildSsoUrl(): string {
  let hrefUrl = mcpLogin + "?service=" + ssoServiceUrl;
  hrefUrl =
    hrefUrl +
    "?" +
    encodeURIComponent("redirect_url=" + ssoRedirectUrl) +
    "&" +
    encodeURIComponent("service_url=" + ssoServiceUrl);
  return hrefUrl;
}

router.beforeEach(async (to: ToRouteType, _from, next) => {
  // Step 1: 处理 SSO 回跳 - URL 带 token 参数时
  const params = to.query;
  const ssoToken =
    (typeof params.token === "string" ? params.token : "") ||
    new URLSearchParams(window.location.search).get("token") ||
    "";
  if (ssoToken) {
    console.log("[SSO] 接收到 token，开始处理");
    // 将 token 写入 Cookie
    setToken(ssoToken);
    console.log("[SSO] Token 已保存到 Cookie");

    // 获取目标菜单路径
    const targetMenuStore = localStorage.getItem("targetMenu");
    let targetPath;
    if (targetMenuStore && targetMenuStore !== "/") {
      targetPath = targetMenuStore; // 例如：/index 或 /dashboard
    } else {
      targetPath = "/index";
    }
    console.log("[SSO] 准备跳转到:", targetPath);

    // 使用 location.href 完整跳转，彻底清除 token 参数
    // 对于 Hash 路由，格式是：基础URL + # + 路径
    const redirectUrl = ssoRedirectUrl + "#" + targetPath;
    console.log("[SSO] 完整跳转 URL:", redirectUrl);
    location.href = redirectUrl;
    return;
  }

  // Step 2: 记录目标路由（用于 SSO 回跳后恢复）
  if (to.path && to.path !== "/index" && to.path !== "/login" && to.path !== "/") {
    localStorage.setItem("targetMenu", to.path);
  }

  // Step 3: 处理 keepAlive
  if (to.meta?.keepAlive) {
    handleAliveRoute(to, "add");
    // 页面整体刷新和点击标签页刷新
    if (_from.name === undefined || _from.name === "Redirect") {
      handleAliveRoute(to);
    }
  }

  const token = getToken();
  const userInfo = getUserInfo();
  NProgress.start();

  // const externalLink = isUrl(to?.name as string);
  // if (!externalLink) {
  //   to.matched.some(item => {
  //     if (!item.meta.title) return "";
  //     const Title = getConfig().Title;
  //     if (Title) document.title = `${item.meta.title} | ${Title}`;
  //     else document.title = item.meta.title as string;
  //   });
  // }

  /** 如果已经登录并存在登录信息后不能跳转到路由白名单，而是继续保持在当前页面 */
  function toCorrectRoute() {
    whiteList.includes(to.fullPath) ? next(_from.fullPath) : next();
  }

  // Step 4: 判断登录态 - 只要有 token 就认为是"准登录"状态
  if (token && Cookies.get(multipleTabsKey)) {
    // ======== 有 Token ========

    // 检查是否需要获取用户信息或初始化路由
    // 情况1: SSO 回跳后 userInfo 为空
    // 情况2: 页面刷新后 userInfo 存在但菜单为空（需要重新验证 token 并获取路由）
    const needsInit = !userInfo || usePermissionStoreHook().wholeMenus.length === 0;

    if (needsInit && to.path !== "/login") {
      try {
        // 动态导入避免循环依赖
        const { useUserStoreHook } = await import("@/store/modules/user");
        // 获取用户信息（同时验证 token 有效性）
        await useUserStoreHook().getInfo();
        // 清除错误计数
        sessionStorage.removeItem("__auth_error_count__");
        // 获取动态路由
        await initRouter();
        // 重新导航到目标页面（此时路由已经添加完成）
        next({ ...to, replace: true });
        return;
      } catch {
        // 检查是否是循环错误（防止无限跳转）
        const errorCount = parseInt(sessionStorage.getItem("__auth_error_count__") || "0");
        if (errorCount >= 3) {
          sessionStorage.removeItem("__auth_error_count__");
          removeToken();
          ElMessage.error("登录验证失败，请重新登录");
          next({ path: "/login" });
          NProgress.done();
          return;
        }

        sessionStorage.setItem("__auth_error_count__", String(errorCount + 1));

        // 获取失败，清除 token 并跳转登录
        removeToken();
        if (mcpLogin && ssoServiceUrl && ssoRedirectUrl) {
          location.href = buildSsoUrl();
        } else {
          next({ path: "/login" });
        }
        NProgress.done();
        return;
      }
    }

    // 无权限跳转403页面
    if (userInfo && to.meta?.roles && !isOneOfArray(to.meta?.roles, userInfo?.roles)) {
      next({ path: "/error/403" });
      return;
    }
    // 开启隐藏首页后在浏览器地址栏手动输入首页welcome路由则跳转到404页面
    if (VITE_HIDE_HOME === "true" && to.fullPath === "/index") {
      next({ path: "/error/404" });
      return;
    }
    // if (externalLink) {
    //   // name为超链接
    //   openLink(to?.name as string);
    //   NProgress.done();
    // } else {
    //   // 智能预加载：根据当前路由预测需要加载的组件
    //   smartPreload(to.path);
    //   toCorrectRoute();
    // }
    // 智能预加载：根据当前路由预测需要加载的组件
    smartPreload(to.path);
    toCorrectRoute();
  } else {
    // ======== 未登录 ========

    if (whiteList.indexOf(to.path) !== -1) {
      // 在免登录白名单，直接进入
      next();
    } else {
      // 清除可能存在的无效 token
      removeToken();

      // 如果配置了 SSO，跳转到 SSO 登录
      if (mcpLogin && ssoServiceUrl && ssoRedirectUrl) {
        location.href = buildSsoUrl();
        NProgress.done();
      } else {
        // 没有配置 SSO，跳转到内部登录页
        next({ path: "/login" });
      }
    }
  }
});

router.afterEach(() => {
  NProgress.done();
});

export default router;
