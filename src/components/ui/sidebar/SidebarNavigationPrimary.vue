<script setup lang="ts">
import {
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

defineProps({
  items: Object
})
</script>

<template>
  <SidebarGroupContent>
    <SidebarMenu>
      <SidebarMenuItem
        v-for="item in items"
        :key="item.title"
      >
        <SidebarMenuButton as-child>
          <router-link :to="item.to">
            <component
              :is="item.icon"
              v-if="item.icon"
            />
            {{ item.title }}
          </router-link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroupContent>
</template>
