/**
 * 首页路由 - 作为兜底路由
 * 当后端未配置路由或路由被过滤后，至少保留首页可访问
 */
const Layout = () => import("@/layout/index.vue");

export default [
  {
    path: "/",
    name: "Home",
    component: Layout,
    redirect: "/index",
    meta: {
      icon: "ep:home-filled",
      title: "首页",
      rank: 0
    },
    children: [
      {
        path: "/index",
        name: "Index",
        component: () => import("@/views/index/index.vue"),
        meta: {
          title: "首页",
          showLink: true
        }
      }
    ]
  }
] satisfies RouteConfigsTable[];
