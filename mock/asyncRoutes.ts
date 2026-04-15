// 模拟后端动态生成路由
import { defineFakeRoute } from "vite-plugin-fake-server/client";
import staticRoutes from "@/router/static";

/**
 * roles：页面级别权限，这里模拟二种 "admin"、"common"
 * admin：管理员角色
 * common：普通角色
 */
const permissionRouter = {
  path: "/permission",
  meta: {
    title: "权限管理",
    icon: "ep:lollipop",
    rank: 10
  },
  children: [...staticRoutes]
};

export default defineFakeRoute([
  {
    url: "/scm/get-async-routes",
    method: "get",
    response: () => {
      return {
        code: 0,
        message: "请求成功",
        data: [permissionRouter]
      };
    }
  }
]);
