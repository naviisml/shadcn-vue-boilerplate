<script setup>
import { useFormField } from "./useFormField"
import { cn } from "@/lib/utils"
const props = defineProps({
  class: { type: null, required: false }
})
const { formDescriptionId } = useFormField()
</script>

<template>
  <p
    :id="formDescriptionId"
    data-slot="form-description"
    :class="cn('text-muted-foreground text-sm', props.class)"
  >
    <slot />
  </p>
</template>
