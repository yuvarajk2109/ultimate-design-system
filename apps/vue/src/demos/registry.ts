import type { Component } from 'vue';
import AttachmentDemo from './AttachmentDemo.vue';
import AvatarDemo from './AvatarDemo.vue';
import CalendarDemo from './CalendarDemo.vue';
import CarouselDemo from './CarouselDemo.vue';
import CodeBlockDemo from './CodeBlockDemo.vue';
import ComboboxDemo from './ComboboxDemo.vue';
import CommandDemo from './CommandDemo.vue';
import ContextMenuDemo from './ContextMenuDemo.vue';
import DataTableDemo from './DataTableDemo.vue';
import DatePickerDemo from './DatePickerDemo.vue';
import DialogDemo from './DialogDemo.vue';
import DropdownMenuDemo from './DropdownMenuDemo.vue';
import FileUploadDemo from './FileUploadDemo.vue';
import FilterBarDemo from './FilterBarDemo.vue';
import IconButtonDemo from './IconButtonDemo.vue';
import InputOtpDemo from './InputOtpDemo.vue';
import MenuBarDemo from './MenuBarDemo.vue';
import MessageScrollerDemo from './MessageScrollerDemo.vue';
import NumberStepperDemo from './NumberStepperDemo.vue';
import PaginationDemo from './PaginationDemo.vue';
import SidebarDemo from './SidebarDemo.vue';
import TabsDemo from './TabsDemo.vue';
import ToastDemo from './ToastDemo.vue';
import TreeDemo from './TreeDemo.vue';

/** Pages rebuilt with the Vue components, keyed by showcase page id. */
export const DEMOS: Record<string, Component> = {
  attachment: AttachmentDemo,
  avatar: AvatarDemo,
  calendar: CalendarDemo,
  carousel: CarouselDemo,
  'code-block': CodeBlockDemo,
  combobox: ComboboxDemo,
  command: CommandDemo,
  'context-menu': ContextMenuDemo,
  'data-table': DataTableDemo,
  'date-picker': DatePickerDemo,
  dialog: DialogDemo,
  'dropdown-menu': DropdownMenuDemo,
  'file-upload': FileUploadDemo,
  'filter-bar': FilterBarDemo,
  'icon-button': IconButtonDemo,
  'input-otp': InputOtpDemo,
  'menu-bar': MenuBarDemo,
  'message-scroller': MessageScrollerDemo,
  'number-stepper': NumberStepperDemo,
  pagination: PaginationDemo,
  sidebar: SidebarDemo,
  tabs: TabsDemo,
  toast: ToastDemo,
  tree: TreeDemo,
};
