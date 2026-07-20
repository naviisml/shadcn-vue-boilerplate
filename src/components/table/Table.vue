<script setup>
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable,
} from "@tanstack/vue-table"
import { computed, ref } from "vue"

import TableContent from "@/components/table/TableContent.vue"
import TablePagination from "@/components/table/TablePagination.vue"

defineOptions({
  name: "AppTable",
})

const props = defineProps({
  data: {
    type: [Object, Array],
    default: () => [],
  },
  columns: {
    type: Array,
    default: () => [],
  },
  pagination: {
    type: Object,
    required: false,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(["update:page"])

const sorting = ref([])
const columnFilters = ref([])
const columnVisibility = ref({})
const rowSelection = ref({})
const localPagination = ref({
  pageIndex: 0,
  pageSize: 10,
})

const usesExternalPagination = computed(() => props.pagination !== null)
const externalPaginationState = computed(() => ({
  pageIndex: Math.max((Number(props.pagination?.current_page) || 1) - 1, 0),
  pageSize: Number(props.pagination?.per_page) || 10,
}))

const table = useVueTable({
  get data() {
    return Array.isArray(props.data) ? props.data : []
  },
  columns: props.columns,
  get pageCount() {
    return usesExternalPagination.value
      ? Math.max(Number(props.pagination?.last_page) || 1, 1)
      : undefined
  },
  getRowId: (row, index) => String(row?.id ?? index),
  manualPagination: usesExternalPagination.value,
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  onPaginationChange: (updaterOrValue) => {
    const currentPagination = usesExternalPagination.value
      ? externalPaginationState.value
      : localPagination.value
    const nextPagination = typeof updaterOrValue === "function"
      ? updaterOrValue(currentPagination)
      : updaterOrValue

    if (usesExternalPagination.value) {
      if (nextPagination.pageIndex !== currentPagination.pageIndex) {
        emit("update:page", nextPagination.pageIndex + 1)
      }
      return
    }

    localPagination.value = nextPagination
  },
  onSortingChange: (updaterOrValue) => {
    sorting.value = typeof updaterOrValue === "function"
      ? updaterOrValue(sorting.value)
      : updaterOrValue
  },
  onColumnFiltersChange: (updaterOrValue) => {
    columnFilters.value = typeof updaterOrValue === "function"
      ? updaterOrValue(columnFilters.value)
      : updaterOrValue
  },
  onColumnVisibilityChange: (updaterOrValue) => {
    columnVisibility.value = typeof updaterOrValue === "function"
      ? updaterOrValue(columnVisibility.value)
      : updaterOrValue
  },
  onRowSelectionChange: (updaterOrValue) => {
    rowSelection.value = typeof updaterOrValue === "function"
      ? updaterOrValue(rowSelection.value)
      : updaterOrValue
  },
  state: {
    get pagination() {
      return usesExternalPagination.value
        ? externalPaginationState.value
        : localPagination.value
    },
    get sorting() { return sorting.value },
    get columnFilters() { return columnFilters.value },
    get columnVisibility() { return columnVisibility.value },
    get rowSelection() { return rowSelection.value },
  },
})
</script>

<template>
  <TableContent
    :table="table"
    :columns="columns"
    :loading="loading"
  />
  <TablePagination
    :table="table"
    :loading="loading"
    :manual-pagination="usesExternalPagination"
  />
</template>
