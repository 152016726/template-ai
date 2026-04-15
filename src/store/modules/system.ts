import { defineStore } from "pinia";
import { BASE_FONTSIZE } from "@/utils/staticData";
import { store } from "@/store";

export const useSystemStore = defineStore("system-store", {
  state: () => ({
    rootSize: BASE_FONTSIZE, // 根节点字体大小 25大屏 23.75中屏 22.5小屏
    radio: 1, // 伸缩比例
    globalLoading: false, // 全局的loading状态
    isShowBottom: true, // 是否显示底部的公司信息
    totalIndicators: 0, // 总共指标
    businessIndicators: 0, // 经营指标
    operationIndicators: 0 // 运营指标
  }),
  getters: {},
  actions: {
    setLoading(flag: boolean) {
      this.globalLoading = flag;
    },
    setRootSize(rootSize) {
      this.rootSize = rootSize;
    },
    setIsShowBottom(flag: boolean) {
      this.isShowBottom = flag;
    },
    setTotalIndicators(num: number) {
      this.totalIndicators = num;
    },
    setBusinessIndicators(num: number) {
      this.businessIndicators = num;
    },
    setOperationIndicators(num: number) {
      this.operationIndicators = num;
    }
  }
});

// Need to be used outside the setup
export function useSystemStoreWithOut() {
  return useSystemStore(store);
}
