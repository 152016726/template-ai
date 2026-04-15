/**
 * 依赖预构建配置
 * 用于优化 Vite 的依赖预构建，提升构建和开发性能
 */

// 需要预构建的依赖
export const include = [
  "vue",
  "vue-router",
  "pinia",
  "element-plus",
  "axios",
  "dayjs",
  "js-cookie",
  "localforage",
  "echarts",
  "@vueuse/core",
  "@vueuse/motion",
  "mitt",
  "nprogress",
  "path-browserify",
  "pinyin-pro",
  "qs",
  "resize-observer-polyfill",
  "responsive-storage",
  "sortablejs",
  "vue-tippy",
  "vue-types",
  "@pureadmin/descriptions",
  "@pureadmin/table",
  "@pureadmin/utils",
  "vxe-table"
];

// 排除预构建的依赖
export const exclude = [
  // 排除一些不需要预构建的依赖
  "@iconify/json",
  "animate.css",
  "tippy.js"
];
