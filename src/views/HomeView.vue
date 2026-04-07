<script setup>
import FooterPart from '@/components/FooterPart.vue';
import HeaderPart from '@/components/HeaderPart.vue';

import ProductWrap from '@/components/ProductWrap.vue';
</script>

<template>
  <main>
    <HeaderPart />

    <ProductWrap :is-wrapper-card="true"></ProductWrap>
    <FooterPart ></FooterPart>
  </main>
</template>
