<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wIcon, Yk21wMenu, Yk21wMenuGroup, Yk21wMenuItem, vYk21wMenuTrigger } from 'yk21.web-vue';
import MenuItems from './MenuItems.vue';
const options = ref();
const more = ref();
const sort = ref('name');
</script>

<template>
  <DemoBlock block="default"><h2>From a Button</h2><div class="sc-preview">
    <div class="yk21w-popover-anchor">
      <button class="yk21w-button yk21w-button-secondary" v-yk21w-menu-trigger="() => options">Options<Yk21wIcon name="chevron-down" /></button>
      <Yk21wMenu ref="options" label="Options"><MenuItems /></Yk21wMenu>
    </div>
    <div class="yk21w-popover-anchor">
      <span class="yk21w-tooltip"
        ><button class="yk21w-button yk21w-button-tertiary yk21w-button-icon" aria-label="More actions" v-yk21w-menu-trigger="() => more"><Yk21wIcon name="more-horizontal" /></button
        ><span class="yk21w-tooltip-content" role="tooltip">More actions</span></span
      >
      <Yk21wMenu ref="more" label="More actions">
        <Yk21wMenuItem><Yk21wIcon name="external-link" />Open in new tab</Yk21wMenuItem>
        <div class="yk21w-submenu-anchor">
          <Yk21wMenuItem><Yk21wIcon name="send" />Share</Yk21wMenuItem>
          <Yk21wMenu label="Share"><Yk21wMenuItem><Yk21wIcon name="mail" />Email</Yk21wMenuItem><Yk21wMenuItem><Yk21wIcon name="link" />Copy link</Yk21wMenuItem></Yk21wMenu>
        </div>
        <hr class="yk21w-menu-separator" />
        <Yk21wMenuGroup label="Sort" v-model="sort">
          <p class="yk21w-menu-label">Sort by</p>
          <Yk21wMenuItem type="radio" value="name">Name</Yk21wMenuItem>
          <Yk21wMenuItem type="radio" value="date">Date</Yk21wMenuItem>
        </Yk21wMenuGroup>
      </Yk21wMenu>
    </div>
  </div></DemoBlock>
</template>
