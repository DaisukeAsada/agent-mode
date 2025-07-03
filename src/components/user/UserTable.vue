<template>
  <v-data-table
    :headers="headers"
    :items="props.users"
    :loading="props.loading"
    :items-per-page="props.perPage"
    :page="props.page"
    :server-items-length="props.total"
    class="elevation-1"
    @update:page="onPageChange"
    data-testid="user-table"
  >
    <template #actions="{ item }">
      <v-btn color="primary" @click="emit('view', item.userId)" size="small" data-testid="view-btn">
        詳細
      </v-btn>
    </template>
    <template #no-data>
      <v-alert type="info">ユーザーが見つかりません</v-alert>
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
/**
 * ユーザー一覧テーブル
 * @prop users ユーザーリスト
 * @prop loading ロード状態
 * @prop total 総ユーザー数
 * @prop page 現在のページ
 * @prop perPage 1ページあたりの件数
 * @emits view ユーザー詳細表示
 * @emits update:page ページ変更
 */
import { defineProps, defineEmits } from 'vue'
import type { User } from '@/types'

const props = defineProps<{
  users: User[]
  loading: boolean
  total: number
  page: number
  perPage: number
}>()
const emit = defineEmits(['view', 'update:page'])

const headers = [
  { text: 'ユーザーID', value: 'userId' },
  { text: 'ユーザー名', value: 'userName' },
  { text: 'メールアドレス', value: 'email' },
  { text: '作成日時', value: 'createdAt' },
  { text: '更新日時', value: 'updatedAt' },
  { text: '操作', value: 'actions', sortable: false },
]

const onPageChange = (newPage: number) => {
  emit('update:page', newPage)
}
</script>

<style scoped></style>
