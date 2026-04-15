import type { VueNode } from "ant-design-vue/lib/_util/type";

export interface DiyNotificationArgsProps {
  message?: string;
  title?: string;
  dangerouslyUseHTMLString?: VueNode | (() => VueNode);
  type?: string;
  customClass?: string;
  duration?: number | null;
  icon?: VueNode | (() => VueNode);
  position?: string;
  showClose?: boolean;
  onClose?: () => void;
  onClick?: () => void;
  offset?: number;
  appendTo?: () => HTMLElement;
  zIndex?: number;
  closeIcon?: VueNode | (() => VueNode);
}
