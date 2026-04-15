<template>
  <div class="stat-card-container">
    <div v-for="(item, index) in dataList" :key="index" class="stat-card-item">
      <div class="stat-label">{{ item.label }}</div>
      <div class="stat-content">
        <span class="stat-value" :style="{ color: item.valueColor || '#06C913' }">
          {{ formatValue(item.value, item.unit) }}
        </span>
        <span
          v-if="item.compareValue !== undefined"
          class="stat-compare"
          :class="[getCompareClass(item.compareValue)]"
        >
          同比：{{ formatCompareValue(item.compareValue) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatNum, mul } from "@/utils/caculate";

// 定义数据项接口
interface StatItem {
  label: string; // 标签，如"线下总零售额"
  value: number; // 数值
  unit?: string; // 单位，如"亿"、"万"、"%"
  compareValue?: number; // 同比值（小数，如 0.001 表示 0.1%）
  valueColor?: string; // 数值颜色
}

// 定义组件 Props 接口
interface Props {
  dataList?: StatItem[];
}

const props = withDefaults(defineProps<Props>(), {
  dataList: () => [
    {
      label: "线下总零售额",
      value: 20.51,
      unit: "亿",
      compareValue: 0.001,
      valueColor: "#06C913"
    },
    {
      label: "线下总零售量",
      value: 60.57,
      unit: "万",
      compareValue: 0.005,
      valueColor: "#06C913"
    },
    {
      label: "线下均价",
      value: 3391,
      unit: "",
      compareValue: -0.004,
      valueColor: "#D9001B"
    }
  ]
});

// 格式化数值
const formatValue = (value: number, unit?: string): string => {
  if (value === undefined || value === null) return "-";

  // 如果单位是百分比
  if (unit === "%") {
    return new Intl.NumberFormat("zh-CN").format(mul(value, 100)) + "%";
  }

  // 使用项目统一的格式化方法处理万和亿
  if (unit === "万" || unit === "亿") {
    // formatNum 会自动处理万转亿的逻辑
    const result = formatNum(value, unit);
    return result || "-";
  }

  // 其他情况，添加千分位
  const formattedNum = new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(value);

  return unit ? `${formattedNum}${unit}` : formattedNum;
};

// 格式化同比值（百分比）
const formatCompareValue = (value: number): string => {
  if (value === undefined || value === null) return "-";

  // 使用 mul 函数精确计算百分比
  const percentage = mul(value, 100);
  const sign = percentage >= 0 ? "+" : "";

  // 使用 Intl.NumberFormat 格式化数字
  return `${sign}${new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(percentage)}%`;
};

// 获取同比值的样式类
const getCompareClass = (value: number): string => {
  if (value > 0) return "compare-positive";
  if (value < 0) return "compare-negative";
  return "compare-neutral";
};
</script>

<style lang="scss" scoped>
.stat-card-container {
  display: flex;
  gap: 80px;
  align-items: center;
}

.stat-card-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-label {
  font-size: 14px;
  font-weight: normal;
  line-height: 20px;
  color: #333;
}

.stat-content {
  display: flex;
  gap: 20px;
  align-items: baseline;
}

.stat-value {
  font-family: "DIN Alternate", Arial, sans-serif;
  font-size: 32px;
  font-weight: 600;
  line-height: 40px;
}

.stat-compare {
  font-size: 14px;
  line-height: 20px;

  &.compare-positive {
    color: #06c913;
  }

  &.compare-negative {
    color: #d9001b;
  }

  &.compare-neutral {
    color: #adadad;
  }
}
</style>
