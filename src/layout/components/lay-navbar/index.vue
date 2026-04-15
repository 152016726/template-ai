<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { ArrowDown, User } from "@element-plus/icons-vue";
import { useRouter, useRoute } from "vue-router";
import MegaMenuPanel from "@/components/MegaMenuPanel.vue";
import { usePermissionStoreHook } from "@/store/modules/permission";

const router = useRouter();
const route = useRoute();

// 当前分类状态
const currentCategory = ref("analysis");

// 超级菜单状态
const megaMenuVisible = ref(false);
const activeMegaMenuData = ref(null);
let megaMenuTimer = null;

// 获取后端返回的动态路由的完整路径列表（用于权限匹配）
const getAuthorizedPaths = (): string[] => {
  const paths: string[] = [];

  // 递归提取路径，构建完整路径
  const extractPaths = (menus: any[], parentPath: string = "") => {
    menus.forEach(menu => {
      if (!menu.path) return;

      // 构建完整路径
      let fullPath = menu.path;
      if (!fullPath.startsWith("/")) {
        // 相对路径，需要拼接父路径
        fullPath = parentPath ? `${parentPath}/${fullPath}` : `/${fullPath}`;
      }

      // 只提取后端返回的动态路由（有 backstage 标记）
      if (menu.meta?.backstage) {
        paths.push(fullPath);
      }

      // 递归处理子菜单
      if (menu.children && menu.children.length) {
        extractPaths(menu.children, fullPath);
      }
    });
  };

  extractPaths(usePermissionStoreHook().wholeMenus || []);
  return paths;
};

// 检查路径是否有权限（后端返回了该路由）
const hasPermission = (path: string): boolean => {
  const authorizedPaths = getAuthorizedPaths();

  // 如果没有任何后端路由，返回 false
  if (authorizedPaths.length === 0) {
    return false;
  }

  // 精确匹配：菜单路径必须与授权路径完全匹配，或者是授权路径的父级
  const result = authorizedPaths.some(authPath => {
    if (authPath === "/" || authPath === "/index") return false;
    // 精确匹配
    if (authPath === path) return true;
    // 授权路径是菜单路径的子路径（说明这个菜单下有授权的子页面）
    if (authPath.startsWith(path + "/")) return true;
    return false;
  });

  return result;
};

// 菜单配置
const menuConfig = {
  analysis: [
    { path: "/analysis/business", title: "经营概览" },
    { path: "/analysis/market", title: "市场突破" },
    { path: "/analysis/product", title: "产品领先" },
    { path: "/analysis/brand", title: "品牌领先" },
    { path: "/analysis/operating", title: "极致运营" },
    { path: "/analysis/marketing", title: "营销驾驶舱（调整中）" },
    {
      path: "/analysis/pk",
      title: "极致PK",
      iframeSrc:
        "https://vcnrz1ae7b5x.feishu.cn/app/VvrTbaPCXa5hpPsHaUycHczvnBg?pageId=pgeb9NnqzT65iatt"
    }
  ],
  sales: [
    {
      title: "营销总览",
      path: "/sales/sale",
      iframeSrc: "https://bi.chinamacro.com/decision/link/UQdC",
      megaMenuData: {
        titleList: [
          {
            path: "/sales/sale",
            title: "营销总览-月度",
            iframeSrc: "https://bi.chinamacro.com/decision/link/UQdC"
          },
          {
            path: "/sales/period",
            title: "营销总览-日度",
            iframeSrc: "https://bi.chinamacro.com/decision/link/0KRd"
          }
        ]
      }
    },
    {
      path: "/sales/offline",
      title: "线下销售",
      megaMenuData: {
        titleList: [
          {
            path: "/sales/offline",
            title: "线下概览报表"
          },
          {
            path: "/sales/offline",
            title: "线下概览报表"
          }
        ],
        columns: [
          {
            title: "门店经营",
            links: [
              {
                path: "/sales/tmall/sales",
                title: "省区长驾驶舱",
                iframeSrc: "https://example.com/tmall/sales"
              },
              {
                path: "/sales/tmall/sales",
                title: "省区长驾驶舱",
                iframeSrc: "https://example.com/tmall/sales"
              },
              {
                path: "/sales/tmall/sales",
                title: "省区人货场管理诊断",
                iframeSrc: "https://example.com/tmall/sales"
              },
              {
                path: "/sales/tmall/sales",
                title: "门店人货场管理诊断",
                iframeSrc: "https://example.com/tmall/sales"
              },
              {
                path: "/sales/tmall/sales",
                title: "货品运营分析",
                iframeSrc: "https://example.com/tmall/sales"
              },
              {
                path: "/sales/tmall/sales",
                title: "摆场分析",
                iframeSrc: "https://example.com/tmall/sales"
              },
              {
                path: "/sales/tmall/sales",
                title: "经销商管理分析",
                iframeSrc: "https://example.com/tmall/sales"
              },
              {
                path: "/sales/tmall/sales",
                title: "运营推广分析",
                iframeSrc: "https://example.com/tmall/sales"
              },
              {
                path: "/sales/tmall/sales",
                title: "拓店闭店分析",
                iframeSrc: "https://example.com/tmall/sales"
              }
            ]
          }
        ]
      }
    },
    {
      path: "/sales/online",
      title: "线上销售",
      megaMenuData: {
        titleList: [
          {
            path: "/sales/online",
            title: "线上业务报表"
          },
          {
            title: "线上产品生命周期",
            disabled: true
          },
          {
            path: "/sales/analysis",
            title: "线上市场分析",
            iframeSrc: "https://bi.chinamacro.com/decision/link/EQi7"
          }
        ],
        columns: [
          {
            title: "天猫运营",
            links: [
              {
                path: "/sales/tmall/sales",
                title: "天猫渠道销售",
                iframeSrc: "https://example.com/tmall/sales"
              },
              {
                path: "/sales/tmall/traffic",
                title: "天猫流量分析",
                iframeSrc: "https://example.com/tmall/traffic"
              },
              {
                path: "/sales/tmall/market",
                title: "天猫市场分析",
                iframeSrc: "https://example.com/tmall/market"
              },
              {
                path: "/sales/tmall/inventory",
                title: "天猫库存分析",
                iframeSrc: "https://example.com/tmall/inventory"
              },
              {
                path: "/sales/tmall/cost",
                title: "天猫费用分析",
                iframeSrc: "https://example.com/tmall/cost"
              },
              {
                path: "/sales/tmall/planning",
                title: "天猫货盘规划",
                iframeSrc: "https://example.com/tmall/planning"
              },
              {
                path: "/sales/tmall/distribution",
                title: "天猫分销管理",
                iframeSrc: "https://example.com/tmall/distribution"
              }
            ]
          },
          {
            title: "京东运营",
            links: [
              {
                path: "/sales/jd/sales",
                title: "京东渠道销售",
                iframeSrc: "https://example.com/jd/sales"
              },
              {
                path: "/sales/jd/traffic",
                title: "京东流量分析",
                iframeSrc: "https://example.com/jd/traffic"
              },
              {
                path: "/sales/jd/market",
                title: "京东市场分析",
                iframeSrc: "https://example.com/jd/market"
              },
              {
                path: "/sales/jd/inventory",
                title: "京东库存分析",
                iframeSrc: "https://example.com/jd/inventory"
              },
              {
                path: "/sales/jd/cost",
                title: "京东费用分析",
                iframeSrc: "https://example.com/jd/cost"
              },
              {
                path: "/sales/jd/planning",
                title: "京东货盘规划",
                iframeSrc: "https://example.com/jd/planning"
              }
            ]
          },
          {
            title: "抖音运营",
            links: [
              {
                path: "/sales/douyin/sales",
                title: "抖音渠道销售（含本地）",
                iframeSrc: "https://example.com/douyin/sales"
              },
              {
                path: "/sales/douyin/dabo",
                title: "抖音达播分析",
                iframeSrc: "https://example.com/douyin/dabo"
              },
              {
                path: "/sales/douyin/live",
                title: "抖音直播间管理",
                iframeSrc: "https://example.com/douyin/live"
              },
              {
                path: "/sales/douyin/traffic",
                title: "抖音流量分析",
                iframeSrc: "https://example.com/douyin/traffic"
              },
              {
                path: "/sales/douyin/content",
                title: "抖音内容种草",
                iframeSrc: "https://example.com/douyin/content"
              },
              {
                path: "/sales/douyin/market",
                title: "抖音市场分析",
                iframeSrc: "https://example.com/douyin/market"
              },
              {
                path: "/sales/douyin/inventory",
                title: "抖音库存分析",
                iframeSrc: "https://example.com/douyin/inventory"
              },
              {
                path: "/sales/douyin/cost",
                title: "抖音费用分析",
                iframeSrc: "https://example.com/douyin/cost"
              },
              {
                path: "/sales/douyin/planning",
                title: "抖音货盘分析",
                iframeSrc: "https://example.com/douyin/planning"
              }
            ]
          },
          {
            title: "小红书运营",
            links: [
              {
                path: "/iframe/report",
                title: "小红书内容种草",
                enabled: true,
                iframeSrc: "https://bi.chinamacro.com/decision/link/j71A"
              }
            ]
          }
        ]
      }
    },
    { path: "/sales/overseas", title: "海外销售" },
    { path: "/sales/brand", title: "品牌市场" }
  ],
  service: [
    {
      path: "/service/install",
      title: "安装",
      iframeSrc: "https://bi.chinamacro.com/decision/link/LtOH"
    },
    {
      path: "/service/maintenance",
      title: "维修",
      iframeSrc: "https://bi.chinamacro.com/decision/link/B82V"
    },
    {
      path: "/service/provider",
      title: "服务商能力",
      iframeSrc: "https://bi.chinamacro.com/decision/link/l5li"
    },
    {
      path: "/service/experience",
      title: "用户体验"
    }
  ],
  supply: [
    {
      path: "/supply/plan",
      title: "计划",
      iframeSrc: "https://bi.chinamacro.com/decision/link/b8to"
    },
    { path: "/supply/purchase", title: "采购" },
    { path: "/supply/production", title: "生产" },
    { path: "/supply/logistics", title: "物流" },
    { path: "/supply/craft", title: "工艺" }
  ],
  life: [
    { path: "/life/sku", title: "SKU全览" },
    { path: "/life/channel", title: "渠道货盘（开发中）" },
    { path: "/life/strategy", title: "营销策略" },
    { path: "/life/material", title: "生命周物料操作" }
  ]
};

// 当前菜单项（只显示有权限的）
const currentMenuItems = computed(() => {
  const items = menuConfig[currentCategory.value] || [];
  // return items;
  // 过滤：只保留后端返回了权限的菜单
  return items.filter(item => Object.assign(item, { disabled: !hasPermission(item.path) }));
});

// 整体子菜单是否禁用
const isTabDisabled = (tab: string) => {
  const items = menuConfig[tab] || [];
  return items.some(val => hasPermission(val.path));
};

// 检查某个分类是否有可显示的菜单
const hasCategoryMenus = (category: string): boolean => {
  const items = menuConfig[category] || [];
  return items;
  return items.some(item => hasPermission(item.path));
};

// 处理分类切换
const handleCategorySwitch = category => {
  currentCategory.value = category;
  // 筛选出当前有权限的列表
  const items = (menuConfig[category] || []).filter(item =>
    Object.assign(item, { disabled: !hasPermission(item.path) })
  );
  // 默认第一个有权限的路由
  const firstItem = items.filter(val => !val.disabled)[0];
  if (firstItem) {
    router.push(firstItem.path);
  }
};

// 根据当前路由初始化分类
const initCategory = () => {
  const path = route.path;

  for (const key in menuConfig) {
    const items = menuConfig[key];
    const hasPermission = items.some(item => {
      return (
        item.path === path ||
        item.megaMenuData?.titleList?.some(val => val.path === path) ||
        item.megaMenuData?.columns?.some(val => val.links?.some(link => link.path === path))
      );
    });
    if (hasPermission) {
      currentCategory.value = key;
      break;
    }
  }
};

// 超级菜单方法
const showMegaMenu = menuItem => {
  if (menuItem.megaMenuData) {
    clearTimeout(megaMenuTimer);
    activeMegaMenuData.value = menuItem.megaMenuData;
    megaMenuVisible.value = true;
  }
};

const hideMegaMenu = () => {
  megaMenuTimer = setTimeout(() => {
    // megaMenuVisible.value = false;
    activeMegaMenuData.value = null;
  }, 100);
};

const keepMegaMenu = () => {
  clearTimeout(megaMenuTimer);
};

const onMegaMenuMouseEnter = () => {
  clearTimeout(megaMenuTimer);
};

const onMegaMenuMouseLeave = () => {
  hideMegaMenu();
};

const hideMegaMenuImmediately = () => {
  clearTimeout(megaMenuTimer);
  // megaMenuVisible.value = false;
  activeMegaMenuData.value = null;
};

const switchCategory = (type: string) => {
  switch (type) {
    case "analysis":
      return "经营分析";
    case "sales":
      return "渠道营销";
    case "service":
      return "服务";
    case "life":
      return "生命周期";
    case "supply":
      return "集成供应";
    default:
      return "经营分析";
  }
};

const megaMenuClick = (e, item) => {
  if (item.iframeSrc) {
    e.preventDefault();
    e.stopPropagation();
    // 导航到线上销售页面
    router.push(item.path);
    // 触发iframe更新事件
    if (item.iframeSrc) {
      const event = new CustomEvent("updateIframe", {
        detail: { iframeSrc: item.iframeSrc }
      });
      window.dispatchEvent(event);
    }
  }
};

// 初始化
initCategory();

watch(
  () => route.path,
  () => {
    initCategory();
  }
);
</script>

<template>
  <div class="layout">
    <!-- 顶部导航栏 -->
    <header class="header flex justify-between" :class="{ 'index-bg': route.path === '/index' }">
      <div class="header-content">
        <!-- Logo -->
        <div class="logo cursor-pointer" @click="router.push('/index')">
          <div class="logo-img" />
          数据灯塔
        </div>

        <!-- 一级菜单区域 -->
        <div class="primary-menu">
          <el-dropdown @command="handleCategorySwitch">
            <span class="menu-item">
              <svg class="menu-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
              </svg>
              {{ switchCategory(currentCategory) }}
              <el-icon class="el-icon--right"><arrow-down /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item
                  v-if="hasCategoryMenus('analysis')"
                  command="analysis"
                  :disabled="!isTabDisabled('analysis')"
                  :class="{ 'is-active': currentCategory === 'analysis' }"
                >
                  经营分析
                </el-dropdown-item>
                <el-dropdown-item
                  command="sales"
                  disabled
                  :class="{ 'is-active': currentCategory === 'product' }"
                >
                  产品研发
                </el-dropdown-item>
                <el-dropdown-item
                  v-if="hasCategoryMenus('sales')"
                  command="sales"
                  :disabled="!isTabDisabled('sales')"
                  :class="{ 'is-active': currentCategory === 'sales' }"
                >
                  渠道营销
                </el-dropdown-item>
                <el-dropdown-item
                  v-if="hasCategoryMenus('service')"
                  :disabled="!isTabDisabled('service')"
                  command="service"
                  :class="{ 'is-active': currentCategory === 'service' }"
                >
                  用户服务
                </el-dropdown-item>
                <el-dropdown-item
                  command="supply"
                  :disabled="!isTabDisabled('supply')"
                  :class="{ 'is-active': currentCategory === 'supply' }"
                >
                  集成供应
                </el-dropdown-item>
                <el-dropdown-item
                  disabled
                  command="sales"
                  :class="{ 'is-active': currentCategory === 'quality' }"
                >
                  管理质量
                </el-dropdown-item>
                <el-dropdown-item
                  disabled
                  command="sales"
                  :class="{ 'is-active': currentCategory === 'money' }"
                >
                  财务管理
                </el-dropdown-item>
                <el-dropdown-item
                  disabled
                  command="sales"
                  :class="{ 'is-active': currentCategory === 'person' }"
                >
                  人力资源
                </el-dropdown-item>
                <!-- <el-dropdown-item
                  v-if="hasCategoryMenus('life')"
                  command="life"
                  :disabled="!isTabDisabled('life')"
                  :class="{ 'is-active': currentCategory === 'life' }"
                >
                  生命周期管理
                </el-dropdown-item> -->
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>

        <!-- 分隔线 -->
        <div class="menu-divider" />

        <!-- 二级菜单区域 -->
        <div class="secondary-menu">
          <router-link
            v-for="item in currentMenuItems"
            :key="item.path"
            :to="item.disabled ? '#' : item.path"
            class="sub-menu-item"
            :class="{
              active: $route.path === item.path,
              disabled: item.disabled
            }"
            @mouseenter="!item.disabled && item.megaMenuData && showMegaMenu(item)"
            @mouseleave="hideMegaMenu"
            @click="megaMenuClick($event, item)"
          >
            {{ item.title }}
          </router-link>
        </div>
      </div>
      <div class="flex items-center">
        <div
          class="flex items-center justify-center text-[#000] mr-[33px] cursor-pointer"
          @click="router.push('/bank/dataBank')"
        >
          <i class="i-svg:bank text-[26px] mr-[10px]" />
          <span class="text-[16px]">数据银行</span>
        </div>
        <!-- 菜单搜索 -->
        <!-- <LaySearch id="header-search">
          <IconifyIconOffline icon="ri/search-line" />
        </LaySearch> -->
        <!-- 消息通知 -->
        <!-- <LayNotice id="header-notice" />
        <el-icon><User /></el-icon>
        <div
          class="flex items-center justify-center gap-[2px] ml-[10px] mr-[35px]"
        >
          <div class="w-[3px] h-[3px] rounded-full bg-[#000000]" />
          <div class="w-[3px] h-[3px] rounded-full bg-[#000000]" />
          <div class="w-[3px] h-[3px] rounded-full bg-[#000000]" />
        </div> -->
      </div>
    </header>

    <!-- 超级菜单面板 -->
    <div v-if="megaMenuVisible" class="mega-menu-container">
      <MegaMenuPanel
        :visible="megaMenuVisible"
        :menu-data="activeMegaMenuData"
        @mouseenter="onMegaMenuMouseEnter"
        @mouseleave="onMegaMenuMouseLeave"
        @hide-menu="hideMegaMenuImmediately"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
/* 响应式设计 - 小屏幕适配 */
@media (width <= 768px) {
  .header-content {
    flex-wrap: nowrap;
    height: 56px;
    padding: 0 16px;
    overflow-x: auto;
  }

  .logo {
    margin-right: 24px;
    font-size: 18px;
    white-space: nowrap;
  }

  .logo-img {
    height: 36px;
    margin-right: 6px;
  }

  .primary-menu {
    flex-shrink: 0;
    margin-right: 12px;
  }

  .menu-divider {
    margin: 0 10px;
  }

  .menu-item {
    height: 56px;
    padding: 0 12px;
    margin: 0 2px;
    font-size: 14px;
    line-height: 56px;
    white-space: nowrap;
  }

  .secondary-menu {
    flex-wrap: nowrap;
    height: 56px;
    margin-left: 16px;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .secondary-menu::-webkit-scrollbar {
    display: none;
  }

  .sub-menu-item {
    flex-shrink: 0;
    height: 32px;
    padding: 0 10px;
    font-size: 13px;
    line-height: 32px;
    white-space: nowrap;
  }
}

@media (width <= 480px) {
  .header-content {
    padding: 0 8px;
  }

  .logo {
    margin-right: 15px;
    font-size: 14px;
  }

  .logo-img {
    height: 32px;
    margin-right: 4px;
  }

  .menu-item {
    padding: 0 8px;
    font-size: 13px;
  }

  .menu-divider {
    margin: 0 8px;
  }

  .sub-menu-item {
    padding: 0 8px;
    margin-right: 4px;
    font-size: 11px;
  }
}

.layout {
  display: flex;
  flex-direction: column;
}

.header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;

  &.index-bg {
    background-color: rgb(255 255 255 / 70%);
    border-bottom: 1px solid rgb(255 255 255 / 70%);
  }
}

.mega-menu-container {
  position: sticky;
  top: 60px;
  z-index: 999;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 60px;
  padding: 0 20px;
}

.logo {
  display: flex;
  flex-shrink: 0; /* 防止压缩 */
  align-items: center;
  margin-right: 12px;
  font-size: 22px;
  font-weight: 600;
  color: #1d2129;
  letter-spacing: -0.025em;
}

.logo-img {
  width: 48px;
  height: 48px;
  background-image: url("@/assets/images/logo.png");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 32px 32px;
}

.primary-menu {
  display: flex;
  align-items: center;
}

.menu-divider {
  width: 1px;
  height: 20px;
  margin: 0 6px;
  background-color: #e4e7ed;
}

.menu-item {
  display: flex;
  gap: 8px;
  align-items: center;
  width: fit-content;
  height: 30px;
  padding: 0 8px;
  margin: 5px 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 30px;
  color: #1d2129;
  cursor: pointer;
  outline: none !important;
  background-color: #f5f7fa;
  border: none !important;
  border-radius: 6px;
  transition: all 0.3s;
}

.menu-item:hover {
  background-color: #e8ebf0;
}

.menu-icon {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  color: #86909c;
}

.menu-item:focus {
  outline: none !important;
  border: none !important;
}

/* 下拉菜单样式 */
.el-dropdown {
  margin-right: 8px;
}

.el-dropdown:last-child {
  margin-right: 0;
}

.el-dropdown-menu__item.is-active {
  color: #fff;
  background-color: #409eff;
}

:deep(.el-dropdown-menu__item.disabled) {
  color: $disabled-color;
  background-color: #fff;
}

.el-dropdown-menu__item.is-active:hover {
  background-color: #337ecc;
}

/* 移除Element Plus默认的焦点边框 */
.el-dropdown .el-dropdown-link:focus,
.el-dropdown .el-dropdown-link:focus-visible {
  outline: none !important;
  border: none !important;
  box-shadow: none !important;
}

.el-dropdown:focus,
.el-dropdown:focus-visible {
  outline: none !important;
  border: none !important;
  box-shadow: none !important;
}

.menu-item span:focus,
.menu-item span:focus-visible {
  outline: none !important;
  border: none !important;
  box-shadow: none !important;
}

/* 二级菜单样式 */
.secondary-menu {
  display: flex;
  align-items: center;
  height: 60px;
}

.sub-menu-item {
  position: relative;
  height: 40px;
  padding: 0 12px;
  margin-right: 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 40px;
  color: #1d2129;
  text-decoration: none;
  transition: all 0.3s;
}

.sub-menu-item:hover {
  font-weight: 600;
  color: $main-color;
}

.sub-menu-item.active {
  font-weight: 600;
  color: $main-color;
}

.sub-menu-item.disabled {
  font-weight: normal;
  color: $disabled-color;
  cursor: not-allowed;
}

.main-content {
  flex: 1;
  padding: 12px 16px;
  background-color: #f5f5f5;
}

.main-content.no-padding {
  padding: 0;
  background-color: #fff;
}
</style>
