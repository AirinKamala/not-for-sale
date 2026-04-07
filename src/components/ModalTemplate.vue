<script setup>
import { ref } from 'vue'
const props = defineProps({
  nameBtn: String,
})

const isOpen = ref(false)
const toggleButton = () => {
  isOpen.value = !isOpen.value
}

defineExpose({
  toggleButton
})
</script>

<template>
  <button class="btn" type="button" @click="toggleButton">{{ props.nameBtn }}</button>
    <div v-if="isOpen" class="fixed inset-0 z-999 flex justify-center items-center">
      <div @click="toggleButton" class="absolute inset-0 bg-black/50"></div>

      <div class="relative shadow-2xl bg-base-200 w-full max-w-md p-6 rounded-xl">
        <slot></slot>
      </div></div
  >
</template>
