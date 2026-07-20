<script setup>
import { Primitive } from "reka-ui"

import { cardVariants } from "."
import { cn } from "@/lib/utils"
const props = defineProps({
  asChild: { type: Boolean, required: false },
  as: { type: null, required: false, default: "div" },
  class: { type: null, required: false },
  variant: { type: null, required: false },
  size: { type: null, required: false }
})
</script>

<template>
  <Primitive
    data-slot="card"
    :as="as"
    :as-child="asChild"
    :class="cn(cardVariants({ variant, size }), props.class)"
  >
    <slot />
  </Primitive>
</template>
