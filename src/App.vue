<script setup>
import { watch, computed } from "vue"

import { Loader } from "@/components/ui/loader"
import { useDynamicLayout } from "@/composables/useDynamicLayout"

const { loading, layoutComponent } = useDynamicLayout()
</script>

<template>
  <component :is="layoutComponent">
    <router-view v-slot="{ Component, route }">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-100 ease-in-out"
        enter-from-class="transform scale-95 opacity-0"
        enter-to-class="transform scale-100 opacity-100"
        leave-active-class="transition duration-100 ease-in-out"
        leave-from-class="transform scale-100 opacity-100"
        leave-to-class="transform scale-95 opacity-0"
        appear
      >
        <div>
          <component 
            :is="Component" 
            :key="route.path.split('/')[1] ?? route.path" 
          />
        </div>
      </Transition>
    </router-view>
  </component>

  <!-- <Loader v-if="loading" /> -->
</template>
