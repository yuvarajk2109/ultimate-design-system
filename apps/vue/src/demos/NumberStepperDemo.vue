<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wNumberStepper } from 'yk21.web/vue';
const quantity = ref(2);
const weight = ref(1.5);
</script>

<template>
  <DemoBlock block="default"><h2>Default</h2><div class="sc-preview"><div class="yk21w-field">
    <label class="yk21w-label" for="demo-qty">Quantity</label>
    <Yk21wNumberStepper label="Quantity" input-id="demo-qty" :min="1" :max="10" v-model="quantity" />
  </div></div></DemoBlock>
  <DemoBlock block="steps"><h2>Decimal Steps</h2><div class="sc-preview"><div class="yk21w-field">
    <label class="yk21w-label" for="demo-weight">Weight</label>
    <Yk21wNumberStepper label="Weight" input-id="demo-weight" :min="0" :step-size="0.5" v-model="weight" />
  </div></div></DemoBlock>
  <DemoBlock block="disabled"><h2>Disabled</h2><div class="sc-preview"><div class="yk21w-field">
    <label class="yk21w-label" for="demo-seats">Seats</label>
    <Yk21wNumberStepper label="Seats" input-id="demo-seats" disabled :model-value="4" />
  </div></div></DemoBlock>
</template>
