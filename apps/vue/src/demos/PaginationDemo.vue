<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wPagination } from 'yk21.web-vue';
const page = ref(6);
const size = ref(10);
const short = ref(false);
</script>

<template>
  <DemoBlock block="default"><h2>Pages, Size and Go To</h2><div class="sc-preview sc-preview-stack">
    <fieldset class="yk21w-toggle-group" aria-label="Page buttons">
      <label class="yk21w-toggle"><input type="radio" name="demo-pg-style" :checked="!short" @change="short = false" />Full</label>
      <label class="yk21w-toggle"><input type="radio" name="demo-pg-style" :checked="short" @change="short = true" />Short</label>
    </fieldset>
    <Yk21wPagination class="sc-w-full" :total="248" v-model:page="page" v-model:page-size="size" :short="short" />
    <p class="yk21w-muted yk21w-text-xs">Page {{ page }}, {{ size }} per page</p>
  </div></DemoBlock>
</template>
