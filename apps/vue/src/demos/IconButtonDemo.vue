<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { Yk21wIconButton } from 'yk21.web/vue';
</script>

<template>
  <DemoBlock block="variants"><h2>Variants</h2><div class="sc-preview">
    <Yk21wIconButton icon="plus" label="Add item" variant="primary" />
    <Yk21wIconButton icon="edit" label="Edit" variant="secondary" />
    <Yk21wIconButton icon="more-horizontal" label="More actions" />
    <Yk21wIconButton icon="info" label="Details" variant="info" />
    <Yk21wIconButton icon="success" label="Approve" variant="success" />
    <Yk21wIconButton icon="warning" label="Flag" variant="warning" />
    <Yk21wIconButton icon="trash" label="Delete" variant="error" />
  </div></DemoBlock>
  <DemoBlock block="sizes"><h2>Sizes</h2><div class="sc-preview">
    <Yk21wIconButton icon="settings" label="Settings" variant="secondary" size="sm" />
    <Yk21wIconButton icon="settings" label="Settings" variant="secondary" />
    <Yk21wIconButton icon="settings" label="Settings" variant="secondary" size="lg" />
  </div></DemoBlock>
</template>
