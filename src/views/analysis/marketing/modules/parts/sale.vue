<template>
  <ButtonTab v-model:value="filterTab" class="mb-[16px]" :source="amtourceList" />
  <el-scrollbar>
    <div class="flex items-center gap-[12px]">
      <ShopCard
        v-for="item in getCardResult()"
        :key="item.dict_key"
        v-model:card="card"
        :tab="amtourceList.find(val => val.value === filterTab).label"
        :card-item="item"
        :is-active="card === item.dict_key"
      />
    </div>
  </el-scrollbar>
  <el-radio-group v-model="radio" class="mt-[20px] mb-[20px]">
    <el-radio v-for="item in radioList" :key="item.value" v-bind="item" />
  </el-radio-group>
  <SaleTable
    v-model:table-data="tableData"
    :isPercent="radio !== 'budget'"
    :table-headers="tableHeaders"
    :typeTitle="RadioType[radio]"
    :opts="opts"
    :dataType="radio"
    :tab="filterTab"
    :channel="card"
  />
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import ShopCard from "@/views/components/shopCard.vue";
import SaleTable from "@/views/analysis/components/saleTable/index.vue";
import { DateTypeCode, DictSaleCode } from "@/utils/staticData";
import { getKeyDict, type KeyDictRes } from "@/api/dict";
import {
  getOperationsSaleAmtDay,
  getOperationsSaleAmtWeek,
  getOperationsSaleAmtMonth,
  getOperationsSaleAmtCustom,
  getOperationsDetailTableDay,
  getOperationsDetailTableWeek,
  getOperationsDetailTableMonth,
  getOperationsDetailTableCustom
} from "@/api/analysis/onlineShop";

defineOptions({
  name: "AnalysisMarketingSale"
});

type Prop = {
  opts: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = defineProps<Prop>();

const filterTab = ref("channel_level1");
const amtourceList = ref([
  { label: "渠道", value: "channel_level1" },
  { label: "品类", value: "category" }
]);

const channelDictList = ref([]);
const categoryDictList = ref([]);

const categoryList = ref([]);
const channelList = ref([]);

const tableData = ref([]);
const tableHeaders = ref([]);

const radio = ref("budget");
const radioList = ref([
  { label: "目标达成", value: "budget" },
  { label: "同比增长", value: "yoy" },
  { label: "销售占比", value: "proportion" }
]);
const card = ref("");

enum RadioType {
  budget = "目标",
  yoy = "同比",
  proportion = "占比"
}

watch(radio, () => {
  initDataTable();
});

watch(filterTab, (val: string) => {
  card.value = "";
  switch (val) {
    case amtourceList.value[0].value:
      if (channelDictList.value.length === 0) {
        getKeyDict({ type: amtourceList.value[0].value }).then(async res => {
          channelDictList.value = res.data || [];
          channelList.value = await initSourceDataList(channelDictList.value);
        });
      }
      break;
    case amtourceList.value[1].value:
      if (categoryDictList.value.length === 0) {
        getKeyDict({ type: amtourceList.value[1].value }).then(async res => {
          categoryDictList.value = res.data || [];
          categoryList.value = await initSourceDataList(categoryDictList.value);
        });
      }
      break;
  }

  initDataTable();
});

watch(card, () => {
  initDataTable();
});

watch(
  () => props.opts,
  async () => {
    initDataTable();
    channelList.value = await initSourceDataList(channelList.value);
    categoryList.value = await initSourceDataList(categoryDictList.value);
  },
  { deep: true }
);

onMounted(() => {
  getKeyDict({ type: DictSaleCode.CHANNEL }).then(async res => {
    channelDictList.value = res.data || [];
    channelList.value = await initSourceDataList(channelDictList.value);
  });
  initDataTable();
});

const initDataTable = () => {
  let def;
  const opts = {
    category: getCardResult().find(val => val.dict_key === card.value)?.dict_value || "",
    data_tab: filterTab.value,
    data_channel: card.value,
    data_type: radio.value
  };
  if (props.opts.tab === DateTypeCode.DAY) {
    def = getOperationsDetailTableDay({
      ...opts
    });
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    def = getOperationsDetailTableWeek({
      ...opts
    });
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    def = getOperationsDetailTableMonth({
      ...opts,
      year_month: props.opts.month
    });
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOperationsDetailTableCustom({
      ...opts,
      start_dt: props.opts.dateRange[0],
      end_dt: props.opts.dateRange[1]
    });
  }
  def.then(res => {
    const result = res.data?.list || [];
    tableData.value = result.filter(item => {
      item.optCategory = item.category;
      return item.td_data.some(val => val.sale_amt > 0);
    });
    tableHeaders.value = result[0]?.td_data.map(item => item.dt) || [];
  });
};

// 获取卡片列表
const getCardResult = () => {
  switch (filterTab.value) {
    case DictSaleCode.CHANNEL:
      return channelList.value;
    case DictSaleCode.CATEGORY:
      return categoryList.value;
  }
};

// 渠道数据初始化
const initSourceDataList = async (list: KeyDictRes[]) => {
  return await Promise.all(
    list.map(async item => {
      const { data } = await initSourceList({ channel: item.dict_key, type: filterTab.value });
      const result = data?.length > 0 && data[0].sales_amt > 0 ? data[0] : {};
      return Object.assign({}, item, result);
    })
  );
};

// 切换tab获取下方渠道列表
const initSourceList = (opts: { channel: string; type: string }) => {
  if (props.opts.tab === DateTypeCode.DAY) {
    return getOperationsSaleAmtDay(opts);
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    return getOperationsSaleAmtWeek(opts);
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    return getOperationsSaleAmtMonth(Object.assign(opts, { year_month: props.opts.month }));
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    return getOperationsSaleAmtCustom(
      Object.assign(opts, {
        start_dt: props.opts.dateRange[0],
        end_dt: props.opts.dateRange[1]
      })
    );
  }
};
</script>

<!-- <style lang="scss" scoped></style> -->
