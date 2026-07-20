<script setup>
import { Spinner } from "@/components/ui/spinner"

defineProps({
  loading: {
    type: Boolean,
    default: true 
  }
})
</script>

<template>
  <Transition
    mode="out-in"
    enter-active-class="transition duration-100 ease-in-out"
    enter-from-class="transform scale-95 opacity-0"
    enter-to-class="transform scale-100 opacity-100"
    leave-active-class="transition duration-100 ease-in-out"
    leave-to-class="transform scale-95 opacity-0"
    leave-from-class="transform scale-100 opacity-100"
    appear
  >
    <div
      v-if="loading"
      class="absolute inset-0 !z-50 flex items-center h-full bg-background"
    >
      <Spinner class="mx-auto text-blue-500 size-8" />
    </div>
  </Transition>
</template>