import { Type } from '@angular/core';
import { AvatarDemo, CalendarDemo, DatePickerDemo, DialogDemo, IconButtonDemo, PaginationDemo, TabsDemo, ToastDemo } from './demos-a';
import { CarouselDemo, ContextMenuDemo, DropdownMenuDemo, InputOtpDemo, MenuBarDemo, TreeDemo } from './demos-b';
import { AttachmentDemo, CodeBlockDemo, ComboboxDemo, CommandDemo, DataTableDemo, FileUploadDemo, MessageScrollerDemo, SidebarDemo } from './demos-c';
import { FilterBarDemo, NumberStepperDemo } from './demos-d';

/** Pages rebuilt with the Angular components, keyed by showcase page id. */
export const DEMOS: Record<string, Type<unknown>> = {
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
