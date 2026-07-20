<script setup>
import { computed } from "vue"

import GitHubIcon from "./GitHubIcon.vue"
import GitLabIcon from "./GitLabIcon.vue"

const icons = {
  github: GitHubIcon,
  gitlab: GitLabIcon,
}

const props = defineProps({
  icon: {
    type: String,
    required: true,
  },
})

const selectedIcon = computed(() => icons[props.icon] || null)
</script>

<template>
  <component
    :is="selectedIcon"
    v-if="selectedIcon"
  />
</template>