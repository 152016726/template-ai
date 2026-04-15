<template>
  <div class="w-full">
    <div class="flex items-center justify-between mb-[20px]">
      <ButtonTab v-model:value="category" :source="categoryList" />
      <el-radio-group v-model="data_type">
        <el-radio v-for="item in unitList" :key="item.value" v-bind="item" />
      </el-radio-group>
    </div>
    <div class="flex items-center">
      <el-radio-group v-model="channel">
        <el-radio v-for="item in amtourceList" :key="item.value" v-bind="item" />
      </el-radio-group>
      <el-form class="form ml-[45px]" inline>
        <el-form-item label="上市时间">
          <el-select
            v-model="launch_date"
            filterable
            clearable
            placeholder="请选择内容"
            @change="initData"
          >
            <el-option
              v-for="(item, index) in timeList"
              :key="index"
              :lable="item.launch_time"
              :value="item.launch_time"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="产品型号">
          <el-select
            v-model="model"
            filterable
            multiple
            :multiple-limit="5"
            collapse-tags
            collapse-tags-tooltip
            clearable
            placeholder="请选择内容"
            @change="initData"
          >
            <el-option
              v-for="(item, index) in modelList"
              :key="index"
              :lable="item.model_name"
              :value="item.model_name"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-checkbox v-model="isMatch" label="对比" />
        </el-form-item>
      </el-form>
    </div>
    <div class="w-full flex">
      <SeriesChart
        v-model:value="series"
        :seritesData="seritesData"
        :unit="data_type"
        :title="amtourceList.find(item => item.value === channel)?.label || ''"
      />
      <TrendChart
        :title="isMatch ? model.join(',') : series"
        :trendData="trendData"
        :unit="data_type"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import ButtonTab from "@/views/components/buttonTab.vue";
import SeriesChart from "./components/seriesChart.vue";
import TrendChart from "./components/trendChart.vue";
import { ref, watch, onBeforeMount } from "vue";
import {
  getOnlineSaleSeriesAmtDay,
  getOnlineSaleSeriesAmtTrendDay,
  getOnlineSaleSeriesAmtWeek,
  getOnlineSaleSeriesAmtMonth,
  getOnlineSaleSeriesAmtCustom,
  getOnlineSaleSeriesAmtTrendWeek,
  getOnlineSaleSeriesAmtTrendMonth,
  getOnlineSaleSeriesAmtTrendCustom,
  getOnlineSaleDimLaunchTime,
  getOnlineSaleDimProductModel
} from "@/api/sales/online";
import { DateTypeCode } from "@/utils/staticData";
import { type KeyDictRes, getKeyDict } from "@/api/dict";
import { DictCode } from "@/utils/staticData";

type Prop = {
  opts: {
    tab: string;
    month: string;
    dateRange: string[];
  };
  tabList?: KeyDictRes[];
};

const props = withDefaults(defineProps<Prop>(), {
  tabList: () => []
});

defineOptions({
  name: "ProductPart"
});

const channel = ref("tmall");
const amtourceList = ref<{ label: string; value: string }[]>([]);
const series = ref("");
const seritesData = ref([]);
const trendData = ref([]);
const categoryList = ref([]);
const category = ref("");
const data_type = ref("万");
const unitList = ref([
  {
    label: "销额",
    value: "万",
    key: "amt"
  },
  {
    label: "销量",
    value: "台",
    key: "cnt"
  }
]);
const model = ref([]); // 产品型号
const launch_date = ref(""); // 上市时间
const isMatch = ref(false); // 对比
const timeList = ref([]); // 上市时间列表
const modelList = ref([]); // 型号列表

watch(
  () => props.tabList,
  () => {
    initTabList();
  }
);

watch(
  () => props.opts,
  () => {
    initData();
  },
  { deep: true }
);

watch([isMatch, data_type, channel], () => {
  initData();
});

watch([category, channel, launch_date], () => {
  initModelList();
});

watch(series, val => {
  if (val) {
    isMatch.value = false;
    initTrendChart();
  }
});

watch(category, (cur, prev) => {
  if (prev) initData();
});

onBeforeMount(() => {
  getKeyDict({ type: DictCode.CATEGORY }).then(rsp => {
    const list = [];
    (rsp.data || []).forEach(item => {
      if (item.dict_key !== "other") {
        list.push({
          value: item.dict_key,
          label: item.dict_value
        });
      }
    });
    categoryList.value = list;
    if (categoryList.value.length > 0) {
      category.value = categoryList.value[0].value;
    }
    initData();
    initTabList();
    initOpts();
  });
});

// 初始化获取型号和上市时间
const initOpts = () => {
  getOnlineSaleDimLaunchTime().then(res => {
    timeList.value = res.data || [];
  });
  initModelList();
};

// 初始化型号列表
const initModelList = () => {
  const opts = {
    category: category.value,
    launch_date: launch_date.value
  };
  getOnlineSaleDimProductModel(opts).then(res => {
    modelList.value = res.data || [];
  });
};

const initTabList = () => {
  const result = props.tabList.map(item => ({
    value: item.dict_key,
    label: item.dict_value
  }));
  result.unshift({
    value: "",
    label: "全部"
  });
  amtourceList.value = result;
};

const initData = () => {
  initSeriesChart()
    .then(rsp => {
      seritesData.value = (rsp.data || []).reverse();
      const result = seritesData.value[seritesData.value.length - 1]?.model || "";
      if (seritesData.value.length === 0) {
        series.value = model.value[0];
        trendData.value = [];
        initTrendChart();
      } else {
        if (isMatch.value) {
          initTrendChart();
          series.value = "";
        } else {
          if (result === series.value) {
            initTrendChart();
          }
          series.value = result;
        }
      }
    })
    .catch(() => {
      seritesData.value = [];
      series.value = "";
      trendData.value = [];
    });
};

const initSeriesChart = () => {
  const opts = {
    category: category.value,
    channel: channel.value,
    model: model.value.join(","),
    launch_date: launch_date.value,
    data_type: unitList.value.find(val => val.value === data_type.value)?.key
  };
  if (props.opts.tab === DateTypeCode.DAY) {
    return getOnlineSaleSeriesAmtDay(opts);
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    return getOnlineSaleSeriesAmtWeek(opts);
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    return getOnlineSaleSeriesAmtMonth(Object.assign(opts, { year_month: props.opts.month }));
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    return getOnlineSaleSeriesAmtCustom(
      Object.assign(opts, {
        start_dt: props.opts.dateRange[0],
        end_dt: props.opts.dateRange[1]
      })
    );
  }
};

const initTrendChart = () => {
  const opts = {
    category: category.value,
    channel: channel.value,
    model: isMatch.value ? model.value.join(",") : series.value,
    launch_date: launch_date.value,
    measure_type: unitList.value.find(val => val.value === data_type.value)?.key
  };
  let def;
  if (props.opts.tab === DateTypeCode.DAY) {
    def = getOnlineSaleSeriesAmtTrendDay(opts);
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    def = getOnlineSaleSeriesAmtTrendWeek(opts);
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    def = getOnlineSaleSeriesAmtTrendMonth(Object.assign(opts, { year_month: props.opts.month }));
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOnlineSaleSeriesAmtTrendCustom(
      Object.assign(opts, {
        start_dt: props.opts.dateRange[0],
        end_dt: props.opts.dateRange[1]
      })
    );
  }
  def
    .then(rsp => {
      trendData.value = rsp.data?.list || [];
    })
    .catch(() => {
      trendData.value = [];
    });
};
</script>

<style lang="scss" scoped>
.form {
  :deep(.el-form-item) {
    margin-bottom: 0;

    .el-form-item__label {
      font-size: 14px;
      font-weight: normal;
    }
  }
}
</style>
