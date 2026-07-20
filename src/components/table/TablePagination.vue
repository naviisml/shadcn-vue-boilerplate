<script setup>
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "@lucide/vue"
import { computed } from "vue"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const props = defineProps({
  table: {
    type: Object,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  manualPagination: {
    type: Boolean,
    default: false,
  },
})

const pageSize = computed(() => String(props.table.getState().pagination.pageSize))
</script>

<template>
  <div class="flex items-center justify-between py-4">
    <!-- <div class="flex-1 hidden text-sm text-muted-foreground lg:flex">
      {{ table.getFilteredSelectedRowModel().rows.length }} of
      {{ table.getFilteredRowModel().rows.length }} row(s) selected.
    </div> -->
    <div class="flex-1 hidden text-sm text-muted-foreground lg:flex">
      <Label
        for="rows-per-page"
        class="text-sm font-medium mr-1.5"
      >
        Rows per page
      </Label>

      <Select
        :model-value="pageSize"
        :disabled="manualPagination || loading"
        @update:model-value="(value) => {
          table.setPageSize(Number(value))
        }"
      >
        <SelectTrigger
          id="rows-per-page"
          size="sm"
          class="w-20"
          :disabled="manualPagination || loading"
        >
          <SelectValue :placeholder="`${table.getState().pagination.pageSize}`" />
        </SelectTrigger>
        <SelectContent side="top">
          <SelectItem
            v-for="option in [10, 20, 30, 40, 50]"
            :key="option"
            :value="`${option}`"
          >
            {{ option }}
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
    
    <div class="flex items-center w-full gap-8 lg:w-fit">
      <div class="flex items-center justify-center text-sm font-medium w-fit">
        Page {{ table.getState().pagination.pageIndex + 1 }} of
        {{ table.getPageCount() }}
      </div>
      <div class="flex items-center gap-2 ml-auto lg:ml-0">
        <Button
          variant="outline"
          class="hidden w-8 h-8 p-0 lg:flex"
          :disabled="loading || !table.getCanPreviousPage()"
          @click="table.setPageIndex(0)"
        >
          <span class="sr-only">Go to first page</span>
          <ChevronsLeft />
        </Button>
        <Button
          variant="outline"
          class="size-8"
          size="icon"
          :disabled="loading || !table.getCanPreviousPage()"
          @click="table.previousPage()"
        >
          <span class="sr-only">Go to previous page</span>
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          class="size-8"
          size="icon"
          :disabled="loading || !table.getCanNextPage()"
          @click="table.nextPage()"
        >
          <span class="sr-only">Go to next page</span>
          <ChevronRight />
        </Button>
        <Button
          variant="outline"
          class="hidden size-8 lg:flex"
          size="icon"
          :disabled="loading || !table.getCanNextPage()"
          @click="table.setPageIndex(table.getPageCount() - 1)"
        >
          <span class="sr-only">Go to last page</span>
          <ChevronsRight />
        </Button>
      </div>
    </div>
  </div>
</template>
