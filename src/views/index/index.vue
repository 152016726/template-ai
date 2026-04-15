<script setup lang="ts">
import { ref } from "vue";
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import { useRouter } from "vue-router";

const router = useRouter();

defineOptions({
  name: "Index"
});

const activeName = ref("1");

const list = [
  {
    title: "服务安装看板",
    version: "v1.0",
    content:
      " 每日自动更新呈现工单量（完工、未完工、取消率）24小时完成率、及时率等数据，从区域、网点的维度打开看工单的统计",
    date: "2026/03/13",
    url: "/service/install"
  },
  {
    title: "服务维修看板",
    version: "v1.0",
    content:
      "呈现维修工单情况（完工、未完工、取消工单数），24小时完成率、预约及时率、配件供应及时率、一次性上门维修解决率等指标，从区域、网点的维度往下打开工单情况",
    date: "2026/03/13",
    url: "/service/maintenance"
  },
  {
    title: "营销总览-月",
    version: "v1.0",
    content:
      "财务月开票口径数据，含销售额、均价、毛利率，达成、同比、同期情况，从渠道的维度、品类的维度、看战略品达成、超净货盘达成",
    date: "2026/02/10",
    url: "/sales/sale"
  },
  {
    title: "营销总览-日",
    version: "v1.0",
    content: "出库等日销售口径，含销售额、均价、毛利率，达成、同比、同期情况，分析维度同月报",
    date: "2026/02/10",
    url: "/sales/period"
  },
  {
    title: "线上市场分析",
    version: "v1.0",
    content: "从大盘维度、品牌维度、价格段维度、单品维度看市占、均价、销量",
    date: "2026/02/10",
    url: "/sales/analysis"
  },
  {
    title: "极致PK",
    version: "v1.0",
    content:
      "依托飞书多维表格构建公司PK汇总看板，包含战略商品PK、线下销售龙虎榜、新品及时率PK等看板",
    date: "2026/02/10",
    url: "/analysis/pk"
  },
  {
    title: "线上业务看板",
    version: "v1.0",
    content:
      "线上业务概览总表，多维度分析销售增长、目标达成，产品单品TOP情况，以及线上市场占有率情况",
    date: "2025/9/28",
    url: "/sales/online"
  },
  {
    title: "营销驾驶舱",
    version: "v1.0",
    content: "公司级营销看板，包含线上线下销售额、以及销售相关公司经营指标卡达成情况",
    date: "2025/10/27",
    url: "/sales/online"
  }
];

const handleClick = (item: any) => {
  router.push(item.url);
};
</script>

<template>
  <div>
    <div class="ml-[60px] pt-[100px] pb-[100px]">
      <h1 class="mb-[13px] text-[36px]">洞悉业务经营问题，一触赢得先机</h1>
      <p class="color-adadad text-[14px] leading-[21px] flex items-center mb-[20px]">
        <i class="i-svg:tag text-[21px] mr-[2px]" />
        产品定位：面向集团决策层、管理层、运营层所有员工统一看数用数平台，包含看板、自助分析、智能决策
      </p>
      <el-tabs v-model="activeName" class="index-tab" type="card">
        <el-tab-pane name="1" label="看板上新" lazy>
          <div class="bg-[#fff] w-[861px] h-[325px] rounded-[10px] p-[20px]">
            <Swiper
              :modules="[Autoplay]"
              :slides-per-view="8"
              :spaceBetween="10"
              autoplay
              direction="vertical"
              loop
            >
              <SwiperSlide v-for="(item, index) in list" :key="index">
                <div class="flex items-center">
                  <div
                    class="flex w-[8px] h-[8px] rounded-[4px] border border-[#d61421] border-solid items-center justify-center mr-[4px]"
                  >
                    <div class="flex w-[6px] h-[6px] rounded-[3px] bg-[#d61421]" />
                  </div>
                  <a
                    href="javascript:void(0)"
                    class="mr-[4px] text-[12px] text-[#333] singe-line"
                    :title="item.title"
                    @click.prevent.stop="handleClick(item)"
                  >
                    {{ item.title }}
                  </a>
                  <span
                    class="block h-[16px] leading-[16px] text-[12px] pr-[5px] pl-[5px] text-[#fff] bg-[#d61421]"
                  >
                    {{ item.version }}
                  </span>
                  <div class="w-[1px] h-[12px] bg-[#adadad] ml-[6px] mr-[6px]" />
                  <div class="flex flex-1 justify-between items-center">
                    <div class="flex-1 singe-line text-[12px] color-adadad" style="width: 300px">
                      {{ item.content }}
                    </div>
                    <div class="color-adadad text-[12px]">
                      {{ item.date }}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </el-tab-pane>
        <el-tab-pane name="2" label="联系我们" lazy>
          <div class="bg-[#fff] w-[861px] h-[325px] rounded-[10px] p-[20px]">
            <div class="mb-[21px]">
              <p class="font-bold mb-[14px] mr-[5px] text-[#000] text-[12px]">数据经营团队</p>
              <div class="flex items-center gap-[40px]">
                <div class="flex items-center text-[#000] text-[12px]">
                  <i class="i-svg:wechat text-[18px] mr-[5px] top-[2px] relative" />
                  <span>数字与信息化</span>
                  <div class="w-[1px] h-[12px] bg-[#adadad] ml-[6px] mr-[6px]" />
                  <span>张纬宇</span>
                </div>

                <div class="flex items-center text-[#000] text-[12px]">
                  <i class="i-svg:wechat text-[18px] mr-[5px] top-[2px] relative" />
                  <span>数字与信息化</span>
                  <div class="w-[1px] h-[12px] bg-[#adadad] ml-[6px] mr-[6px]" />
                  <span>李竞斌</span>
                </div>
              </div>
            </div>
            <div>
              <p class="font-bold mb-[14px] mr-[5px] text-[#000] text-[12px]">销售数字化运营团队</p>
              <div class="flex items-center gap-[40px]">
                <div class="flex items-center text-[#000] text-[12px]">
                  <i class="i-svg:wechat text-[18px] mr-[5px] top-[2px] relative" />
                  <span>营销平台-线上营销平台</span>
                  <div class="w-[1px] h-[12px] bg-[#adadad] ml-[6px] mr-[6px]" />
                  <span>宋利</span>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
    <!-- <div
      class="flex items-center justify-between bg-[#ffffff] pt-[20px] pb-[20px] pl-[40px] pr-[60px]"
    >
      <div v-for="item in 4" :key="item" class="flex items-center">
        <div class="w-[60px] h-[60px] bg-[#d61421]" />
        <div class="flex flex-col ml-[15px]">
          <span class="text-[18px] mb-[5px]">产品生命周期管理</span>
          <span>经营驾驶舱</span>
        </div>
      </div>
    </div> -->
  </div>
</template>
<style lang="scss" scoped>
.index-tab {
  :deep() {
    .el-tabs__header {
      border: none;
    }

    .el-tabs__nav {
      border: none;
    }

    .el-tabs__item {
      height: auto;
      padding: 7px 14px;
      font-size: 14px;
      border: none;

      &.is-active {
        color: #fff;
        background-color: $main-color;
        border: none;
        border-radius: 20px;
        transition: none;
      }
    }
  }
}

.swiper {
  height: 200px;
}

.singe-line {
  display: block;
  width: 75px;
}
</style>
