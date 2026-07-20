<script setup>
import StylesheetLayout from "./StylesheetLayout.vue"

defineOptions({
  name: "MinimalLayout",
})
</script>

<template>
  <StylesheetLayout>
    <slot />
  </StylesheetLayout>
</template>
