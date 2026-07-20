<script setup>
import { fieldVariants } from "."
import { cn } from "@/lib/utils"
const props = defineProps({
  class: { type: null, required: false },
  orientation: { type: null, required: false }
})
</script>

<template>
  <div
    role="group"
    data-slot="field"
    :data-orientation="orientation"
    :class="cn(
      fieldVariants({ orientation }),
      props.class
    )"
  >
    <slot />
  </div>
</template>
