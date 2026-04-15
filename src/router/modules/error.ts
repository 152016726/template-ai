/**
 * 错误页路由 - 必须保留，用于处理 404、403 等错误页面
 */
const Layout = () => import("@/layout/index.vue");

export default [
  {
    path: "/error",
    component: Layout,
    redirect: "/error/404",
    meta: {
      title: "错误页面",
      showLink: false,
      rank: 103
    },
    children: [
      {
        path: "/error/403",
        name: "403",
        component: () => import("@/views/error/403.vue"),
        meta: {
          title: "403"
        }
      },
      {
        path: "/error/404",
        name: "404",
        component: () => import("@/views/error/404.vue"),
        meta: {
          title: "404"
        }
      },
      {
        path: "/error/500",
        name: "500",
        component: () => import("@/views/error/500.vue"),
        meta: {
          title: "500"
        }
      }
    ]
  }
] satisfies RouteConfigsTable[];
