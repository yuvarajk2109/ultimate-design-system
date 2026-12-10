// Shows toasts: toast({ tone: 'success', title: 'Saved' }). The toaster mounts itself on first use.
// Needs folders: icon-button, icon, core.
import { createApp, reactive } from 'vue';
import type { Tone } from '../core/core';
import Yk21wToaster from './Yk21wToaster.vue';

export interface ToastOptions {
  title?: string;
  message?: string;
  tone?: Tone;
  /** Milliseconds before it closes. null keeps it until dismissed. Default 5000. */
  duration?: number | null;
  action?: { label: string; onClick?: () => void };
}

export interface ToastItem extends ToastOptions {
  id: number;
  leaving: boolean;
}

export interface ToastRef {
  close(): void;
}

export const toastState = reactive({
  list: [] as ToastItem[],
  added: 0,
  close: (_id: number) => {},
});

let mounted = false;
let next = 1;

export function toast(opts: ToastOptions): ToastRef {
  const item: ToastItem = { ...opts, duration: opts.duration === undefined ? 5000 : opts.duration, id: next++, leaving: false };
  toastState.list.push(item);
  toastState.added++;
  if (!mounted) {
    mounted = true;
    const host = document.createElement('div');
    document.body.appendChild(host);
    createApp(Yk21wToaster).mount(host);
  }
  return { close: () => toastState.close(item.id) };
}
