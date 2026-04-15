<template>
  <div class="w-full">
    <div class="flex items-center justify-between mb-[16px]">
      <ButtonTab v-model:value="filterTab" :source="amtourceList" />
      <el-radio-group v-model="unitType">
        <el-radio v-for="item in unitList" :key="item.value" v-bind="item" />
      </el-radio-group>
    </div>
    <el-scrollbar>
      <div class="flex items-center gap-[12px]">
        <ShopCard
          v-for="item in getCardResult()"
          :key="item.dict_key"
          v-model:card="card"
          :card-item="item"
          :unitType="unitType"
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
      :unitType="unitType"
      :m_type="m_type"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, onMounted, computed } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import ShopCard from "@/views/components/shopCard.vue";
import SaleTable from "@/views/components/saleTable/index.vue";
import { type KeyDictRes } from "@/api/dict";
import {
  getOnlineSaleDetailTableDay,
  getOnlineSaleDetailTableWeek,
  getOnlineSaleDetailTableMonth,
  getOnlineSaleDetailTableCustom,
  getOnlineSaleAmtDay,
  getOnlineSaleAmtWeek,
  getOnlineSaleAmtMonth,
  getOnlineSaleAmtCustom,
  getOnlineSaleDetailTableSeriesDay,
  getOnlineSaleDetailTableSeriesWeek,
  getOnlineSaleDetailTableSeriesMonth,
  getOnlineSaleDetailTableSeriesCustom
} from "@/api/sales/online";
import { DateTypeCode, DictOnlineCode } from "@/utils/staticData";
import { getKeyDict } from "@/api/dict";

type Prop = {
  cardList: KeyDictRes[];
  opts: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = defineProps<Prop>();

const filterTab = ref(DictOnlineCode.CHANNEL);
const amtourceList = ref([
  {
    label: "渠道",
    value: DictOnlineCode.CHANNEL
  },
  {
    label: "品类",
    value: DictOnlineCode.CATEGORY
  },
  {
    label: "店铺",
    value: DictOnlineCode.SHOP_NAME
  },
  {
    label: "价格带",
    value: DictOnlineCode.PRICE_BRAND
  }
]);

const radio = ref("budget");
const radioList = ref([
  {
    label: "目标达成",
    value: "budget"
  },
  {
    label: "同比增长",
    value: "yoy"
  },
  {
    label: "销售占比",
    value: "proportion"
  }
]);

const unitType = ref("万");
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

enum RadioType {
  budget = "目标",
  yoy = "同比",
  proportion = "占比"
}

const card = ref("");
const sourceDictList = ref([]); // 渠道
const sourceList = ref([]);
const categoryDictList = ref([]); // 品类
const categoryList = ref([]);
const shopDictList = ref([]); // 店铺
const shopNameList = ref([]);
const priceBrandList = ref([]);
const priceDictList = ref([]);

watch(radio, () => {
  initDataTable();
});

const m_type = computed(() => {
  return unitList.value.find(val => val.value === unitType.value)?.key;
});

watch(filterTab, async (val: string) => {
  if (!card.value && val !== amtourceList.value[1].value) {
    initDataTable();
  }
  switch (val) {
    case amtourceList.value[0].value:
      card.value = "";
      if (sourceDictList.value.length === 0) {
        getKeyDict({ type: amtourceList.value[0].value }).then(async res => {
          sourceDictList.value = res.data || [];
          sourceList.value = await initSourceDataList(sourceDictList.value);
        });
      } else {
        initSourceCardList();
      }
      break;
    case amtourceList.value[1].value:
      if (categoryDictList.value.length === 0) {
        getKeyDict({ type: amtourceList.value[1].value }).then(async res => {
          categoryDictList.value = res.data || [];
          categoryList.value = await initSourceDataList(categoryDictList.value);
          if (!card.value) {
            card.value = categoryList.value[0]?.dict_key || "";
          }
        });
      } else {
        await initSourceCardList(() => {
          card.value = categoryList.value[0]?.dict_key || "";
        });
      }
      break;
    case amtourceList.value[2].value:
      card.value = "";
      if (shopDictList.value.length === 0) {
        getKeyDict({ type: amtourceList.value[2].value }).then(async res => {
          shopDictList.value = res.data || [];
          shopNameList.value = await initSourceDataList(shopDictList.value);
        });
      } else {
        initSourceCardList();
      }
      break;
    case amtourceList.value[3].value:
      card.value = "";
      if (priceDictList.value.length === 0) {
        getKeyDict({ type: amtourceList.value[3].value }).then(async res => {
          priceDictList.value = res.data || [];
          priceBrandList.value = await initSourceDataList(priceDictList.value);
        });
      } else {
        initSourceCardList();
      }
      break;
  }
});

watch(card, () => {
  initDataTable();
});

watch(
  () => props.opts,
  () => {
    initDataTable();
    initSourceCardList();
  },
  { deep: true }
);

watch(unitType, () => {
  initDataTable();
  initSourceCardList();
});

const tableData = ref([]);

const tableHeaders = ref([]);

// 初始化渠道指标卡
const initSourceCardList = async (cb?: Function) => {
  switch (filterTab.value) {
    case amtourceList.value[0].value:
      sourceList.value = await initSourceDataList(sourceDictList.value);
      break;
    case amtourceList.value[1].value:
      categoryList.value = await initSourceDataList(categoryDictList.value);
      break;
    case amtourceList.value[2].value:
      shopNameList.value = await initSourceDataList(shopDictList.value);
      break;
    case amtourceList.value[3].value:
      priceBrandList.value = await initSourceDataList(priceDictList.value);
      break;
  }
  cb && cb();
};

// 初始化table的展示数据
const initDataTable = () => {
  let def;
  const opts = {
    category: getCardResult().find(val => val.dict_key === card.value)?.dict_value || "",
    data_tab: filterTab.value,
    data_channel: card.value,
    data_type: radio.value,
    measure_type: m_type.value
  };
  if (filterTab.value === amtourceList.value[1].value) {
    if (props.opts.tab === DateTypeCode.DAY) {
      def = getOnlineSaleDetailTableSeriesDay({
        ...opts
      });
    } else if (props.opts.tab === DateTypeCode.WEEK) {
      def = getOnlineSaleDetailTableSeriesWeek({
        ...opts
      });
    } else if (props.opts.tab === DateTypeCode.MONTH) {
      def = getOnlineSaleDetailTableSeriesMonth({
        ...opts,
        year_month: props.opts.month
      });
    } else if (props.opts.tab === DateTypeCode.CUSTOM) {
      def = getOnlineSaleDetailTableSeriesCustom({
        ...opts,
        start_dt: props.opts.dateRange[0],
        end_dt: props.opts.dateRange[1]
      });
    }
  } else {
    if (props.opts.tab === DateTypeCode.DAY) {
      def = getOnlineSaleDetailTableDay({
        ...opts
      });
    } else if (props.opts.tab === DateTypeCode.WEEK) {
      def = getOnlineSaleDetailTableWeek({
        ...opts
      });
    } else if (props.opts.tab === DateTypeCode.MONTH) {
      def = getOnlineSaleDetailTableMonth({
        ...opts,
        year_month: props.opts.month
      });
    } else if (props.opts.tab === DateTypeCode.CUSTOM) {
      def = getOnlineSaleDetailTableCustom({
        ...opts,
        start_dt: props.opts.dateRange[0],
        end_dt: props.opts.dateRange[1]
      });
    }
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

// 切换tab获取下方渠道列表
const initSourceList = (opts: { channel: string; measure_type?: string }) => {
  if (props.opts.tab === DateTypeCode.DAY) {
    return getOnlineSaleAmtDay(opts);
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    return getOnlineSaleAmtWeek(opts);
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    return getOnlineSaleAmtMonth(Object.assign(opts, { year_month: props.opts.month }));
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    return getOnlineSaleAmtCustom(
      Object.assign(opts, {
        start_dt: props.opts.dateRange[0],
        end_dt: props.opts.dateRange[1]
      })
    );
  }
};

// 渠道数据初始化
const initSourceDataList = async (list: KeyDictRes[]) => {
  return await Promise.all(
    list.map(async item => {
      const { data } = await initSourceList({
        channel: item.dict_key,
        measure_type: unitList.value.find(val => val.value === unitType.value)?.key
      });
      const result = data?.length > 0 ? data[0] : {};
      return Object.assign({}, item, result);
    })
  );
};

// 获取卡片列表
const getCardResult = () => {
  switch (filterTab.value) {
    case DictOnlineCode.CHANNEL:
      return sourceList.value.length > 0 ? sourceList.value : props.cardList;
    case DictOnlineCode.CATEGORY:
      return categoryList.value;
    case DictOnlineCode.SHOP_NAME:
      return shopNameList.value;
    case DictOnlineCode.PRICE_BRAND:
      return priceBrandList.value;
  }
};

onMounted(() => {
  getKeyDict({ type: DictOnlineCode.CHANNEL }).then(async res => {
    sourceDictList.value = res.data || [];
  });
  initDataTable();
});
</script>
