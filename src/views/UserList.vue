<template>
  <v-container>
    <app-header title="ユーザー一覧" />
    <v-row class="mb-4" justify="end">
      <v-btn color="primary" @click="goToCreate" data-testid="create-btn">新規作成</v-btn>
    </v-row>
    <user-search-box :value="searchQuery" @input="onSearchInput" @search="onSearch" />
    <loading-spinner :is-visible="loading" />
    <error-message v-if="error" :message="error" />
    <user-table
      :users="paginatedUsers"
      :loading="loading"
      :total="pageCount * itemsPerPage"
      :page="currentPage"
      :per-page="itemsPerPage"
      @view="goToDetail"
      @update:page="onPageChange"
    />
  </v-container>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user'
import AppHeader from '@/components/common/AppHeader.vue'
import UserTable from '@/components/user/UserTable.vue'
import UserSearchBox from '@/components/user/UserSearchBox.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'

const router = useRouter()
const userStore = useUserStore()
const { paginatedUsers, loading, error, pageCount, currentPage, itemsPerPage, searchQuery } =
  storeToRefs(userStore)

onMounted(() => {
  userStore.fetchUsers()
})

const onSearchInput = (val: string) => {
  userStore.setSearchQuery(val)
}
const onSearch = () => {
  // 検索ボタン押下時の追加処理があればここに
}
const onPageChange = (page: number) => {
  userStore.setPage(page)
}
const goToDetail = (userId: string) => {
  router.push(`/users/${userId}`)
}
const goToCreate = () => {
  router.push('/users/new')
}
</script>

<style scoped></style>
