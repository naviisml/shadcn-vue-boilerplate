<script setup>
import "vue-sonner/style.css"
import { Toaster } from "@/components/ui/sonner"

defineOptions({
  name: "StylesheetLayout",
})
</script>

<template>
  <div>
    <Toaster />
    <main class="min-h-svh w-full flex flex-col bg-background text-foreground">
      <slot />
    </main>
  </div>
</template>
