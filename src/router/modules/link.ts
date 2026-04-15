const IFrame = () => import("@/layout/frame.vue");

// 最简代码，也就是这些字段必须有
export default {
  path: "/iframe",
  meta: {
    title: "内嵌 iframe 和外链"
  },
  children: [
    // 内嵌 iframe
    {
      path: "/iframe/report",
      // name必须写，写法随意
      name: "report",
      component: IFrame,
      meta: {
        title: "多维报表",
        // 需要内嵌页面的地址
        frameSrc: "https://qcnso85y8wc4.feishu.cn/share/base/dashboard/shrcnsyaG2ltFQL3BjORS8Qf1Pd"
        // 内嵌的iframe页面是否开启首次加载动画，默认true，下面可以不写，如果内嵌的iframe页面已经存在首加载动画，可以将frameLoading设为false
        // frameLoading: true
      }
    },
    // {
    //   path: "/iframe/analysis",
    //   // name必须写，写法随意
    //   name: "analysis",
    //   component: IFrame,
    //   meta: {
    //     title: "线上市场分析",
    //     // 需要内嵌页面的地址
    //     frameSrc: "https://bi.chinamacro.com/decision/link/EQi7"
    //     // 内嵌的iframe页面是否开启首次加载动画，默认true，下面可以不写，如果内嵌的iframe页面已经存在首加载动画，可以将frameLoading设为false
    //     // frameLoading: true
    //   }
    // },
    // {
    //   path: "/iframe/sale",
    //   // name必须写，写法随意
    //   name: "saleSummary",
    //   component: IFrame,
    //   meta: {
    //     title: "营销总览-月度",
    //     // 需要内嵌页面的地址
    //     frameSrc: "https://bi.chinamacro.com/decision/link/UQdC"
    //     // 内嵌的iframe页面是否开启首次加载动画，默认true，下面可以不写，如果内嵌的iframe页面已经存在首加载动画，可以将frameLoading设为false
    //     // frameLoading: true
    //   }
    // },
    // {
    //   path: "/iframe/period",
    //   // name必须写，写法随意
    //   name: "periodSummary",
    //   component: IFrame,
    //   meta: {
    //     title: "营销总览-日度",
    //     // 需要内嵌页面的地址
    //     frameSrc: "https://bi.chinamacro.com/decision/link/0KRd"
    //     // 内嵌的iframe页面是否开启首次加载动画，默认true，下面可以不写，如果内嵌的iframe页面已经存在首加载动画，可以将frameLoading设为false
    //     // frameLoading: true
    //   }
    // },
    // {
    //   path: "/iframe/pk",
    //   // name必须写，写法随意
    //   name: "pkjizhi",
    //   component: IFrame,
    //   meta: {
    //     title: "极致PK",
    //     // 需要内嵌页面的地址
    //     frameSrc:
    //       "https://vcnrz1ae7b5x.feishu.cn/app/VvrTbaPCXa5hpPsHaUycHczvnBg?pageId=pgeb9NnqzT65iatt&mode=edit"
    //     // 内嵌的iframe页面是否开启首次加载动画，默认true，下面可以不写，如果内嵌的iframe页面已经存在首加载动画，可以将frameLoading设为false
    //     // frameLoading: true
    //   }
    // },
    // {
    //   path: "/iframe/install",
    //   // name必须写，写法随意
    //   name: "anzhuang",
    //   component: IFrame,
    //   meta: {
    //     title: "安装",
    //     // 需要内嵌页面的地址
    //     frameSrc: "https://bi.chinamacro.com/decision/link/LtOH"
    //     // 内嵌的iframe页面是否开启首次加载动画，默认true，下面可以不写，如果内嵌的iframe页面已经存在首加载动画，可以将frameLoading设为false
    //     // frameLoading: true
    //   }
    // },
    // {
    //   path: "/iframe/maintenance",
    //   // name必须写，写法随意
    //   name: "weixiu",
    //   component: IFrame,
    //   meta: {
    //     title: "维修",
    //     // 需要内嵌页面的地址
    //     frameSrc: "https://bi.chinamacro.com/decision/link/B82V"
    //     // 内嵌的iframe页面是否开启首次加载动画，默认true，下面可以不写，如果内嵌的iframe页面已经存在首加载动画，可以将frameLoading设为false
    //     // frameLoading: true
    //   }
    // },
    {
      path: "/iframe/plan",
      // name必须写，写法随意
      name: "plan",
      component: IFrame,
      meta: {
        title: "计划",
        // 需要内嵌页面的地址
        frameSrc: "https://bi.chinamacro.com/decision/link/b8to"
        // 内嵌的iframe页面是否开启首次加载动画，默认true，下面可以不写，如果内嵌的iframe页面已经存在首加载动画，可以将frameLoading设为false
        // frameLoading: true
      }
    },
    // 外链
    {
      // path必须写，必须以 / 开头，推荐格式 / 后跟随意单词，不同的外链path不要重复哦
      path: "/anything",
      // 外链地址写在name属性里
      name: "https://pure-admin.cn",
      meta: {
        title: " 外链"
      }
    }
  ]
} satisfies RouteConfigsTable;
