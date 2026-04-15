import {
  type RouterHistory,
  type RouteRecordRaw,
  type RouteComponent,
  createWebHistory,
  createWebHashHistory
} from "vue-router";
import { router } from "./index";
import { isProxy, toRaw } from "vue";
import { useTimeoutFn } from "@vueuse/core";
import {
  isString,
  cloneDeep,
  isAllEmpty,
  intersection,
  storageLocal,
  isIncludeAllChildren
} from "@pureadmin/utils";
import { getConfig } from "@/config";
import { buildHierarchyTree } from "@/utils/tree";
import { userKey, type DataInfo } from "@/utils/auth";
import type { menuType } from "@/layout/types";
import { usePermissionStoreHook } from "@/store/modules/permission";
// import staticRoutes from "@/router/static";
const IFrame = () => import("@/layout/frame.vue");
// RuoYi 风格组件映射
const Layout = () => import("@/layout/index.vue");
const ParentView = () => import("@/components/ParentView/index.vue");
const InnerLink = () => import("@/layout/frame.vue");
// https://cn.vitejs.dev/guide/features.html#glob-import
const modulesRoutes = import.meta.glob("/src/views/**/*.{vue,tsx}");

// 动态路由
import { getAsyncRoutes } from "@/api/routes";

function handRank(routeInfo: any) {
  const { name, path, parentId, meta } = routeInfo;
  return isAllEmpty(parentId)
    ? isAllEmpty(meta?.rank) || (meta?.rank === 0 && name !== "Home" && path !== "/")
      ? true
      : false
    : false;
}

/** 按照路由中meta下的rank等级升序来排序路由 */
function ascending(arr: any[]) {
  arr.forEach((v, index) => {
    // 当rank不存在时，根据顺序自动创建，首页路由永远在第一位
    if (handRank(v)) v.meta.rank = index + 2;
  });
  return arr.sort((a: { meta: { rank: number } }, b: { meta: { rank: number } }) => {
    return a?.meta.rank - b?.meta.rank;
  });
}

/** 过滤meta中showLink为false的菜单 */
function filterTree(data: RouteComponent[]) {
  const newTree = cloneDeep(data).filter(
    (v: { meta: { showLink: boolean } }) => v.meta?.showLink !== false
  );
  newTree.forEach((v: { children }) => v.children && (v.children = filterTree(v.children)));
  return newTree;
}

/** 过滤children长度为0的的目录，当目录下没有菜单时，会过滤此目录，目录没有赋予roles权限，当目录下只要有一个菜单有显示权限，那么此目录就会显示 */
function filterChildrenTree(data: RouteComponent[]) {
  const newTree = cloneDeep(data).filter((v: any) => v?.children?.length !== 0);
  newTree.forEach((v: { children }) => v.children && (v.children = filterTree(v.children)));
  return newTree;
}

/** 判断两个数组彼此是否存在相同值 */
function isOneOfArray(a: Array<string>, b: Array<string>) {
  return Array.isArray(a) && Array.isArray(b)
    ? intersection(a, b).length > 0
      ? true
      : false
    : true;
}

/** 从localStorage里取出当前登录用户的角色roles，过滤无权限的菜单 */
function filterNoPermissionTree(data: RouteComponent[]) {
  const currentRoles = storageLocal().getItem<DataInfo<number>>(userKey)?.roles ?? [];
  const newTree = cloneDeep(data).filter((v: any) => isOneOfArray(v.meta?.roles, currentRoles));
  newTree.forEach((v: any) => v.children && (v.children = filterNoPermissionTree(v.children)));
  return filterChildrenTree(newTree);
}

/** 通过指定 `key` 获取父级路径集合，默认 `key` 为 `path` */
function getParentPaths(value: string, routes: RouteRecordRaw[], key = "path") {
  // 深度遍历查找
  function dfs(routes: RouteRecordRaw[], value: string, parents: string[]) {
    for (let i = 0; i < routes.length; i++) {
      const item = routes[i];
      // 返回父级path
      if (item[key] === value) return parents;
      // children不存在或为空则不递归
      if (!item.children || !item.children.length) continue;
      // 往下查找时将当前path入栈
      parents.push(item.path);

      if (dfs(item.children, value, parents).length) return parents;
      // 深度遍历查找未找到时当前path 出栈
      parents.pop();
    }
    // 未找到时返回空数组
    return [];
  }

  return dfs(routes, value, []);
}

/** 查找对应 `path` 的路由信息 */
function findRouteByPath(path: string, routes: RouteRecordRaw[]) {
  let res = routes.find((item: { path: string }) => item.path == path);
  if (res) {
    return isProxy(res) ? toRaw(res) : res;
  } else {
    for (let i = 0; i < routes.length; i++) {
      if (routes[i].children instanceof Array && routes[i].children.length > 0) {
        res = findRouteByPath(path, routes[i].children);
        if (res) {
          return isProxy(res) ? toRaw(res) : res;
        }
      }
    }
    return null;
  }
}

function addPathMatch() {
  if (!router.hasRoute("pathMatch")) {
    router.addRoute({
      path: "/:pathMatch(.*)",
      name: "pathMatch",
      redirect: "/error/404"
    });
  }
}

/** 处理动态路由（后端返回的路由） */
function handleAsyncRoutes(routeList) {
  if (routeList.length === 0) {
    usePermissionStoreHook().handleWholeMenus(routeList);
  } else {
    // 处理后的路由
    const processedRoutes = addAsyncRoutes(routeList);

    // 遍历处理后的路由，按类型添加
    processedRoutes.forEach((route: RouteRecordRaw) => {
      // 跳过已存在的路由
      if (router.hasRoute(route.name as string)) {
        return;
      }

      // 如果是带有 Layout 组件的顶级路由，直接作为顶级路由添加
      // 这样可以保持其子路由的嵌套结构
      if (route.component === Layout || (route as any).component?.name === "Layout") {
        router.addRoute(route);
      } else {
        // 其他路由添加到根路由下
        let rootRoute = router.options.routes.find(r => r.path === "/");
        if (!rootRoute) {
          rootRoute = {
            path: "/",
            name: "Root",
            component: Layout,
            redirect: "/index",
            meta: { title: "", showLink: false },
            children: []
          };
          router.options.routes.unshift(rootRoute);
          router.addRoute(rootRoute);
        }
        if (!rootRoute.children) {
          rootRoute.children = [];
        }
        if (rootRoute.children.findIndex(value => value.path === route.path) === -1) {
          rootRoute.children.push(route);
          ascending(rootRoute.children);
          router.addRoute(rootRoute.name as string, route);
        }
      }
    });

    usePermissionStoreHook().handleWholeMenus(routeList);
  }
  addPathMatch();
}

/**
 * 过滤路由 - 只保留本系统（BI平台）相关的路由
 * 过滤掉其他系统的路由（如 ai/、aiManage/ 等）
 */
function filterBIRoutes(routes: any[]): any[] {
  if (!routes || !routes.length) return [];

  // 不属于本系统的组件路径前缀（黑名单）
  const excludePrefixes = ["ai/", "aiManage/", "system/", "monitor/", "tool/"];

  // 特殊组件（始终保留）
  const specialComponents = ["Layout", "ParentView", "InnerLink"];

  return routes.filter(route => {
    const component = route.component as string;

    // 没有 component 的路由（可能是父级菜单），检查子路由
    if (!component) {
      if (route.children && route.children.length) {
        route.children = filterBIRoutes(route.children);
        // 如果过滤后没有子路由了，则移除此父级
        return route.children.length > 0;
      }
      return true;
    }

    // 特殊组件始终保留
    if (specialComponents.includes(component)) {
      // 递归过滤子路由
      if (route.children && route.children.length) {
        route.children = filterBIRoutes(route.children);
      }
      return true;
    }

    // 检查是否在黑名单中
    const isExcluded = excludePrefixes.some(prefix => component.startsWith(prefix));
    if (isExcluded) {
      return false;
    }

    // 递归过滤子路由
    if (route.children && route.children.length) {
      route.children = filterBIRoutes(route.children);
    }

    return true;
  });
}

/** 初始化路由（`new Promise` 写法防止在异步请求中造成无限循环）*/
function initRouter() {
  if (getConfig()?.CachingAsyncRoutes) {
    // 开启动态路由缓存本地localStorage
    const key = "async-routes";
    const asyncRouteList = storageLocal().getItem(key) as any;
    if (asyncRouteList && asyncRouteList?.length > 0) {
      return new Promise(resolve => {
        handleAsyncRoutes(asyncRouteList);
        resolve(router);
      });
    } else {
      return new Promise(resolve => {
        getAsyncRoutes().then(({ data }) => {
          // 过滤非本系统的路由
          const filteredData = filterBIRoutes(cloneDeep(data));
          handleAsyncRoutes(filteredData);
          storageLocal().setItem(key, filteredData);
          resolve(router);
        });
      });
    }
  } else {
    return new Promise(resolve => {
      getAsyncRoutes().then(({ data }) => {
        // 过滤非本系统的路由
        const filteredData = filterBIRoutes(cloneDeep(data));
        handleAsyncRoutes(filteredData);
        resolve(router);
      });
    });
  }
}

/**
 * 将多级嵌套路由处理成一维数组
 * @param routesList 传入路由
 * @returns 返回处理后的一维路由
 */
function formatFlatteningRoutes(routesList: RouteRecordRaw[]) {
  if (routesList.length === 0) return routesList;
  let hierarchyList = buildHierarchyTree(routesList);
  for (let i = 0; i < hierarchyList.length; i++) {
    if (hierarchyList[i].children) {
      hierarchyList = hierarchyList
        .slice(0, i + 1)
        .concat(hierarchyList[i].children, hierarchyList.slice(i + 1));
    }
  }
  return hierarchyList;
}

/**
 * 一维数组处理成多级嵌套数组（三级及以上的路由全部拍成二级，keep-alive 只支持到二级缓存）
 * https://github.com/pure-admin/vue-pure-admin/issues/67
 * @param routesList 处理后的一维路由菜单数组
 * @returns 返回将一维数组重新处理成规定路由的格式
 */
function formatTwoStageRoutes(routesList: RouteRecordRaw[]) {
  if (routesList.length === 0) return routesList;
  const newRoutesList: RouteRecordRaw[] = [];
  routesList.forEach((v: RouteRecordRaw) => {
    if (v.path === "/") {
      newRoutesList.push({
        component: v.component,
        name: v.name,
        path: v.path,
        redirect: v.redirect,
        meta: v.meta,
        children: []
      });
    } else {
      newRoutesList[0]?.children.push({ ...v });
    }
  });
  return newRoutesList;
}

/** 处理缓存路由（添加、删除、刷新） */
function handleAliveRoute({ name }: ToRouteType, mode?: string) {
  switch (mode) {
    case "add":
      usePermissionStoreHook().cacheOperate({
        mode: "add",
        name
      });
      break;
    case "delete":
      usePermissionStoreHook().cacheOperate({
        mode: "delete",
        name
      });
      break;
    case "refresh":
      usePermissionStoreHook().cacheOperate({
        mode: "refresh",
        name
      });
      break;
    default:
      usePermissionStoreHook().cacheOperate({
        mode: "delete",
        name
      });
      useTimeoutFn(() => {
        usePermissionStoreHook().cacheOperate({
          mode: "add",
          name
        });
      }, 100);
  }
}

/** 过滤后端传来的动态路由 重新生成规范路由 - 对齐 RuoYi 风格 */
function addAsyncRoutes(arrRoutes: Array<RouteRecordRaw>) {
  if (!arrRoutes || !arrRoutes.length) return [];
  const modulesRoutesKeys = Object.keys(modulesRoutes);

  arrRoutes.forEach((v: RouteRecordRaw) => {
    // 初始化 meta
    if (!v.meta) v.meta = { title: "" };

    // 将backstage属性加入meta，标识此路由为后端返回路由
    v.meta.backstage = true;

    // 修复：如果 path 是纯链接（http:// 或 https://），用 component 字段替代它作为合理的子路由路径
    if (v.path && (v.path.startsWith("http://") || v.path.startsWith("https://"))) {
      if (!(v.meta as any).link && !(v.meta as any).frameSrc) {
        (v.meta as any).link = v.path; // 保留真实URL用于 iframe 外链显示
      }
      if (typeof v.component === "string" && (v.component as unknown as string).trim() !== "") {
        const compStr = (v.component as unknown as string).trim();
        // 避免绝对斜杆变成顶层路由
        v.path = compStr.startsWith("/") ? compStr.slice(1) : compStr;
      } else {
        // 兜底随机生成一个路径以防报错
        v.path = "external-link-" + Date.now() + Math.floor(Math.random() * 1000);
      }
    }

    // RuoYi meta 字段映射
    // hidden → showLink (hidden=true 则 showLink=false)
    if ((v as any).hidden !== undefined) {
      v.meta.showLink = !(v as any).hidden;
      delete (v as any).hidden;
    }
    // noCache → keepAlive (noCache=true 则 keepAlive=false)
    if (v.meta && (v.meta as any).noCache !== undefined) {
      v.meta.keepAlive = !(v.meta as any).noCache;
      delete (v.meta as any).noCache;
    }
    // link 外链处理
    if (v.meta && (v.meta as any).link) {
      v.meta.frameSrc = (v.meta as any).link;
      delete (v.meta as any).link;
      const arr = v.meta.frameSrc.split("/");
      v.name = arr[arr.length - 1];
    }

    // 父级的redirect属性取值
    if (v?.children && v.children.length && (!v.redirect || v.redirect === "noRedirect"))
      v.redirect = v.children[0].path;
    // 父级的name属性取值
    if (v?.children && v.children.length && !v.name)
      v.name = (v.children[0].name as string) + "Parent";

    // 组件映射 - 对齐 RuoYi 风格
    if (v.meta?.frameSrc) {
      // iframe 外链 - 确保路由在内部展示，不被判定为跳转新页面的外链
      v.component = IFrame;
    } else if (v.component) {
      // trim() 去除后端返回的路径中可能存在的首尾空格
      const componentStr = (v.component as unknown as string).trim();

      if (componentStr === "Layout") {
        // 布局组件
        v.component = Layout;
      } else if (componentStr === "ParentView") {
        // 父级占位组件
        v.component = ParentView;
      } else if (componentStr === "InnerLink") {
        // 内嵌链接组件
        v.component = InnerLink;
      } else {
        // 普通视图组件 - 根据组件路径查找
        const index = modulesRoutesKeys.findIndex(ev => ev.includes(componentStr));
        if (index !== -1) {
          v.component = modulesRoutes[modulesRoutesKeys[index]];
        } else {
          // 尝试通过 path 查找
          const pathIndex = modulesRoutesKeys.findIndex(ev => ev.includes(v.path));
          if (pathIndex !== -1) {
            v.component = modulesRoutes[modulesRoutesKeys[pathIndex]];
          } else {
            // 找不到组件，使用占位组件并输出警告
            console.warn(`[Router] 找不到组件: ${componentStr}，路径: ${v.path}，使用占位组件`);
            v.component = ParentView;
          }
        }
      }
    } else {
      // 没有指定 component，通过 path 查找
      const index = modulesRoutesKeys.findIndex(ev => ev.includes(v.path));
      if (index !== -1) {
        v.component = modulesRoutes[modulesRoutesKeys[index]];
      } else if (v?.children && v.children.length) {
        // 有子路由但没有组件，使用 ParentView
        v.component = ParentView;
      } else {
        // 完全找不到，使用占位组件
        console.warn(`[Router] 路径 ${v.path} 找不到对应组件，使用占位组件`);
        v.component = ParentView;
      }
    }

    // 递归处理子路由
    if (v?.children && v.children.length) {
      addAsyncRoutes(v.children);
    }
  });
  return arrRoutes;
}

/** 获取路由历史模式 https://next.router.vuejs.org/zh/guide/essentials/history-mode.html */
function getHistoryMode(routerHistory): RouterHistory {
  // len为1 代表只有历史模式 为2 代表历史模式中存在base参数 https://next.router.vuejs.org/zh/api/#%E5%8F%82%E6%95%B0-1
  const historyMode = routerHistory.split(",");
  const leftMode = historyMode[0];
  const rightMode = historyMode[1];
  // no param
  if (historyMode.length === 1) {
    if (leftMode === "hash") {
      return createWebHashHistory("");
    } else if (leftMode === "h5") {
      return createWebHistory("");
    }
  } //has param
  else if (historyMode.length === 2) {
    if (leftMode === "hash") {
      return createWebHashHistory(rightMode);
    } else if (leftMode === "h5") {
      return createWebHistory(rightMode);
    }
  }
}

/** 获取当前页面按钮级别的权限 */
function getAuths(): Array<string> {
  return router.currentRoute.value.meta.auths as Array<string>;
}

/** 是否有按钮级别的权限（根据路由`meta`中的`auths`字段进行判断）*/
function hasAuth(value: string | Array<string>): boolean {
  if (!value) return false;
  /** 从当前路由的`meta`字段里获取按钮级别的所有自定义`code`值 */
  const metaAuths = getAuths();
  if (!metaAuths) return false;
  const isAuths = isString(value)
    ? metaAuths.includes(value)
    : isIncludeAllChildren(value, metaAuths);
  return isAuths ? true : false;
}

function handleTopMenu(route) {
  if (route?.children && route.children.length > 1) {
    if (route.redirect) {
      return route.children.filter(cur => cur.path === route.redirect)[0];
    } else {
      return route.children[0];
    }
  } else {
    return route;
  }
}

/** 获取所有菜单中的第一个菜单（顶级菜单）*/
function getTopMenu(): menuType {
  const topMenu = handleTopMenu(usePermissionStoreHook().wholeMenus[0]?.children[0]);
  return topMenu;
}

export {
  hasAuth,
  getAuths,
  ascending,
  filterTree,
  initRouter,
  getTopMenu,
  addPathMatch,
  isOneOfArray,
  getHistoryMode,
  addAsyncRoutes,
  getParentPaths,
  findRouteByPath,
  handleAliveRoute,
  formatTwoStageRoutes,
  formatFlatteningRoutes,
  filterNoPermissionTree
};
