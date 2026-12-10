<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { Yk21wAvatar, Yk21wIcon } from 'yk21.web/vue';
const people = ['Ada Lovelace', 'Grace Hopper', 'Katherine Johnson', 'Margaret Hamilton'];
</script>

<template>
  <DemoBlock block="sizes"><h2>Sizes and Fallback</h2><div class="sc-preview">
    <Yk21wAvatar name="Ada Lovelace" size="sm" />
    <Yk21wAvatar name="Ada Lovelace" />
    <Yk21wAvatar name="Ada Lovelace" size="lg" />
    <Yk21wAvatar name="Ada Lovelace" size="xl" />
    <Yk21wAvatar name="Grace Hopper" src="missing-photo.jpg" label="Broken image falls back to initials" />
    <Yk21wAvatar size="lg" label="Unknown user"><Yk21wIcon name="user" /></Yk21wAvatar>
  </div></DemoBlock>
  <DemoBlock block="group"><h2>Group</h2><div class="sc-preview">
    <div class="yk21w-avatar-group">
      <Yk21wAvatar v-for="n in people" :key="n" :name="n" />
      <span class="yk21w-tooltip"><span class="yk21w-avatar yk21w-avatar-more" role="img" aria-label="Three more people" tabindex="0">+3</span><span class="yk21w-tooltip-content" role="tooltip">Three more people</span></span>
    </div>
  </div></DemoBlock>
</template>
