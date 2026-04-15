<template>
  <div
    v-if="visible && menuData"
    class="mega-menu-panel"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
  >
    <div class="panel-content">
      <!-- 标题区域 -->
      <div class="panel-header panel-body">
        <div v-for="(value, index) in menuData.titleList" :key="index">
          <a
            v-if="value.path"
            href="javascript:void(0)"
            class="panel-title clickable"
            :class="{ disabled: value.disabled }"
            @click="handleTitleClick(value)"
          >
            <i class="title-icon i-svg:data-sheet" />
            {{ value.title }}
          </a>
          <div v-else class="panel-title" :class="{ disabled: value.disabled }">
            <i class="title-icon i-svg:data-sheet" />
            {{ value.title }}
          </div>
        </div>
      </div>

      <!-- 内容区域 -->
      <div class="panel-body">
        <div v-for="column in menuData.columns" :key="column.title" class="menu-column">
          <div class="column-title">{{ column.title }}</div>
          <ul class="column-links">
            <li v-for="link in column.links" :key="link.title" class="link-item">
              <a
                href="javascript:void(0)"
                class="link"
                :class="{ disabled: !link.enabled }"
                @click.prevent.stop="handleLinkClick(link)"
              >
                <i class="text-[16px] i-svg:data-sheet" />
                {{ link.title }}
                <span v-if="link.hot" class="hot-tag">热门</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRouter } from "vue-router";

export default {
  name: "MegaMenuPanel",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    menuData: {
      type: Object,
      default: null
    }
  },
  emits: ["mouseenter", "mouseleave", "hide-menu"],
  setup() {
    const router = useRouter();

    return { router };
  },
  methods: {
    onMouseEnter() {
      this.$emit("mouseenter");
    },
    onMouseLeave() {
      this.$emit("mouseleave");
    },
    handleTitleClick(item) {
      // 导航到线上销售页面
      this.$router.push(item.path);
      // 触发iframe更新事件
      if (item.iframeSrc) {
        const event = new CustomEvent("updateIframe", {
          detail: { iframeSrc: item.iframeSrc }
        });
        window.dispatchEvent(event);
      }
      // 隐藏悬浮窗
      this.$emit("hide-menu");
    },
    handleLinkClick(link) {
      // 导航到线上销售页面
      this.$router.push(link.path);
      // 触发iframe更新事件
      if (link.iframeSrc) {
        const event = new CustomEvent("updateIframe", {
          detail: { iframeSrc: link.iframeSrc }
        });
        window.dispatchEvent(event);
      }
      // 隐藏悬浮窗
      this.$emit("hide-menu");
    }
  }
};
</script>

<style lang="scss" scoped>
/* 响应式设计 */
@media (width <= 1024px) {
  .panel-body {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }
}

@media (width <= 768px) {
  .panel-content {
    padding: 24px 20px;
  }

  .panel-body {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .column-title {
    margin-bottom: 16px;
    font-size: 16px;
  }

  .link {
    font-size: 14px;
  }
}

.mega-menu-panel {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  z-index: 2000;
  background-color: #fff;
  border: 1px solid #e4e7ed;
  box-shadow: 0 2px 12px rgb(0 0 0 / 10%);
}

.panel-content {
  max-width: 1200px;
  padding: 32px 40px;
  margin: 0 auto;
}

.panel-header {
  margin-bottom: 32px;
}

.panel-title {
  display: flex;
  align-items: center;
  font-size: 15px;
  line-height: 1.5;
  color: #1d2129;
  text-decoration: none;
  transition: color 0.3s;

  &.disabled {
    color: $disabled-color;
    cursor: not-allowed;
  }
}

.panel-title.clickable:hover {
  color: #ff4757;
}

.panel-title.clickable.router-link-active {
  font-weight: 600;
  color: #ff4757;
}

.title-icon {
  width: 16px;
  height: 16px;
  margin-right: 8px;
  color: #86909c;
}

.panel-body {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 60px;
}

.column-title {
  margin-bottom: 24px;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  color: #1d2129;
}

.column-links {
  padding: 0;
  margin: 0;
  list-style: none;
}

.link-item {
  margin-bottom: 16px;
}

.link {
  position: relative;
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 15px;
  line-height: 1.5;
  color: #1d2129;
  text-decoration: none;
  transition: color 0.3s;

  &.disabled {
    color: $disabled-color;
    cursor: not-allowed;
  }
}

.link:hover {
  color: #ff4757;
}

.link.router-link-active {
  font-weight: 600;
  color: #ff4757;
}

.link-icon {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  color: #86909c;
}

.hot-tag {
  padding: 2px 6px;
  margin-left: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  color: #fff;
  background-color: #ff4d4f;
  border-radius: 4px;
}
</style>
