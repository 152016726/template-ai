/**
 * 动态路由 API - 获取后端路由树
 */
import { defHttp } from "@/utils/http";
import { ssoUrlApi } from "./utils";

/** 路由菜单项类型 */
export interface RouteItem {
  name?: string;
  path: string;
  component?: string;
  redirect?: string;
  hidden?: boolean;
  alwaysShow?: boolean;
  meta?: {
    title?: string;
    icon?: string;
    noCache?: boolean;
    link?: string;
  };
  children?: RouteItem[];
}

/** /getRouters 响应类型 */
export interface GetRoutersResult {
  code: number;
  msg?: string;
  data: RouteItem[];
}

/** 获取动态路由 */
export const getAsyncRoutes = () => {
  return defHttp
    .get<GetRoutersResult>(
      {
        url: ssoUrlApi("/getRouters")
      },
      {
        isTransformResponse: false
      }
    )
    .then(res => {
      if (res.code === 200) {
        return { data: res.data || [], code: 0, success: true };
      }
      return { data: [], code: res.code, success: false };
    })
    .catch(() => {
      // 如果接口失败，返回空路由
      return { data: [], code: -1, success: false };
    });
};
