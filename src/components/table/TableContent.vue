<script setup>
import { FlexRender } from "@tanstack/vue-table"
import { computed } from "vue"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const props = defineProps({
  table: {
    type: Object,
    required: true,
  },
  columns: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const rows = computed(() => props.table.getRowModel().rows)
const columnCount = computed(() => props.columns.length || props.table.getVisibleLeafColumns().length || 1)
const emptyLabel = computed(() => (props.loading ? "Loading..." : "No results."))
</script>

<template>
  <div class="overflow-hidden border rounded-lg">
    <Table>
      <TableHeader class="sticky top-0 z-10 bg-muted">
        <TableRow
          v-for="headerGroup in table.getHeaderGroups()"
          :key="headerGroup.id"
        >
          <TableHead
            v-for="header in headerGroup.headers"
            :key="header.id"
            :col-span="header.colSpan"
          >
            <FlexRender
              v-if="!header.isPlaceholder"
              :render="header.column.columnDef.header"
              :props="header.getContext()"
            />
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody class="**:data-[slot=table-cell]:first:w-8">
        <template v-if="rows.length">
          <TableRow
            v-for="row in rows"
            :key="row.id"
            class="relative z-0 data-[dragging=true]:z-10 data-[dragging=true]:opacity-80"
          >
            <TableCell
              v-for="cell in row.getVisibleCells()"
              :key="cell.id"
            >
              <FlexRender
                :render="cell.column.columnDef.cell"
                :props="cell.getContext()"
              />
            </TableCell>
          </TableRow>
        </template>
        <TableRow v-else>
          <TableCell
            :col-span="columnCount"
            class="h-24 text-center"
          >
            {{ emptyLabel }}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
</template>
