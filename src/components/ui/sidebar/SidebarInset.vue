<script setup>
import { cn } from "@/lib/utils"
const props = defineProps({
  class: { type: null, required: false }
})
</script>

<template>
  <main
    data-slot="sidebar-inset"
    :class="cn(
      'bg-background relative flex w-full flex-1 flex-col',
      props.class
    )"
  >
    <slot />
  </main>
</template>
