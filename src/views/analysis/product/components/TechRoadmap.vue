<template>
  <div class="tech-roadmap-container w-full h-[600px] bg-white p-4">
    <VueEcharts ref="echartsRef" :options="chartOptions" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import VueEcharts from "@/components/VueEcharts";

const legendBrands = [
  { name: "万家乐", color: "#D9001B" },
  { name: "美的", color: "#1890FF" },
  { name: "海尔", color: "#68B6FF" },
  { name: "万和", color: "#F76B1C" },
  { name: "华帝", color: "#666666" },
  { name: "林内", color: "#52C41A" }
];

const quarters = [
  "2025年Q1",
  "2025年Q2",
  "2025年Q3",
  "2025年Q4",
  "2026年Q1",
  "2026年Q2",
  "2026年Q3",
  "2026年Q4"
];

const techTypes = ["燃气、电热", "废气式", "机械系", "加热块"];

// Mock data
interface TechItem {
  id: number;
  type: string;
  brand: string;
  name: string;
  quarter: string; // e.g., '2025年Q4'
  top: number; // 0-100 percentage vertical position in the row
}

const techItems = ref<TechItem[]>([
  {
    id: 1,
    type: "燃气、电热",
    brand: "万家乐",
    name: "二代加热技术",
    quarter: "2026年Q4",
    top: 30
  },
  {
    id: 2,
    type: "废气式",
    brand: "万家乐",
    name: "高效助燃防风技术",
    quarter: "2026年Q2",
    top: 50
  },
  {
    id: 3,
    type: "机械系",
    brand: "万家乐",
    name: "二代加热技术",
    quarter: "2025年Q2",
    top: 30
  },
  {
    id: 4,
    type: "机械系",
    brand: "美的",
    name: "xxxx技术",
    quarter: "2025年Q2",
    top: 60
  },
  {
    id: 5,
    type: "机械系",
    brand: "美的",
    name: "xxxx技术",
    quarter: "2025年Q4",
    top: 50
  },
  {
    id: 6,
    type: "机械系",
    brand: "林内",
    name: "二代加热技术",
    quarter: "2026年Q2",
    top: 50
  },
  {
    id: 7,
    type: "加热块",
    brand: "万家乐",
    name: "一代加热技术",
    quarter: "2025年Q1",
    top: 20
  },
  {
    id: 8,
    type: "加热块",
    brand: "美的",
    name: "xxxx技术",
    quarter: "2025年Q1",
    top: 20
  },
  {
    id: 9,
    type: "加热块",
    brand: "海尔",
    name: "一代加热技术风神技术",
    quarter: "2025年Q1",
    top: 45
  },
  {
    id: 10,
    type: "加热块",
    brand: "海尔",
    name: "二代加热技术风神技术",
    quarter: "2025年Q1",
    top: 70
  },
  {
    id: 11,
    type: "加热块",
    brand: "万和",
    name: "即时加热",
    quarter: "2025年Q1",
    top: 90
  }
]);

// Helper to reverse types so index 0 is at bottom for chart logic, but we want "燃气、电热" at top.
// Chart Y Axis (value): 0 at bottom.
// techTypes: [Top, ..., Bottom]
// We want to map "Bottom" (index 3) to value range [0, 1].
const reversedTypes = computed(() => [...techTypes].reverse());

const chartOptions = computed(() => {
  const series = legendBrands.map(brand => {
    // Filter items for this brand
    const items = techItems.value.filter(item => item.brand === brand.name);

    // Map to series data
    const data = items.map(item => {
      // Calculate Y value
      // 1. Find index of type in reversed list
      const typeIndex = reversedTypes.value.indexOf(item.type);
      // 2. Add offset based on 'top'.
      // Original 'top' is % from TOP of the row.
      // In our Y-axis (0 at bottom):
      // Row bottom is typeIndex. Row top is typeIndex + 1.
      // Position = (typeIndex + 1) - (item.top / 100)
      let yVal = -1;
      if (typeIndex !== -1) {
        yVal = typeIndex + 1 - item.top / 100;
      }

      return {
        name: item.name,
        value: [item.quarter, yVal], // [X Category, Y Value]
        // Store original item for tooltip/formatting if needed
        original: item
      };
    });

    return {
      name: brand.name,
      type: "scatter",
      symbolSize: 10, // Adjust size as needed
      itemStyle: {
        color: brand.color
      },
      label: {
        show: true,
        position: "right",
        formatter: "{b}", // Show data name (item.name)
        color: "#333",
        fontSize: 12,
        distance: 5
      },
      data: data
    };
  });

  return {
    backgroundColor: "#fff",
    tooltip: {
      trigger: "item",
      formatter: (params: any) => {
        const item = params.data.original;
        return `
          <div style="margin-bottom: 4px; font-weight: bold;">${item.brand}</div>
          <div>技术: ${item.name}</div>
          <div>类型: ${item.type}</div>
          <div>时间: ${item.quarter}</div>
        `;
      }
    },
    legend: {
      data: legendBrands.map(b => b.name),
      right: "center",
      top: 10,
      icon: "circle",
      itemGap: 24,
      textStyle: {
        color: "#666"
      }
    },
    grid: {
      top: 60,
      left: 120, // Space for Y labels
      right: 150, // Space for right labels
      bottom: 40,
      containLabel: false
    },
    xAxis: {
      type: "category",
      data: quarters,
      boundaryGap: true, // Center points in the band
      axisLine: {
        lineStyle: {
          color: "#eee"
        }
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: "#666",
        interval: 0
      },
      splitLine: {
        show: false,
        lineStyle: {
          type: "dashed",
          color: "#eee"
        }
      }
    },
    yAxis: [
      // Primary Value Axis for positioning
      {
        type: "value",
        min: 0,
        max: techTypes.length,
        interval: 1,
        splitLine: {
          show: true,
          lineStyle: {
            type: "dashed",
            color: "#eee" // Solid lines for rows
          }
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: "#eee"
          }
        },
        axisLabel: {
          show: false // We use the second axis for labels
        }
      },
      // Secondary Category Axis for Labels
      {
        type: "category",
        data: reversedTypes.value,
        position: "left",
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          margin: 16,
          color: "#333",
          fontWeight: 500
        },
        boundaryGap: true // Match the value axis bands
      }
    ],
    series: series
  };
});
</script>

<style lang="scss" scoped>
.tech-roadmap-container {
  /* Ensure container has dimensions */
}
</style>
