<script setup>
import { itemMediaVariants } from "."
import { cn } from "@/lib/utils"
const props = defineProps({
  class: { type: null, required: false },
  variant: { type: null, required: false }
})
</script>

<template>
  <div
    data-slot="item-media"
    :data-variant="props.variant"
    :class="cn(itemMediaVariants({ variant }), props.class)"
  >
    <slot />
  </div>
</template>
